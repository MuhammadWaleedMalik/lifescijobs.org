import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import dbConnect from '@/lib/mongodb';
import Application from '@/models/Application';
import Job from '@/models/Job';
import { verifyToken } from '@/lib/auth';

export async function PATCH(req: Request, { params: routeParams }: { params: Promise<{ id: string }> }) {
  const params = await routeParams;
  try {
    await dbConnect();
    const token = (await cookies()).get('token')?.value;
    if (!token) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

    const decoded: any = verifyToken(token);
    const { status } = await req.json();

    const application = await Application.findById(params.id).populate('jobId');
    if (!application) return NextResponse.json({ error: 'Application not found' }, { status: 404 });

    const job = application.jobId as any;

    // Check permissions: Employer of the job or Admin
    if (decoded.role !== 'Admin' && job.employerId.toString() !== decoded.userId) {
      // Allow Seeker to delete their own application? The prompt says "Job Seekers can delete or edit their applications"
      if (decoded.role === 'JobSeeker' && application.seekerId.toString() === decoded.userId) {
        // Allow
      } else {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
      }
    }

    application.status = status;
    await application.save();

    // Acceptance logic: "When an Employer accepts a Job Seeker's application, the associated Job is automatically deleted/hidden from the public job search and marked as Closed."
    if (status === 'Accepted') {
      await Job.findByIdAndUpdate(job._id, { status: 'Closed' });
    }

    return NextResponse.json({ application }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params: routeParams }: { params: Promise<{ id: string }> }) {
  const params = await routeParams;
  try {
    await dbConnect();
    const token = (await cookies()).get('token')?.value;
    if (!token) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

    const decoded: any = verifyToken(token);
    const application = await Application.findById(params.id);
    if (!application) return NextResponse.json({ error: 'Application not found' }, { status: 404 });

    // Permissions: Seeker can delete their own, Employer/Admin can delete
    if (
      decoded.role !== 'Admin' && 
      application.seekerId.toString() !== decoded.userId &&
      decoded.role !== 'Employer' // Employer might want to hide/delete an app
    ) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    await Application.findByIdAndDelete(params.id);
    return NextResponse.json({ message: 'Application deleted' }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

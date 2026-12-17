import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';
import { verifyToken } from '@/lib/auth';

export async function GET(req: Request, { params: routeParams }: { params: Promise<{ id: string }> }) {
  const params = await routeParams;
  try {
    await dbConnect();
    const job = await Job.findById(params.id);
    if (!job) return NextResponse.json({ error: 'Job not found' }, { status: 404 });
    return NextResponse.json({ job }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request, { params: routeParams }: { params: Promise<{ id: string }> }) {
  const params = await routeParams;
  try {
    await dbConnect();
    const token = (await cookies()).get('token')?.value;
    if (!token) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

    const decoded: any = verifyToken(token);
    const body = await req.json();

    const job = await Job.findById(params.id);
    if (!job) return NextResponse.json({ error: 'Job not found' }, { status: 404 });

    // Role check: Admin can update anything, Employer can update their own job
    if (decoded.role !== 'Admin' && job.employerId.toString() !== decoded.userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const updatedJob = await Job.findByIdAndUpdate(params.id, body, { new: true });
    return NextResponse.json({ job: updatedJob }, { status: 200 });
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
    const job = await Job.findById(params.id);
    if (!job) return NextResponse.json({ error: 'Job not found' }, { status: 404 });

    if (decoded.role !== 'Admin' && job.employerId.toString() !== decoded.userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    await Job.findByIdAndDelete(params.id);
    return NextResponse.json({ message: 'Job deleted' }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

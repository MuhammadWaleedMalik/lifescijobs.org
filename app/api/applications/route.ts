import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import dbConnect from '@/lib/mongodb';
import Application from '@/models/Application';
import Job from '@/models/Job';
import { verifyToken } from '@/lib/auth';

// GET: Applications for current user (Employer sees their jobs' apps, Seeker sees their own)
export async function GET(req: Request) {
  try {
    await dbConnect();
    const token = (await cookies()).get('token')?.value;
    if (!token) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

    const decoded: any = verifyToken(token);
    const { searchParams } = new URL(req.url);
    const jobId = searchParams.get('jobId');

    let query: any = {};
    if (decoded.role === 'JobSeeker') {
      query.seekerId = decoded.userId;
    } else if (decoded.role === 'Employer') {
      if (jobId) {
        query.jobId = jobId;
      } else {
        // Find all jobs by this employer
        const jobs = await Job.find({ employerId: decoded.userId });
        const jobIds = jobs.map(j => j._id);
        query.jobId = { $in: jobIds };
      }
    } else if (decoded.role === 'Admin') {
      if (jobId) query.jobId = jobId;
    }

    const applications = await Application.find(query)
      .populate('jobId')
      .populate('seekerId', 'name email phoneNumber experience profession description')
      .sort({ createdAt: -1 });

    return NextResponse.json({ applications }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST: Apply for a job (Seekers only)
export async function POST(req: Request) {
  try {
    await dbConnect();
    const token = (await cookies()).get('token')?.value;
    if (!token) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

    const decoded: any = verifyToken(token);
    if (decoded.role !== 'JobSeeker') {
      return NextResponse.json({ error: 'Only Job Seekers can apply' }, { status: 403 });
    }

    const { jobId } = await req.json();
    
    // Check if already applied
    const existing = await Application.findOne({ jobId, seekerId: decoded.userId });
    if (existing) {
      return NextResponse.json({ error: 'Already applied for this job' }, { status: 400 });
    }

    const application = await Application.create({
      jobId,
      seekerId: decoded.userId,
      status: 'Pending'
    });

    return NextResponse.json({ application }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

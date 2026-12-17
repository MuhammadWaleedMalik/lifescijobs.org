import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';
import { verifyToken } from '@/lib/auth';

// GET: All Admin-approved jobs
export async function GET(req: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const employerId = searchParams.get('employerId');
    const status = searchParams.get('status');

    let query: any = {};
    if (employerId) query.employerId = employerId;
    if (status) query.status = status;
    else if (!employerId) query.status = 'Approved';

    const jobs = await Job.find(query).sort({ createdAt: -1 });
    return NextResponse.json({ jobs }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST: Create a new job (Employers only)
export async function POST(req: Request) {
  try {
    await dbConnect();
    const token = (await cookies()).get('token')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const decoded: any = verifyToken(token);
    if (!decoded || (decoded.role !== 'Employer' && decoded.role !== 'Admin')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const body = await req.json();
    const job = await Job.create({
      ...body,
      employerId: decoded.userId,
      status: 'Pending Approval', // Default
    });

    return NextResponse.json({ job }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

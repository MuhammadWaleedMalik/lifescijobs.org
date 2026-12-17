import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { verifyToken } from '@/lib/auth';

export async function PATCH(req: Request, { params: routeParams }: { params: Promise<{ id: string }> }) {
  const params = await routeParams;
  try {
    await dbConnect();
    const token = (await cookies()).get('token')?.value;
    if (!token) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

    const decoded: any = verifyToken(token);
    const body = await req.json();

    // Allow user to update their own profile OR Admin to update anyone
    if (decoded.role !== 'Admin' && decoded.userId !== params.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    // Role-based field restrictions for non-admins
    if (decoded.role !== 'Admin') {
      delete body.role;
      delete body.status;
      delete body.email;
    }

    const updatedUser = await User.findByIdAndUpdate(params.id, body, { new: true }).select('-password');
    return NextResponse.json({ user: updatedUser }, { status: 200 });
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
    if (decoded.role !== 'Admin' && decoded.userId !== params.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    await User.findByIdAndDelete(params.id);
    return NextResponse.json({ message: 'User deleted' }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

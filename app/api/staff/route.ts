import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import Staff from '@/models/Staff';
import { dummyStaff } from '@/lib/dummyData';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const staff = await Staff.find().lean();
    return NextResponse.json({ staff }, { status: 200 });
  } catch (error: any) {
    console.error('Staff GET fallback:', error);
    return NextResponse.json({ staff: dummyStaff, warning: 'Database unavailable, returning dummy staff.' }, { status: 200 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const body = await request.json();
    const staff = await Staff.create(body);

    return NextResponse.json({ success: true, staff }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


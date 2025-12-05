import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import Class from '@/models/Class';
import { dummyClasses } from '@/lib/dummyData';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const classes = await Class.find()
      .populate('classTeacher', 'name email photo')
      .populate('students', 'name email')
      .lean();
    return NextResponse.json({ classes }, { status: 200 });
  } catch (error: any) {
    console.error('Classes GET fallback:', error);
    return NextResponse.json({ classes: dummyClasses, warning: 'Database unavailable, returning dummy classes.' }, { status: 200 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || (session.user.role !== 'admin' && session.user.role !== 'teacher')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const body = await request.json();
    const classData = await Class.create(body);

    return NextResponse.json({ success: true, class: classData }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


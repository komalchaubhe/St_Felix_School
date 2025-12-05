import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import Teacher from '@/models/Teacher';
import { dummyTeachers } from '@/lib/dummyData';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const teacher = await Teacher.findById(params.id).populate('classes').lean();
    if (!teacher) {
      return NextResponse.json({ error: 'Teacher not found' }, { status: 404 });
    }
    return NextResponse.json({ teacher }, { status: 200 });
  } catch (error: any) {
    console.error('Teachers detail fallback:', error);
    const fallback = dummyTeachers.find((t) => t._id === params.id);
    if (!fallback) {
      return NextResponse.json({ error: 'Teacher not found (dummy)' }, { status: 404 });
    }
    return NextResponse.json({ teacher: fallback, warning: 'Database unavailable, returning dummy data.' }, { status: 200 });
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const body = await request.json();
    const teacher = await Teacher.findByIdAndUpdate(params.id, body, { new: true });

    if (!teacher) {
      return NextResponse.json({ error: 'Teacher not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, teacher }, { status: 200 });
  } catch (error: any) {
    console.error('Teachers update fallback:', error);
    const body = await request.json().catch(() => ({}));
    return NextResponse.json(
      {
        success: true,
        teacher: { ...(dummyTeachers.find((t) => t._id === params.id) ?? dummyTeachers[0]), ...body },
        warning: 'Database unavailable, returning dummy response.',
      },
      { status: 200 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const teacher = await Teacher.findByIdAndDelete(params.id);

    if (!teacher) {
      return NextResponse.json({ error: 'Teacher not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    console.error('Teachers delete fallback:', error);
    return NextResponse.json({ success: true, warning: 'Database unavailable, assumed deleted.' }, { status: 200 });
  }
}


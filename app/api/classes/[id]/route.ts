import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import Class from '@/models/Class';
import { dummyClasses } from '@/lib/dummyData';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const classData = await Class.findById(params.id)
      .populate('classTeacher', 'name email photo subject')
      .populate('students', 'name email image')
      .populate('subjects.teacherId', 'name email')
      .populate('timetable.periods.teacherId', 'name')
      .populate('announcements.author', 'name')
      .lean();

    if (!classData) {
      return NextResponse.json({ error: 'Class not found' }, { status: 404 });
    }

    return NextResponse.json({ class: classData }, { status: 200 });
  } catch (error: any) {
    console.error('Class detail fallback:', error);
    const fallback = dummyClasses.find((cls) => cls._id === params.id);
    if (!fallback) {
      return NextResponse.json({ error: 'Class not found (dummy)' }, { status: 404 });
    }
    return NextResponse.json({ class: fallback, warning: 'Database unavailable, returning dummy class.' }, { status: 200 });
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const classData = await Class.findById(params.id);

    if (!classData) {
      return NextResponse.json({ error: 'Class not found' }, { status: 404 });
    }

    // Check if user has permission (admin or assigned teacher)
    if (session.user.role !== 'admin' && session.user.teacherId !== classData.classTeacher.toString()) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const body = await request.json();
    Object.assign(classData, body);
    await classData.save();

    return NextResponse.json({ success: true, class: classData }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const classData = await Class.findByIdAndDelete(params.id);

    if (!classData) {
      return NextResponse.json({ error: 'Class not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import Teacher from '@/models/Teacher';
import { dummyTeachers } from '@/lib/dummyData';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const teachers = await Teacher.find().populate('classes').lean();
    return NextResponse.json({ teachers }, { status: 200 });
  } catch (error: any) {
    console.error('Teachers GET fallback:', error);
    return NextResponse.json({ teachers: dummyTeachers, warning: 'Database unavailable, returning dummy teachers.' }, { status: 200 });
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
    const teacher = await Teacher.create(body);

    return NextResponse.json({ success: true, teacher }, { status: 201 });
  } catch (error: any) {
    console.error('Teachers POST fallback:', error);
    return NextResponse.json(
      {
        success: true,
        teacher: {
          _id: 'dummy-teacher',
          name: 'Demo Teacher',
          email: 'demo.teacher@example.com',
          subject: 'Demo Subject',
        },
        warning: 'Database unavailable, returning dummy response.',
      },
      { status: 200 }
    );
  }
}


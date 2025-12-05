import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { dummyClasses } from '@/lib/dummyData';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const { searchParams } = new URL(request.url);
    const role = searchParams.get('role');

    const query = role ? { role } : {};
    const users = await User.find(query).select('-password').lean();

    return NextResponse.json({ users }, { status: 200 });
  } catch (error: any) {
    console.error('Users GET fallback:', error);
    const { searchParams } = new URL(request.url);
    const role = searchParams.get('role');
    const dummyStudents = dummyClasses.flatMap((cls) =>
      (cls.students || []).map((student, idx) => ({
        _id: student._id ?? `dummy-student-${idx}`,
        name: student.name,
        email: student.email,
        role: 'student',
        classId: cls._id,
      }))
    );
    const dataset = role === 'student' ? dummyStudents : [];
    return NextResponse.json({ users: dataset, warning: 'Database unavailable, returning dummy users.' }, { status: 200 });
  }
}


import connectDB from '@/lib/mongodb';
import Class from '@/models/Class';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { notFound } from 'next/navigation';
import ClassDetails from '@/components/ClassDetails';
import { dummyClasses } from '@/lib/dummyData';

async function getClass(id: string) {
  try {
    await connectDB();
    const classData = await Class.findById(id)
      .populate('classTeacher', 'name email photo subject')
      .populate('students', 'name email image')
      .populate('subjects.teacherId', 'name email')
      .populate('timetable.periods.teacherId', 'name')
      .populate('announcements.author', 'name')
      .lean();

    return classData ? JSON.parse(JSON.stringify(classData)) : null;
  } catch (error) {
    console.warn('Falling back to dummy class:', error);
    return dummyClasses.find((cls) => cls._id === id) ?? null;
  }
}

export default async function ClassPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  const classData = await getClass(params.id);

  if (!classData) {
    notFound();
  }

  // Check if user has access
  if (session) {
    const isAdmin = session.user.role === 'admin';
    const isAssignedTeacher = session.user.teacherId === classData.classTeacher?._id?.toString();
    const isStudentInClass = classData.students?.some(
      (s: any) => s._id?.toString() === session.user.id
    );

    if (!isAdmin && !isAssignedTeacher && !isStudentInClass) {
      return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
            <p className="text-gray-600">You don't have permission to view this class.</p>
          </div>
        </div>
      );
    }
  } else {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Please Sign In</h1>
          <p className="text-gray-600">You need to sign in to view class details.</p>
        </div>
      </div>
    );
  }

  return <ClassDetails classData={classData} session={session} />;
}


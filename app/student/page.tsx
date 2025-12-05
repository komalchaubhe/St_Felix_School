import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import connectDB from '@/lib/mongodb';
import Class from '@/models/Class';
import { dummyClasses } from '@/lib/dummyData';

async function getStudentClass(classId: string) {
  try {
    await connectDB();
    const classData = await Class.findById(classId)
      .populate('classTeacher', 'name email photo')
      .populate('subjects.teacherId', 'name')
      .lean();
    return classData ? JSON.parse(JSON.stringify(classData)) : null;
  } catch (error) {
    console.warn('Falling back to dummy student class:', error);
    return dummyClasses.find((cls) => cls._id === classId) ?? null;
  }
}

export default async function StudentDashboard() {
  const session = await getServerSession(authOptions);

  if (!session || (session.user.role !== 'student' && session.user.role !== 'admin')) {
    redirect('/unauthorized');
  }

  const classId = session.user.classId;
  const classData = classId ? await getStudentClass(classId) : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Student Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome, {session.user.name}</p>
      </div>

      {classData ? (
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">My Class</h2>
          <div className="mb-4">
            <h3 className="text-xl font-semibold text-gray-900">{classData.className}</h3>
            <p className="text-primary-600">
              Class Teacher: {classData.classTeacher?.name || 'Not assigned'}
            </p>
          </div>
          <Link
            href={`/classes/${classData._id}`}
            className="inline-block bg-primary-600 text-white px-6 py-3 rounded-md hover:bg-primary-700"
          >
            View Class Details
          </Link>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600">You are not assigned to any class yet.</p>
        </div>
      )}
    </div>
  );
}


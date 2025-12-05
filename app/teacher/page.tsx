import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import connectDB from '@/lib/mongodb';
import Class from '@/models/Class';
import Teacher from '@/models/Teacher';
import { dummyClasses, dummyTeachers } from '@/lib/dummyData';

async function getTeacherClasses(teacherEmail: string) {
  try {
    await connectDB();
    // First find the teacher by email
    const teacher = await Teacher.findOne({ email: teacherEmail }).lean();
    if (!teacher) return [];
    
    const classes = await Class.find({ classTeacher: teacher._id })
      .populate('students', 'name email')
      .lean();
    return JSON.parse(JSON.stringify(classes));
  } catch (error) {
    console.warn('Falling back to dummy classes for teacher:', error);
    return dummyClasses.filter((cls) => cls.classTeacher?.email === teacherEmail);
  }
}

async function getTeacher(teacherEmail: string) {
  try {
    await connectDB();
    const teacher = await Teacher.findOne({ email: teacherEmail }).lean();
    return teacher ? JSON.parse(JSON.stringify(teacher)) : null;
  } catch (error) {
    console.warn('Falling back to dummy teacher profile:', error);
    return dummyTeachers.find((teacher) => teacher.email === teacherEmail) ?? null;
  }
}

export default async function TeacherDashboard() {
  const session = await getServerSession(authOptions);

  if (!session || (session.user.role !== 'teacher' && session.user.role !== 'admin')) {
    redirect('/unauthorized');
  }

  const teacherEmail = session.user.email;
  const classes = await getTeacherClasses(teacherEmail);
  const teacher = await getTeacher(teacherEmail);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Teacher Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Welcome, {teacher?.name || session.user.name}
        </p>
      </div>

      <div className="mb-8 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">My Classes</h2>
        {classes.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {classes.map((cls: any) => (
              <Link
                key={cls._id}
                href={`/classes/${cls._id}`}
                className="bg-gray-50 p-6 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{cls.className}</h3>
                <p className="text-gray-600">Students: {cls.students?.length || 0}</p>
                <p className="text-gray-600">Subjects: {cls.subjects?.length || 0}</p>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No classes assigned yet.</p>
        )}
      </div>
    </div>
  );
}


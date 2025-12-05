import connectDB from '@/lib/mongodb';
import Teacher from '@/models/Teacher';
import Image from 'next/image';
import Link from 'next/link';
import { dummyTeachers } from '@/lib/dummyData';

async function getTeachers() {
  try {
    await connectDB();
    const teachers = await Teacher.find().populate('classes').lean();
    return JSON.parse(JSON.stringify(teachers));
  } catch (error) {
    console.warn('Falling back to dummy teachers:', error);
    return dummyTeachers;
  }
}

export default async function TeachersPage() {
  const teachers = await getTeachers();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Teachers</h1>
        <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
        <p className="text-gray-600 mt-4">Meet our dedicated and experienced faculty</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {teachers.map((teacher: any) => (
          <div key={teacher._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            {teacher.photo ? (
              <div className="h-64 bg-gray-200 relative">
                <Image
                  src={teacher.photo}
                  alt={teacher.name}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="h-64 bg-primary-100 flex items-center justify-center">
                <span className="text-6xl text-primary-600">👨‍🏫</span>
              </div>
            )}
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{teacher.name}</h3>
              <p className="text-primary-600 font-medium mb-2">{teacher.subject}</p>
              {teacher.classes && teacher.classes.length > 0 && (
                <div className="mb-2">
                  <p className="text-sm text-gray-600">
                    Classes: {teacher.classes.map((c: any) => c.className).join(', ')}
                  </p>
                </div>
              )}
              {teacher.bio && (
                <p className="text-gray-600 text-sm line-clamp-3 mt-2">{teacher.bio}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {teachers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600">No teachers available at the moment.</p>
        </div>
      )}
    </div>
  );
}


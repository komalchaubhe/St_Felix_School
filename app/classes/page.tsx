import connectDB from '@/lib/mongodb';
import Class from '@/models/Class';
import Link from 'next/link';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { dummyClasses } from '@/lib/dummyData';

async function getClasses() {
  try {
    await connectDB();
    const classes = await Class.find()
      .populate('classTeacher', 'name')
      .sort({ classNumber: 1, section: 1 })
      .lean();
    return JSON.parse(JSON.stringify(classes));
  } catch (error) {
    console.warn('Falling back to dummy classes:', error);
    return dummyClasses;
  }
}

export default async function ClassesPage() {
  const session = await getServerSession(authOptions);
  const classes = await getClasses();

  // Group classes by class number
  const groupedClasses = classes.reduce((acc: any, cls: any) => {
    if (!acc[cls.classNumber]) {
      acc[cls.classNumber] = [];
    }
    acc[cls.classNumber].push(cls);
    return acc;
  }, {});

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Classes</h1>
        <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
        <p className="text-gray-600 mt-4">Browse all classes and sections</p>
      </div>

      {Object.keys(groupedClasses).map((classNum) => (
        <section key={classNum} className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Class {classNum}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {groupedClasses[classNum].map((cls: any) => (
              <Link
                key={cls._id}
                href={`/classes/${cls._id}`}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{cls.className}</h3>
                <p className="text-primary-600 mb-2">
                  Class Teacher: {cls.classTeacher?.name || 'Not assigned'}
                </p>
                <p className="text-gray-600 text-sm">
                  Students: {cls.students?.length || 0} | Subjects: {cls.subjects?.length || 0}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ))}

      {classes.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600">No classes available at the moment.</p>
        </div>
      )}
    </div>
  );
}


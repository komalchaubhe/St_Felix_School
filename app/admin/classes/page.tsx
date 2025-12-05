'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Class {
  _id: string;
  className: string;
  classNumber: number;
  section: string;
  classTeacher?: { name: string };
}

export default function ManageClasses() {
  const { data: session } = useSession();
  const router = useRouter();
  const [classes, setClasses] = useState<Class[]>([]);
  const [teachers, setTeachers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session?.user.role !== 'admin') {
      router.push('/unauthorized');
      return;
    }
    fetchData();
  }, [session, router]);

  const fetchData = async () => {
    try {
      const [classesRes, teachersRes] = await Promise.all([
        fetch('/api/classes'),
        fetch('/api/teachers'),
      ]);
      const [classesData, teachersData] = await Promise.all([
        classesRes.json(),
        teachersRes.json(),
      ]);
      setClasses(classesData.classes || []);
      setTeachers(teachersData.teachers || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const initializeClasses = async () => {
    if (!confirm('This will create all 20 classes (Class 1-10, Sections A & B). Continue?')) return;

    try {
      const newClasses = [];
      for (let i = 1; i <= 10; i++) {
        for (const section of ['A', 'B']) {
          newClasses.push({
            className: `Class ${i} - ${section}`,
            classNumber: i,
            section,
            classTeacher: teachers[0]?._id || null,
            students: [],
            subjects: [],
            timetable: [],
            announcements: [],
          });
        }
      }

      for (const classData of newClasses) {
        await fetch('/api/classes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(classData),
        });
      }

      fetchData();
    } catch (error) {
      console.error('Error initializing classes:', error);
    }
  };

  if (loading) return <div className="p-12 text-center">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Manage Classes</h1>
          <p className="text-gray-600 mt-2">Configure classes and sections</p>
        </div>
        <div className="space-x-4">
          <Link href="/admin" className="text-gray-600 hover:text-gray-900">
            ← Back to Dashboard
          </Link>
          {classes.length === 0 && (
            <button
              onClick={initializeClasses}
              className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700"
            >
              Initialize All Classes
            </button>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map((cls) => (
          <Link
            key={cls._id}
            href={`/classes/${cls._id}`}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{cls.className}</h3>
            <p className="text-primary-600">
              Teacher: {cls.classTeacher?.name || 'Not assigned'}
            </p>
          </Link>
        ))}
      </div>

      {classes.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">No classes found. Initialize classes to get started.</p>
        </div>
      )}
    </div>
  );
}


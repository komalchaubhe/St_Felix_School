import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import connectDB from '@/lib/mongodb';
import Admission from '@/models/Admission';
import Teacher from '@/models/Teacher';
import Staff from '@/models/Staff';
import Class from '@/models/Class';
import Event from '@/models/Event';
import { dummyAdmissions, dummyTeachers, dummyStaff, dummyClasses, dummyEvents } from '@/lib/dummyData';

async function getDashboardStats() {
  try {
    await connectDB();
    const [pendingAdmissions, totalTeachers, totalStaff, totalClasses, upcomingEvents] = await Promise.all([
      Admission.countDocuments({ status: 'pending' }),
      Teacher.countDocuments(),
      Staff.countDocuments(),
      Class.countDocuments(),
      Event.countDocuments({ date: { $gte: new Date() } }),
    ]);

    return {
      pendingAdmissions,
      totalTeachers,
      totalStaff,
      totalClasses,
      upcomingEvents,
    };
  } catch (error) {
    console.warn('Falling back to dummy dashboard stats:', error);
    return {
      pendingAdmissions: dummyAdmissions.filter((a) => a.status === 'pending').length,
      totalTeachers: dummyTeachers.length,
      totalStaff: dummyStaff.length,
      totalClasses: dummyClasses.length,
      upcomingEvents: dummyEvents.filter((evt) => new Date(evt.date) >= new Date()).length,
    };
  }
}

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== 'admin') {
    redirect('/unauthorized');
  }

  const stats = await getDashboardStats();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">Manage all aspects of the school</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-3xl font-bold text-primary-600">{stats.pendingAdmissions}</div>
          <div className="text-gray-600">Pending Admissions</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-3xl font-bold text-primary-600">{stats.totalTeachers}</div>
          <div className="text-gray-600">Teachers</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-3xl font-bold text-primary-600">{stats.totalStaff}</div>
          <div className="text-gray-600">Staff Members</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-3xl font-bold text-primary-600">{stats.totalClasses}</div>
          <div className="text-gray-600">Classes</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-3xl font-bold text-primary-600">{stats.upcomingEvents}</div>
          <div className="text-gray-600">Upcoming Events</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link
          href="/admin/teachers"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Manage Teachers</h2>
          <p className="text-gray-600">Add, edit, or remove teachers</p>
        </Link>

        <Link
          href="/admin/staff"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Manage Staff</h2>
          <p className="text-gray-600">Manage non-teaching staff</p>
        </Link>

        <Link
          href="/admin/classes"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Manage Classes</h2>
          <p className="text-gray-600">Configure classes and sections</p>
        </Link>

        <Link
          href="/admin/admissions"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Admission Forms</h2>
          <p className="text-gray-600">Review and manage admission applications</p>
        </Link>

        <Link
          href="/admin/events"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Manage Events</h2>
          <p className="text-gray-600">Create and manage school events</p>
        </Link>

        <Link
          href="/admin/principal"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Principal Profile</h2>
          <p className="text-gray-600">Update principal information</p>
        </Link>

        <Link
          href="/admin/history"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-2">School History</h2>
          <p className="text-gray-600">Manage school history timeline</p>
        </Link>

        <Link
          href="/admin/students"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Manage Students</h2>
          <p className="text-gray-600">View and manage student records</p>
        </Link>
      </div>
    </div>
  );
}


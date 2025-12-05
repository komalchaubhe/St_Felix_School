import connectDB from '@/lib/mongodb';
import Staff from '@/models/Staff';
import Image from 'next/image';
import { dummyStaff } from '@/lib/dummyData';

async function getStaff() {
  try {
    await connectDB();
    const staff = await Staff.find().sort({ role: 1, name: 1 }).lean();
    return JSON.parse(JSON.stringify(staff));
  } catch (error) {
    console.warn('Falling back to dummy staff:', error);
    return dummyStaff;
  }
}

const roleLabels: Record<string, string> = {
  peon: 'Peon',
  clerk: 'Clerk',
  cleaner: 'Cleaner',
  security: 'Security',
};

export default async function StaffPage() {
  const staff = await getStaff();

  const groupedStaff = staff.reduce((acc: any, member: any) => {
    if (!acc[member.role]) {
      acc[member.role] = [];
    }
    acc[member.role].push(member);
    return acc;
  }, {});

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Non-Teaching Staff</h1>
        <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
        <p className="text-gray-600 mt-4">Our dedicated support staff</p>
      </div>

      {Object.keys(groupedStaff).map((role) => (
        <section key={role} className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">{roleLabels[role]}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {groupedStaff[role].map((member: any) => (
              <div key={member._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                {member.photo ? (
                  <div className="h-48 bg-gray-200 relative">
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="h-48 bg-primary-100 flex items-center justify-center">
                    <span className="text-4xl text-primary-600">👤</span>
                  </div>
                )}
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-primary-600 text-sm">{roleLabels[member.role]}</p>
                  {member.bio && (
                    <p className="text-gray-600 text-xs mt-2 line-clamp-2">{member.bio}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      {staff.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600">No staff members available at the moment.</p>
        </div>
      )}
    </div>
  );
}


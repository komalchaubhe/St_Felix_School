import connectDB from '@/lib/mongodb';
import Principal from '@/models/Principal';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { dummyPrincipals } from '@/lib/dummyData';

async function getCurrentPrincipal() {
  try {
    await connectDB();
    const principal = await Principal.findOne({ isCurrent: true }).lean();
    return principal ? JSON.parse(JSON.stringify(principal)) : null;
  } catch (error) {
    console.warn('Falling back to dummy principal:', error);
    return dummyPrincipals.find((p) => p.isCurrent) ?? null;
  }
}

export default async function PrincipalPage() {
  const principal = await getCurrentPrincipal();

  if (!principal) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/3">
            {principal.photo && (
              <div className="h-96 md:h-full relative">
                <Image
                  src={principal.photo}
                  alt={principal.name}
                  fill
                  className="object-cover"
                />
              </div>
            )}
          </div>
          <div className="md:w-2/3 p-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{principal.name}</h1>
            <p className="text-primary-600 text-lg mb-6">
              Principal, St. Felix School
            </p>
            <div className="prose max-w-none mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">About</h2>
              <p className="text-gray-600 leading-relaxed mb-6">{principal.about}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mt-12">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Vision</h2>
          <p className="text-gray-600 leading-relaxed">{principal.vision}</p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">{principal.mission}</p>
        </div>
      </div>

      {principal.achievements && principal.achievements.length > 0 && (
        <div className="mt-12 bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Achievements</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            {principal.achievements.map((achievement: string, index: number) => (
              <li key={index}>{achievement}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}


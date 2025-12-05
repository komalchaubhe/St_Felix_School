import connectDB from '@/lib/mongodb';
import History from '@/models/History';
import Principal from '@/models/Principal';
import Image from 'next/image';
import { dummyHistory, dummyPrincipals } from '@/lib/dummyData';

async function getHistory() {
  try {
    await connectDB();
    const history = await History.find().sort({ year: 1 }).lean();
    return JSON.parse(JSON.stringify(history));
  } catch (error) {
    console.warn('Falling back to dummy history:', error);
    return dummyHistory;
  }
}

async function getPreviousPrincipals() {
  try {
    await connectDB();
    const principals = await Principal.find({ isCurrent: false }).sort({ tenureStart: -1 }).lean();
    return JSON.parse(JSON.stringify(principals));
  } catch (error) {
    console.warn('Falling back to dummy previous principals:', error);
    return dummyPrincipals.filter((p) => !p.isCurrent);
  }
}

export default async function HistoryPage() {
  const history = await getHistory();
  const previousPrincipals = await getPreviousPrincipals();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">School History</h1>
        <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
      </div>

      {/* Timeline */}
      <section className="mb-16">
        <h2 className="text-3xl font-semibold text-gray-900 mb-8">Our Journey</h2>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-primary-300"></div>
          <div className="space-y-8">
            {history.map((item: any, index: number) => (
              <div key={item._id} className="relative flex items-start">
                <div className="absolute left-0 w-8 h-8 bg-primary-600 rounded-full border-4 border-white shadow-lg"></div>
                <div className="ml-16 bg-white p-6 rounded-lg shadow-md">
                  <div className="text-primary-600 font-semibold text-lg mb-2">{item.year}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                  {item.image && (
                    <div className="mt-4">
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={600}
                        height={400}
                        className="rounded-lg"
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Previous Principals */}
      <section>
        <h2 className="text-3xl font-semibold text-gray-900 mb-8">Previous Principals</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {previousPrincipals.map((principal: any) => (
            <div key={principal._id} className="bg-white rounded-lg shadow-md overflow-hidden">
              {principal.photo && (
                <div className="h-64 bg-gray-200 relative">
                  <Image
                    src={principal.photo}
                    alt={principal.name}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{principal.name}</h3>
                <p className="text-primary-600 text-sm mb-2">
                  {new Date(principal.tenureStart).getFullYear()} -{' '}
                  {principal.tenureEnd ? new Date(principal.tenureEnd).getFullYear() : 'Present'}
                </p>
                <p className="text-gray-600 text-sm line-clamp-3">{principal.about}</p>
              </div>
            </div>
          ))}
        </div>
        {previousPrincipals.length === 0 && (
          <p className="text-center text-gray-600 py-12">No previous principals recorded.</p>
        )}
      </section>
    </div>
  );
}


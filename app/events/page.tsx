import connectDB from '@/lib/mongodb';
import Event from '@/models/Event';
import Image from 'next/image';
import { format } from 'date-fns';
import { dummyEvents } from '@/lib/dummyData';

async function getEvents() {
  try {
    await connectDB();
    const events = await Event.find().sort({ date: -1 }).lean();
    return JSON.parse(JSON.stringify(events));
  } catch (error) {
    console.warn('Falling back to dummy events:', error);
    return dummyEvents;
  }
}

export default async function EventsPage() {
  const events = await getEvents();
  const now = new Date();
  const upcomingEvents = events.filter((e: any) => new Date(e.date) >= now);
  const pastEvents = events.filter((e: any) => new Date(e.date) < now);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">School Events</h1>
        <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
      </div>

      {upcomingEvents.length > 0 && (
        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-gray-900 mb-8">Upcoming Events</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event: any) => (
              <div key={event._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                {event.photos && event.photos.length > 0 && (
                  <div className="h-64 bg-gray-200 relative">
                    <Image
                      src={event.photos[0]}
                      alt={event.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{event.title}</h3>
                  <p className="text-primary-600 text-sm font-medium mb-3">
                    {format(new Date(event.date), 'MMMM dd, yyyy')}
                  </p>
                  <p className="text-gray-600 text-sm line-clamp-3">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {pastEvents.length > 0 && (
        <section>
          <h2 className="text-3xl font-semibold text-gray-900 mb-8">Past Events</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pastEvents.map((event: any) => (
              <div key={event._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                {event.photos && event.photos.length > 0 && (
                  <div className="h-64 bg-gray-200 relative">
                    <Image
                      src={event.photos[0]}
                      alt={event.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{event.title}</h3>
                  <p className="text-primary-600 text-sm font-medium mb-3">
                    {format(new Date(event.date), 'MMMM dd, yyyy')}
                  </p>
                  <p className="text-gray-600 text-sm line-clamp-3">{event.description}</p>
                  {event.photos && event.photos.length > 1 && (
                    <p className="text-gray-500 text-xs mt-2">
                      {event.photos.length} photos
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {events.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600">No events available at the moment.</p>
        </div>
      )}
    </div>
  );
}


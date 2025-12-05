import Link from 'next/link';
import { motion } from 'framer-motion';
import connectDB from '@/lib/mongodb';
import Event from '@/models/Event';
import Image from 'next/image';
import { dummyEvents } from '@/lib/dummyData';

async function getLatestEvents() {
  try {
    await connectDB();
    const events = await Event.find().sort({ date: -1 }).limit(3).lean();
    return JSON.parse(JSON.stringify(events));
  } catch (error) {
    console.warn('Falling back to dummy events:', error);
    return dummyEvents;
  }
}

export default async function Home() {
  const events = await getLatestEvents();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <div className="w-full h-full bg-gradient-to-r from-primary-600 to-primary-800 flex items-center justify-center">
            <div className="text-center text-white z-10 px-4">
              <motion.h1
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-5xl md:text-6xl font-bold mb-4"
              >
                Welcome to St. Felix School
              </motion.h1>
              <motion.p
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-xl md:text-2xl mb-8"
              >
                Excellence in Education Since 1950
              </motion.p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* School Introduction */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">About Our School</h2>
            <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                St. Felix School is dedicated to providing quality education that nurtures the intellectual, 
                social, and emotional growth of every student. We believe in fostering a love for learning 
                and preparing our students to be responsible citizens of tomorrow.
              </p>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be a leading educational institution that empowers students to achieve their full potential 
                and make meaningful contributions to society through excellence in academics, character building, 
                and holistic development.
              </p>
            </div>
            <div className="bg-primary-50 p-8 rounded-lg">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Why Choose Us?</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  Experienced and dedicated faculty
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  Modern infrastructure and facilities
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  Comprehensive curriculum
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  Focus on holistic development
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  Strong parent-school partnership
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Login Buttons */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Portal Access</h2>
            <p className="text-gray-600">Sign in to access your dashboard</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              href="/auth/signin?role=student"
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center group"
            >
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600">
                Student Login
              </h3>
              <p className="text-gray-600 text-sm">Access your classes and assignments</p>
            </Link>
            <Link
              href="/auth/signin?role=teacher"
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center group"
            >
              <div className="text-4xl mb-4">👨‍🏫</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600">
                Teacher Login
              </h3>
              <p className="text-gray-600 text-sm">Manage your classes and students</p>
            </Link>
            <Link
              href="/auth/signin?role=admin"
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center group"
            >
              <div className="text-4xl mb-4">👨‍💼</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600">
                Admin Login
              </h3>
              <p className="text-gray-600 text-sm">Manage school administration</p>
            </Link>
            <Link
              href="/admission"
              className="bg-primary-600 text-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center group"
            >
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-xl font-semibold mb-2">Apply for Admission</h3>
              <p className="text-sm opacity-90">Start your journey with us</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Events Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest Events</h2>
            <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
          </div>
          {events.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-8">
              {events.map((event: any) => (
                <div key={event._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  {event.photos && event.photos.length > 0 && (
                    <div className="h-48 bg-gray-200 relative">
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
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{event.description}</p>
                    <p className="text-primary-600 text-sm font-medium">
                      {new Date(event.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-600">No events available at the moment.</p>
          )}
          <div className="text-center mt-8">
            <Link
              href="/events"
              className="inline-block bg-primary-600 text-white px-6 py-3 rounded-md hover:bg-primary-700 transition-colors"
            >
              View All Events
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}


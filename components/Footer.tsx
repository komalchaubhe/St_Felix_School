import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">St. Felix School</h3>
            <p className="text-gray-400">
              Excellence in Education since 1950
            </p>
          </div>
          <div>
            <h4 className="text-md font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/history" className="hover:text-white">History</Link></li>
              <li><Link href="/principal" className="hover:text-white">Principal</Link></li>
              <li><Link href="/admission" className="hover:text-white">Admission</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-md font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/teachers" className="hover:text-white">Teachers</Link></li>
              <li><Link href="/staff" className="hover:text-white">Staff</Link></li>
              <li><Link href="/events" className="hover:text-white">Events</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-md font-semibold mb-4">Contact</h4>
            <p className="text-gray-400">
              Email: info@stfelixschool.com<br />
              Phone: +1 (555) 123-4567<br />
              Address: 123 School Street, City, State 12345
            </p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} St. Felix School. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}


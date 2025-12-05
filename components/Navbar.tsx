'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { useState } from 'react';

export default function Navbar() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-primary-600">St. Felix School</span>
            </Link>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <Link href="/" className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium">
                Home
              </Link>
              <Link href="/history" className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium">
                History
              </Link>
              <Link href="/principal" className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium">
                Principal
              </Link>
              <Link href="/teachers" className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium">
                Teachers
              </Link>
              <Link href="/staff" className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium">
                Staff
              </Link>
              <Link href="/events" className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium">
                Events
              </Link>
              {session && (
                <Link href="/classes" className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium">
                  Classes
                </Link>
              )}
            </div>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center">
            {session ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-700">
                  {session.user?.name} ({session.user?.role})
                </span>
                {session.user?.role === 'admin' && (
                  <Link
                    href="/admin"
                    className="bg-primary-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-700"
                  >
                    Admin Dashboard
                  </Link>
                )}
                {session.user?.role === 'teacher' && (
                  <Link
                    href="/teacher"
                    className="bg-primary-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-700"
                  >
                    Teacher Dashboard
                  </Link>
                )}
                {session.user?.role === 'student' && (
                  <Link
                    href="/student"
                    className="bg-primary-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-700"
                  >
                    Student Dashboard
                  </Link>
                )}
                <button
                  onClick={() => signOut()}
                  className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                href="/auth/signin"
                className="bg-primary-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-700"
              >
                Sign In
              </Link>
            )}
          </div>
          <div className="sm:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-primary-600"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="sm:hidden">
          <div className="pt-2 pb-3 space-y-1">
            <Link href="/" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600">
              Home
            </Link>
            <Link href="/history" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600">
              History
            </Link>
            <Link href="/principal" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600">
              Principal
            </Link>
            <Link href="/teachers" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600">
              Teachers
            </Link>
            <Link href="/staff" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600">
              Staff
            </Link>
            <Link href="/events" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600">
              Events
            </Link>
            {session ? (
              <>
                <div className="px-3 py-2 text-base font-medium text-gray-700">
                  {session.user?.name} ({session.user?.role})
                </div>
                {session.user?.role === 'admin' && (
                  <Link href="/admin" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600">
                    Admin Dashboard
                  </Link>
                )}
                <button
                  onClick={() => signOut()}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link href="/auth/signin" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600">
                Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}


'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { format } from 'date-fns';

interface Admission {
  _id: string;
  studentName: string;
  parentName: string;
  email: string;
  phone: string;
  classApplyingFor: string;
  status: string;
  interviewDate?: string;
  createdAt: string;
}

export default function ManageAdmissions() {
  const { data: session } = useSession();
  const router = useRouter();
  const [admissions, setAdmissions] = useState<Admission[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'selected' | 'rejected'>('all');

  useEffect(() => {
    if (session?.user.role !== 'admin') {
      router.push('/unauthorized');
      return;
    }
    fetchAdmissions();
  }, [session, router, filter]);

  const fetchAdmissions = async () => {
    try {
      const url = filter === 'all' ? '/api/admissions' : `/api/admissions?status=${filter}`;
      const res = await fetch(url);
      const data = await res.json();
      setAdmissions(data.admissions || []);
    } catch (error) {
      console.error('Error fetching admissions:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string, interviewDate?: string) => {
    try {
      const res = await fetch(`/api/admissions/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, interviewDate }),
      });

      if (res.ok) {
        fetchAdmissions();
      }
    } catch (error) {
      console.error('Error updating admission:', error);
    }
  };

  if (loading) return <div className="p-12 text-center">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Admission Applications</h1>
          <p className="text-gray-600 mt-2">Review and manage admission applications</p>
        </div>
        <Link href="/admin" className="text-gray-600 hover:text-gray-900">
          ← Back to Dashboard
        </Link>
      </div>

      <div className="mb-6 flex space-x-4">
        {(['all', 'pending', 'selected', 'rejected'] as const).map((status) => (
          <button
            key={status}
            onClick={() => {
              setFilter(status);
              setLoading(true);
            }}
            className={`px-4 py-2 rounded-md capitalize ${
              filter === status
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Parent</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Class</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {admissions.map((admission) => (
              <tr key={admission._id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{admission.studentName}</div>
                  <div className="text-sm text-gray-500">{admission.email}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {admission.parentName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {admission.classApplyingFor}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      admission.status === 'selected'
                        ? 'bg-green-100 text-green-800'
                        : admission.status === 'rejected'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {admission.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {format(new Date(admission.createdAt), 'MMM dd, yyyy')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  {admission.status === 'pending' && (
                    <>
                      <button
                        onClick={() => {
                          const date = prompt('Enter interview date (YYYY-MM-DD):');
                          if (date) {
                            updateStatus(admission._id, 'selected', date);
                          }
                        }}
                        className="text-green-600 hover:text-green-900"
                      >
                        Select
                      </button>
                      <button
                        onClick={() => updateStatus(admission._id, 'rejected')}
                        className="text-red-600 hover:text-red-900"
                      >
                        Reject
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {admissions.length === 0 && (
          <div className="text-center py-12 text-gray-600">No admissions found.</div>
        )}
      </div>
    </div>
  );
}


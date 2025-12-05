'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ManagePrincipal() {
  const { data: session } = useSession();
  const router = useRouter();
  const [principal, setPrincipal] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    photo: '',
    about: '',
    vision: '',
    mission: '',
    tenureStart: '',
    achievements: '',
  });

  useEffect(() => {
    if (session?.user.role !== 'admin') {
      router.push('/unauthorized');
      return;
    }
    fetchPrincipal();
  }, [session, router]);

  const fetchPrincipal = async () => {
    try {
      const res = await fetch('/api/principal');
      const data = await res.json();
      if (data.principal) {
        setPrincipal(data.principal);
        setFormData({
          name: data.principal.name || '',
          photo: data.principal.photo || '',
          about: data.principal.about || '',
          vision: data.principal.vision || '',
          mission: data.principal.mission || '',
          tenureStart: data.principal.tenureStart ? new Date(data.principal.tenureStart).toISOString().split('T')[0] : '',
          achievements: data.principal.achievements?.join('\n') || '',
        });
      }
    } catch (error) {
      console.error('Error fetching principal:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const achievements = formData.achievements.split('\n').filter(Boolean);
      const url = principal ? '/api/principal' : '/api/principal';
      const method = principal ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          achievements,
          tenureStart: new Date(formData.tenureStart),
        }),
      });

      if (res.ok) {
        fetchPrincipal();
        setShowForm(false);
      }
    } catch (error) {
      console.error('Error saving principal:', error);
    }
  };

  if (loading) return <div className="p-12 text-center">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Principal Profile</h1>
          <p className="text-gray-600 mt-2">Update principal information</p>
        </div>
        <div className="space-x-4">
          <Link href="/admin" className="text-gray-600 hover:text-gray-900">
            ← Back to Dashboard
          </Link>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700"
          >
            {showForm ? 'Cancel' : principal ? 'Edit' : 'Add Principal'}
          </button>
        </div>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            {principal ? 'Edit Principal' : 'Add Principal'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Photo URL *</label>
                <input
                  type="url"
                  required
                  value={formData.photo}
                  onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">About *</label>
                <textarea
                  required
                  rows={4}
                  value={formData.about}
                  onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Vision *</label>
                <textarea
                  required
                  rows={4}
                  value={formData.vision}
                  onChange={(e) => setFormData({ ...formData, vision: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mission *</label>
                <textarea
                  required
                  rows={4}
                  value={formData.mission}
                  onChange={(e) => setFormData({ ...formData, mission: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tenure Start *</label>
                <input
                  type="date"
                  required
                  value={formData.tenureStart}
                  onChange={(e) => setFormData({ ...formData, tenureStart: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Achievements (one per line)
                </label>
                <textarea
                  rows={4}
                  value={formData.achievements}
                  onChange={(e) => setFormData({ ...formData, achievements: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>
            <button
              type="submit"
              className="bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700"
            >
              {principal ? 'Update' : 'Create'} Principal
            </button>
          </form>
        </div>
      )}

      {principal && !showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Current Principal</h2>
          <div className="flex items-start space-x-6">
            {principal.photo && (
              <img src={principal.photo} alt={principal.name} className="w-32 h-32 rounded-full object-cover" />
            )}
            <div>
              <h3 className="text-xl font-semibold text-gray-900">{principal.name}</h3>
              <p className="text-gray-600 mt-2">{principal.about}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import api from '@/lib/api';

export default function CreateOrganisationForm() {
  const user = useAuthStore((state) => state.user);
  const router = useRouter();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await api.post('/organisations', {
        name,
        description: description || undefined,
        campusId: user?.campusId,
      });
      router.push(`/organisations/${res.data.id}`);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to create club page.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
      {error && <p className="text-red-400 text-sm font-medium">{error}</p>}

      <div className="space-y-1">
        <label className="text-xs font-black tracking-widest text-gray-400 uppercase ml-1">Club / Society Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. UoN Tech Society"
          className="input h-12"
          required
        />
      </div>

      <div className="space-y-1">
        <label className="text-xs font-black tracking-widest text-gray-400 uppercase ml-1">Description</label>
        <textarea
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What's this club about?"
          className="input p-4"
        />
      </div>

      <button
        type="submit"
        disabled={loading || !name}
        className="btn btn-primary w-full h-14 text-lg"
      >
        {loading ? 'Creating...' : 'Create Club Page'}
      </button>
    </form>
  );
}

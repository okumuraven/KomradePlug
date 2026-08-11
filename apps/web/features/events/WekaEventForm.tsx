"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import { Camera, Calendar, MapPin, Tag } from 'lucide-react';

interface MyOrganisation {
  id: string;
  name: string;
}

const CATEGORIES = [
  'BASH', 'TECH_HACKATHON', 'CAREER_TALK', 'CULTURAL_NIGHT', 
  'SPORTS', 'COMEDY_NIGHT', 'OPEN_MIC', 'CAMPUS_WORSHIP', 
  'FOOD_FESTIVAL', 'INTER_CAMPO', 'STUDENT_POLITICS', 'OTHER'
];

const ENTRY_TYPES = ['FREE', 'PAID', 'FREE_FOOD', 'MCHANGA', 'BYOB'];

export default function WekaEventForm() {
  const user = useAuthStore(state => state.user);
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'BASH',
    date: '',
    venue: '',
    entryType: 'FREE',
    price: 0,
    isInterCampo: false,
  });
  
  const [poster, setPoster] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [myOrganisations, setMyOrganisations] = useState<MyOrganisation[]>([]);
  const [organisationId, setOrganisationId] = useState('');

  useEffect(() => {
    api
      .get('/organisations/mine')
      .then((res) => setMyOrganisations(res.data))
      .catch(() => setMyOrganisations([]));
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPoster(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let posterUrl = null;
      let posterPublicId = null;

      if (poster) {
        const uploadData = new FormData();
        uploadData.append('file', poster);
        const uploadRes = await api.post('/uploads/image', uploadData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        posterUrl = uploadRes.data.url;
        posterPublicId = uploadRes.data.publicId;
      }

      await api.post('/events', {
        ...formData,
        campusId: user?.campusId,
        organisationId: organisationId || undefined,
        posterUrl,
        posterPublicId,
        date: new Date(formData.date).toISOString(),
      });

      router.push('/feed');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to post event.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 pb-24">
      <div
        className="relative h-64 bg-dark-soft rounded-xl overflow-hidden border-2 border-dashed border-white/10 flex flex-col items-center justify-center cursor-pointer hover:border-primary/40 hover:bg-dark-lighter transition-colors"
        onClick={() => document.getElementById('poster-upload')?.click()}
      >
        {preview ? (
          <img src={preview} alt="Preview" className="w-full h-full object-cover" />
        ) : (
          <>
            <Camera size={40} className="text-gray-500 mb-2" />
            <span className="text-sm font-bold text-gray-500 uppercase">Weka Poster</span>
          </>
        )}
        <input
          id="poster-upload"
          type="file"
          className="hidden"
          accept="image/*"
          onChange={handleFileChange}
        />
      </div>

      <div className="space-y-4">
        {myOrganisations.length > 0 && (
          <div className="space-y-1">
            <label className="text-xs font-black tracking-widest text-gray-400 uppercase ml-1">Post As</label>
            <select
              className="input h-12"
              value={organisationId}
              onChange={(e) => setOrganisationId(e.target.value)}
            >
              <option value="">Myself ({user?.name})</option>
              {myOrganisations.map((org) => (
                <option key={org.id} value={org.id}>
                  {org.name}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="space-y-1">
          <label className="text-xs font-black tracking-widest text-gray-400 uppercase ml-1">Event Title</label>
          <input
            type="text"
            placeholder="e.g. Freshman Bash"
            className="input h-12"
            value={formData.title}
            onChange={e => setFormData({...formData, title: e.target.value})}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-black tracking-widest text-gray-400 uppercase ml-1">Category</label>
            <select
              className="input h-12"
              value={formData.category}
              onChange={e => setFormData({...formData, category: e.target.value})}
            >
              {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat.replace('_', ' ')}</option>)}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-black tracking-widest text-gray-400 uppercase ml-1">Entry Type</label>
            <select
              className="input h-12"
              value={formData.entryType}
              onChange={e => setFormData({...formData, entryType: e.target.value})}
            >
              {ENTRY_TYPES.map(type => <option key={type} value={type}>{type.replace('_', ' ')}</option>)}
            </select>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-black tracking-widest text-gray-400 uppercase ml-1">Date & Time</label>
          <div className="relative">
            <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="datetime-local"
              className="input h-12 pl-12"
              value={formData.date}
              onChange={e => setFormData({...formData, date: e.target.value})}
              required
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-black tracking-widest text-gray-400 uppercase ml-1">Venue</label>
          <div className="relative">
            <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="e.g. Lecture Hall 4"
              className="input h-12 pl-12"
              value={formData.venue}
              onChange={e => setFormData({...formData, venue: e.target.value})}
              required
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-black tracking-widest text-gray-400 uppercase ml-1">Description</label>
          <textarea
            rows={4}
            placeholder="Tell comrades what the vibe is about..."
            className="input p-4"
            value={formData.description}
            onChange={e => setFormData({...formData, description: e.target.value})}
            required
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="inter-campo"
            checked={formData.isInterCampo}
            onChange={e => setFormData({...formData, isInterCampo: e.target.checked})}
            className="w-5 h-5 rounded border-white/20 bg-dark text-primary focus:ring-primary focus:ring-offset-0"
          />
          <label htmlFor="inter-campo" className="text-sm font-medium text-gray-300">Open to all campuses</label>
        </div>

        {error && <p className="text-red-400 text-sm font-medium">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary w-full h-14 text-lg"
        >
          {loading ? 'Plugging event...' : 'Plug it! 🔌'}
        </button>
      </div>
    </form>
  );
}

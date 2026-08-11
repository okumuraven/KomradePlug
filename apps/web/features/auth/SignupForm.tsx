"use client";

import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useRedirectIfAuthenticated } from '@/lib/authGuards';
import api from '@/lib/api';
import CampusPicker from './CampusPicker';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SignupForm() {
  useRedirectIfAuthenticated();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [campusId, setCampusId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const setAuth = useAuthStore(state => state.setAuth);
  const router = useRouter();

  const passwordError = (value: string) => {
    if (value.length < 8) return 'Password must be at least 8 characters';
    if (!/[a-z]/.test(value)) return 'Password must contain at least one lowercase letter';
    if (!/[A-Z]/.test(value)) return 'Password must contain at least one uppercase letter';
    if (!/[0-9]/.test(value)) return 'Password must contain at least one number';
    return '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const pwError = passwordError(password);
    if (pwError) {
      setError(pwError);
      return;
    }

    setLoading(true);

    try {
      const res = await api.post('/auth/signup', { name, email, password, campusId });
      setAuth(res.data.user, res.data.accessToken, res.data.refreshToken);
      router.push('/feed');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Signup failed. Check your details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-black text-white italic tracking-tighter uppercase">Karibu <span className="text-primary">Komrade!</span></h2>
        <p className="text-gray-400 font-medium tracking-tight">Create an account to discover campo events.</p>
      </div>

      <form onSubmit={handleSubmit} className="card p-8 space-y-5 bg-dark-soft border-white/5">
        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-bold rounded-xl animate-shake">
            {error}
          </div>
        )}

        <div className="space-y-2">
          <label className="text-xs font-black tracking-widest text-gray-400 uppercase ml-1">Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. John Doe"
            className="w-full h-14 px-4 bg-dark border border-white/10 text-white rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all hover:border-white/20"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black tracking-widest text-gray-400 uppercase ml-1">Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="e.g. name@uon.ac.ke"
            className="w-full h-14 px-4 bg-dark border border-white/10 text-white rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all hover:border-white/20"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black tracking-widest text-gray-400 uppercase ml-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Min 8 characters"
            className="w-full h-14 px-4 bg-dark border border-white/10 text-white rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all hover:border-white/20"
            required
          />
          <p className="text-xs text-gray-500 font-medium ml-1">
            At least 8 characters, with an uppercase letter, a lowercase letter, and a number.
          </p>
        </div>

        <CampusPicker value={campusId} onChange={setCampusId} />

        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary w-full h-14 text-lg mt-4 shadow-2xl shadow-primary/20"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
              CREATING ACCOUNT...
            </span>
          ) : 'JOIN THE PLUG'}
        </button>

        <p className="text-center text-sm font-bold text-gray-500 uppercase tracking-tight">
          Already a comrade? <Link href="/login" className="text-primary hover:text-primary-light transition-colors ml-1">Login</Link>
        </p>
      </form>
    </div>
  );
}

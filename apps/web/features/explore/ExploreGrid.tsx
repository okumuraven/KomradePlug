"use client";

import useSWR from 'swr';
import api from '@/lib/api';
import { Search, MapPin } from 'lucide-react';
import { useState } from 'react';

const fetcher = (url: string) => api.get(url).then(res => res.data);

export default function ExploreGrid() {
  const { data: campuses, isLoading } = useSWR('/campuses', fetcher);
  const [search, setSearch] = useState('');

  const filtered = campuses?.filter((c: any) => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 pb-24 space-y-6">
      <header>
        <h1 className="text-3xl heading">EXPLORE</h1>
        <p className="text-gray-500 font-medium">Discover events in other campuses.</p>
      </header>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
        <input
          type="text"
          placeholder="Search campus or location..."
          className="input h-12 pl-12"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4">
        {isLoading ? (
          [1,2,3,4].map(i => <div key={i} className="h-24 bg-dark-soft animate-pulse rounded-2xl" />)
        ) : (
          filtered?.map((campus: any) => (
            <div key={campus.id} className="card p-4 flex items-center justify-between hover:border-primary/30 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary font-black">
                  {campus.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-white group-hover:text-primary transition-colors">{campus.name}</h3>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <MapPin size={10} />
                    {campus.location}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

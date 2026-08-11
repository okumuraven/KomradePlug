"use client";

import { useState, useEffect, useRef } from 'react';
import api from '@/lib/api';
import { Search, ChevronDown, Check } from 'lucide-react';

interface Campus {
  id: string;
  name: string;
}

interface CampusPickerProps {
  value: string;
  onChange: (value: string) => void;
}

export default function CampusPicker({ value, onChange }: CampusPickerProps) {
  const [campuses, setCampuses] = useState<Campus[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    api.get('/campuses')
      .then(res => setCampuses(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));

    // Handle clicks outside to close dropdown
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredCampuses = campuses.filter(campus =>
    campus.name.toLowerCase().includes(search.toLowerCase())
  );

  const selectedCampus = campuses.find(c => c.id === value);

  if (loading) return <div className="h-14 w-full bg-dark-soft animate-pulse rounded-xl border border-white/5"></div>;

  return (
    <div className="relative space-y-2" ref={dropdownRef}>
      <label className="text-xs font-black tracking-widest text-gray-400 uppercase ml-1">Select Your Campus</label>
      
      <div 
        className={`relative group transition-all ${isOpen ? 'z-50' : 'z-0'}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className={`flex items-center w-full h-14 px-4 bg-dark border rounded-xl cursor-pointer transition-all hover:border-white/20 ${isOpen ? 'border-primary ring-2 ring-primary/20' : 'border-white/10'}`}>
          <Search size={18} className={`mr-3 transition-colors ${isOpen ? 'text-primary' : 'text-gray-500'}`} />
          <input
            type="text"
            placeholder="Type your university name..."
            className="flex-1 bg-transparent text-white outline-none cursor-pointer placeholder:text-gray-600"
            value={isOpen ? search : (selectedCampus?.name || '')}
            onChange={(e) => setSearch(e.target.value)}
            onFocus={() => setIsOpen(true)}
          />
          <ChevronDown size={18} className={`text-gray-500 transition-transform ${isOpen ? 'rotate-180 text-primary' : ''}`} />
        </div>

        {isOpen && (
          <div className="absolute top-full left-0 w-full mt-2 bg-dark-soft border border-white/10 rounded-2xl shadow-2xl overflow-hidden max-h-60 overflow-y-auto z-50 animate-in fade-in slide-in-from-top-2 duration-200">
            {filteredCampuses.length === 0 ? (
              <div className="p-4 text-center text-gray-500 text-sm italic font-medium">
                No campuses found matching "{search}"
              </div>
            ) : (
              filteredCampuses.map((campus) => (
                <div
                  key={campus.id}
                  className={`flex items-center justify-between p-4 cursor-pointer hover:bg-white/5 transition-colors ${value === campus.id ? 'bg-primary/10 text-primary' : 'text-gray-300'}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onChange(campus.id);
                    setSearch('');
                    setIsOpen(false);
                  }}
                >
                  <span className="font-bold tracking-tight">{campus.name}</span>
                  {value === campus.id && <Check size={16} className="text-primary" />}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

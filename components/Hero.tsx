'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function Hero() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const router = useRouter();

  const handleSearch = () => {
    router.push(`/job-search?q=${searchTerm}&c=${category}&l=${location}`);
  };

  return (
    <section className="relative bg-[#0F172A] py-32 md:py-48 lg:py-56 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      <div className="absolute top-0 left-0 right-0 h-96 bg-gradient-to-b from-red-600/10 to-transparent"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-6">
          <div className="inline-flex items-center gap-2 bg-slate-800/50 border border-slate-700 px-4 py-2 rounded-full text-red-500 text-sm font-black uppercase tracking-widest shadow-2xl">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            Platform Live: 2,400+ New Medical Roles Today
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-none tracking-tighter">
            Hire the best <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800">Healthcare</span> talent.
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
            The specialized job board for hospitals, clinics, and medical professionals. Connect with authority.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-white/5 backdrop-blur-xl p-2 rounded-[2.5rem] border border-white/10 shadow-2xl">
            <div className="bg-white rounded-[2rem] p-4 flex flex-col lg:flex-row gap-4 items-center">
              <div className="flex-1 w-full relative">
                <Search className="absolute left-4 top-4 h-5 w-5 text-slate-400" />
                <Input
                  type="text"
                  placeholder="Role, specialty, or hospital..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="h-14 pl-12 border-none focus-visible:ring-0 text-lg font-medium placeholder:text-slate-400"
                />
              </div>

              <div className="hidden lg:block w-px h-10 bg-slate-100" />

              <div className="w-full lg:w-64">
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="h-14 border-none focus:ring-0 text-lg font-medium text-slate-600">
                    <SelectValue placeholder="Specialty" />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-slate-100 shadow-2xl">
                    <SelectItem value="nursing">Nursing</SelectItem>
                    <SelectItem value="cardiology">Cardiology</SelectItem>
                    <SelectItem value="surgery">Surgery</SelectItem>
                    <SelectItem value="pharmacy">Pharmacy</SelectItem>
                    <SelectItem value="tech">Medical Tech</SelectItem>
                    <SelectItem value="admin">Administration</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="hidden lg:block w-px h-10 bg-slate-100" />

              <div className="flex-1 w-full relative">
                <MapPin className="absolute left-4 top-4 h-5 w-5 text-slate-400" />
                <Input
                  type="text"
                  placeholder="Location..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="h-14 pl-12 border-none focus-visible:ring-0 text-lg font-medium placeholder:text-slate-400"
                />
              </div>

              <Button
                onClick={handleSearch}
                className="w-full lg:w-auto h-14 px-10 bg-red-600 hover:bg-red-700 text-white font-black text-lg rounded-2xl shadow-xl shadow-red-500/20 transition-all hover:scale-[1.02] active:scale-95"
              >
                Search
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

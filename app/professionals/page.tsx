'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, User, Users, Briefcase, Mail, MapPin, Search } from 'lucide-react';
import { toast } from 'sonner';

export default function Professionals() {
  const [seekers, setSeekers] = useState<any[]>([]);
  const [employers, setEmployers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [seekRes, empRes] = await Promise.all([
          fetch('/api/users?role=JobSeeker'),
          fetch('/api/users?role=Employer')
        ]);
        const seekData = await seekRes.json();
        const empData = await empRes.json();
        if (seekRes.ok) setSeekers(seekData.users);
        if (empRes.ok) setEmployers(empData.users);
      } catch (error) {
        toast.error('Failed to load professionals');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <Badge className="bg-red-600 mb-4">Directories</Badge>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">Meet the Talent & The Teams</h1>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">A curated showcase of premier healthcare institutions and top-tier medical professionals.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-20 space-y-24">
        {/* Employers Section */}
        <section>
          <div className="flex items-center gap-3 mb-10">
            <div className="p-3 bg-slate-900 rounded-2xl text-white shadow-xl">
              <Building2 className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Hiring Institutions</h2>
              <p className="text-slate-500 font-medium">Leading hospitals, clinics, and medical companies.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
                Array(3).fill(0).map((_, i) => <div key={i} className="h-64 bg-slate-50 rounded-3xl animate-pulse" />)
            ) : employers.length === 0 ? (
                <div className="col-span-full py-12 text-center text-slate-400">No institutions registered yet.</div>
            ) : employers.map((emp: any) => (
              <Card key={emp._id} className="group border-none shadow-lg hover:shadow-2xl transition-all duration-500 rounded-3xl overflow-hidden bg-white border border-slate-50">
                <CardContent className="p-0">
                   <div className="h-32 bg-slate-900 relative">
                        <div className="absolute -bottom-8 left-8">
                            <div className="w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center text-3xl font-black text-slate-900 border-4 border-white group-hover:bg-red-600 group-hover:text-white transition-colors">
                                {emp.companyName.charAt(0)}
                            </div>
                        </div>
                   </div>
                   <div className="p-8 pt-12">
                        <h3 className="text-2xl font-black text-slate-900 mb-2">{emp.companyName}</h3>
                        <p className="text-slate-500 text-sm line-clamp-2 mb-6 font-medium leading-relaxed">{emp.companyDescription}</p>
                        
                        <div className="space-y-4 pt-4 border-t border-slate-50">
                            <div className="flex items-center gap-3">
                                <Users className="w-4 h-4 text-red-600" />
                                <div>
                                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Representative</p>
                                    <p className="text-sm font-bold text-slate-700">{emp.memberName}</p>
                                </div>
                            </div>
                        </div>
                   </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Separator */}
        <div className="h-px bg-slate-100" />

        {/* Seekers Section */}
        <section>
          <div className="flex items-center gap-3 mb-10">
            <div className="p-3 bg-red-600 rounded-2xl text-white shadow-xl shadow-red-100">
              <User className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Active Professionals</h2>
              <p className="text-slate-500 font-medium">Qualified healthcare experts ready for their next challenge.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {loading ? (
                Array(4).fill(0).map((_, i) => <div key={i} className="h-80 bg-slate-50 rounded-3xl animate-pulse" />)
            ) : seekers.length === 0 ? (
                <div className="col-span-full py-12 text-center text-slate-400">No professionals listed yet.</div>
            ) : seekers.map((seeker: any) => (
              <Card key={seeker._id} className="group border-none shadow-md hover:shadow-xl transition-all duration-300 rounded-3xl bg-slate-50/50 border border-transparent hover:border-red-100 hover:bg-white text-center p-8">
                <CardContent className="p-0">
                  <div className="w-20 h-20 bg-white rounded-full mx-auto flex items-center justify-center text-2xl font-black text-slate-300 border-2 border-slate-100 mb-6 group-hover:border-red-600 group-hover:text-red-600 transition-all">
                    {seeker.name.charAt(0)}
                  </div>
                  <h3 className="text-xl font-black text-slate-900 mb-1">{seeker.name}</h3>
                  <Badge variant="secondary" className="bg-slate-200 text-slate-700 hover:bg-slate-200 mb-4">{seeker.profession}</Badge>
                  
                  <p className="text-sm text-slate-500 line-clamp-3 mb-6 font-medium italic">"{seeker.description}"</p>
                  
                  <div className="pt-6 border-t border-slate-200/50 flex flex-col gap-2">
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Experience</p>
                    <p className="text-sm font-bold text-slate-700">{seeker.experience}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}

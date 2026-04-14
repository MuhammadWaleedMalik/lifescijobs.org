'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JobCard from '@/components/JobCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, MapPin, Filter, BriefcaseIcon, Clock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

export default function JobSearch() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch('/api/jobs?status=Approved');
        const data = await res.json();
        if (res.ok) setJobs(data.jobs);
      } catch (error) {
        toast.error('Failed to load jobs');
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const handleApply = async (jobId: string) => {
    if (!user) {
      toast.error('Please log in as a Job Seeker to apply');
      return;
    }
    if (user.role !== 'JobSeeker') {
      toast.error('Only Job Seekers can apply for jobs');
      return;
    }

    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobId }),
      });
      const result = await res.json();
      if (res.ok) {
        toast.success('Application submitted successfully!');
      } else {
        toast.error(result.error || 'Failed to apply');
      }
    } catch (error) {
      toast.error('Something went wrong');
    }
  };

  const filteredJobs = jobs.filter((job: any) => 
    job.jobName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      
      <div className="bg-slate-900 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-black text-white mb-6">Explore Medical Opportunities</h1>
            <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto font-medium">Join thousand of professionals finding their next role in hospitals, clinics, and research centers worldwide.</p>
            
            <div className="max-w-4xl mx-auto bg-white p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2">
                <div className="flex-1 relative">
                    <Search className="absolute left-4 top-4 h-5 w-5 text-slate-400" />
                    <Input 
                        placeholder="Job title, specialty, or keywords..." 
                        className="h-14 pl-12 border-none focus-visible:ring-0 text-lg" 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="w-px bg-slate-100 hidden md:block" />
                <div className="flex-1 relative">
                    <MapPin className="absolute left-4 top-4 h-5 w-5 text-slate-400" />
                    <Input 
                        placeholder="Location or remote..." 
                        className="h-14 pl-12 border-none focus-visible:ring-0 text-lg" 
                    />
                </div>
                <Button className="h-14 px-8 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-lg">
                    Find Careers
                </Button>
            </div>
        </div>
      </div>

      <div className="flex-1 max-w-7xl mx-auto px-4 py-12 w-full grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Filter className="w-4 h-4 text-red-600" /> Filters
                </h3>
                <div className="space-y-4">
                    <div>
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 block">Employment Type</label>
                        <div className="space-y-2">
                            {['Full Time', 'Part Time', 'Contract', 'Internship'].map((t) => (
                                <label key={t} className="flex items-center gap-2 text-sm text-slate-600 font-medium cursor-pointer hover:text-red-600">
                                    <input type="checkbox" className="rounded border-slate-200 text-red-600 focus:ring-red-500" />
                                    {t}
                                </label>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </aside>

        <section className="lg:col-span-3 space-y-6">
            <div className="flex items-center justify-between">
                <p className="text-slate-500 font-medium">Showing <span className="text-slate-900 font-bold">{filteredJobs.length}</span> verified medical roles</p>
                <select className="bg-transparent text-sm font-bold text-slate-600 outline-none cursor-pointer">
                    <option>Most Recent</option>
                    <option>Salary: High to Low</option>
                </select>
            </div>

            {loading ? (
                <div className="py-20 text-center space-y-4">
                    <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <p className="text-slate-400 font-medium">Verifying job listings...</p>
                </div>
            ) : filteredJobs.length === 0 ? (
                <div className="py-20 bg-white rounded-3xl border border-dashed border-slate-200 text-center">
                    <BriefcaseIcon className="w-16 h-16 text-slate-100 mx-auto mb-4" />
                    <p className="text-slate-500 font-bold">No matching medical roles found.</p>
                    <p className="text-slate-400 text-sm mt-1">Try broadening your search criteria.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4">
                    {filteredJobs.map((job: any) => (
                        <div key={job._id} className="group bg-white p-6 rounded-3xl border border-slate-100 hover:border-red-100 hover:shadow-2xl hover:shadow-red-50/50 transition-all duration-500 relative overflow-hidden">
                             <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-10 transition-opacity">
                                <BriefcaseIcon className="w-24 h-24" />
                             </div>
                             <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                                <div className="flex items-start gap-4">
                                    <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-slate-200 group-hover:bg-red-600 transition-colors">
                                        {job.companyName.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-slate-900 group-hover:text-red-600 transition-colors">{job.jobName}</h3>
                                        <p className="text-slate-500 font-bold flex items-center gap-2 mt-1">
                                            {job.companyName} 
                                            <span className="w-1 h-1 bg-slate-300 rounded-full" />
                                            <span className="text-red-600">{job.salaryDescription}</span>
                                        </p>
                                        <div className="flex items-center gap-4 mt-4">
                                            <div className="text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 flex items-center gap-1.5">
                                                <Clock className="w-3.5 h-3.5" /> {job.workingHours}
                                            </div>
                                            <div className="text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                                                Exp: {job.experienceRequired}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-3">
                                     <Button 
                                        onClick={() => handleApply(job._id)}
                                        className="bg-slate-900 hover:bg-red-600 text-white font-bold h-12 px-8 rounded-2xl shadow-xl transition-all hover:-translate-y-1 active:scale-95"
                                     >
                                        Quick Apply Now
                                     </Button>
                                     <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Verification ID: {job._id.slice(-6).toUpperCase()}</p>
                                </div>
                             </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
      </div>

      <Footer />
    </main>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { Clock, Archive, Briefcase, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

export default function EmployerHistory() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch(`/api/jobs?employerId=${user?.id}&status=Closed`);
        const data = await res.json();
        if (res.ok) setJobs(data.jobs);
      } catch (error) {
        toast.error('Failed to load history');
      } finally {
        setLoading(false);
      }
    };
    if (user?.id) fetchJobs();
  }, [user]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Historical Archives</h1>
        <p className="text-slate-500">View successfully filled or permanently closed positions.</p>
      </div>

      <Card className="border-none shadow-xl">
        <CardHeader className="bg-slate-50/50 border-b border-slate-100">
           <CardTitle className="flex items-center gap-2">
            <Archive className="w-5 h-5 text-red-600" />
            Closed Listings
           </CardTitle>
           <CardDescription>Positions that are no longer accepting applicants.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-500 text-xs font-bold uppercase tracking-wider">
                  <th className="px-6 py-4">Position Name</th>
                  <th className="px-6 py-4">Outcome</th>
                  <th className="px-6 py-4">Closed Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                    <tr><td colSpan={3} className="py-20 text-center text-slate-400 font-medium italic">Scanning archives...</td></tr>
                ) : jobs.length === 0 ? (
                    <tr><td colSpan={3} className="py-20 text-center text-slate-400 font-medium italic">No closed positions found in your history.</td></tr>
                ) : jobs.map((job: any) => (
                  <tr key={job._id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-6">
                      <p className="font-bold text-slate-900">{job.jobName}</p>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">Ref: {job._id.slice(-8)}</p>
                    </td>
                    <td className="px-6 py-6 font-bold text-slate-500">
                      <Badge variant="secondary" className="bg-slate-100 text-slate-700">Closed / Filled</Badge>
                    </td>
                    <td className="px-6 py-6 text-sm text-slate-400">
                        {new Date(job.updatedAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

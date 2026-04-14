'use client';

import { useState, useEffect } from 'react';
import { Briefcase, CheckCircle, XCircle, Clock, Trash2, Search, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

export default function AdminJobs() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchJobs = async () => {
    try {
      const res = await fetch('/api/jobs');
      const data = await res.json();
      if (res.ok) setJobs(data.jobs);
    } catch (error) {
      toast.error('Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleStatusUpdate = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/jobs/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        toast.success(`Job updated to ${newStatus}`);
        setJobs(jobs.map((j: any) => j._id === id ? { ...j, status: newStatus } : j));
      }
    } catch (error) {
      toast.error('Update failed');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Permanently delete this job?')) return;
    try {
      const res = await fetch(`/api/jobs/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('Job deleted');
        setJobs(jobs.filter((j: any) => j._id !== id));
      }
    } catch (error) {
      toast.error('Delete failed');
    }
  };

  const filteredJobs = jobs.filter((j: any) => 
    j.jobName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    j.companyName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Global Job Management</h1>
          <p className="text-slate-500">Monitor and moderate all medical listings across the platform.</p>
        </div>
        <div className="relative w-80">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input 
                placeholder="Search jobs or companies..." 
                className="pl-10 h-11" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
      </div>

      <Card className="border-none shadow-xl">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                  <th className="px-6 py-4">Job Role</th>
                  <th className="px-6 py-4">Institution</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Created At</th>
                  <th className="px-6 py-4 text-right">Moderation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                    <tr><td colSpan={5} className="py-20 text-center text-slate-400">Syncing job database...</td></tr>
                ) : filteredJobs.length === 0 ? (
                    <tr><td colSpan={5} className="py-20 text-center text-slate-400">No jobs matching your criteria.</td></tr>
                ) : filteredJobs.map((job: any) => (
                  <tr key={job._id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-5">
                      <p className="font-bold text-slate-900">{job.jobName}</p>
                      <p className="text-xs text-slate-500 line-clamp-1">{job.workingHours}</p>
                    </td>
                    <td className="px-6 py-5">
                      <p className="font-semibold text-slate-700">{job.companyName}</p>
                    </td>
                    <td className="px-6 py-5">
                      <Badge className={
                        job.status === 'Approved' ? 'bg-green-100 text-green-700 hover:bg-green-100' : 
                        job.status === 'Closed' ? 'bg-slate-200 text-slate-700 hover:bg-slate-200' : 
                        'bg-amber-100 text-amber-700 hover:bg-amber-100'
                      }>
                        {job.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-5 text-sm text-slate-500">
                      {new Date(job.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-5 text-right">
                       <div className="flex justify-end gap-2">
                         {job.status === 'Pending Approval' && (
                            <Button size="icon" variant="outline" className="h-8 w-8 text-green-600 hover:bg-green-50" title="Approve" onClick={() => handleStatusUpdate(job._id, 'Approved')}>
                                <CheckCircle className="w-4 h-4" />
                            </Button>
                         )}
                         {job.status === 'Approved' && (
                            <Button size="icon" variant="outline" className="h-8 w-8 text-amber-600 hover:bg-amber-50" title="Close" onClick={() => handleStatusUpdate(job._id, 'Closed')}>
                                <XCircle className="w-4 h-4" />
                            </Button>
                         )}
                         <Button size="icon" variant="outline" className="h-8 w-8 text-red-600 hover:bg-red-50" title="Delete" onClick={() => handleDelete(job._id)}>
                            <Trash2 className="w-4 h-4" />
                         </Button>
                       </div>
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

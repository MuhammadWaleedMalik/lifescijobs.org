'use client';

import { useState, useEffect } from 'react';
import { Briefcase, Clock, FileText, PlusCircle, Trash2, Edit, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';
import Link from 'next/link';

export default function MyJobs() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch(`/api/jobs?employerId=${user?.id}`);
        const data = await res.json();
        if (res.ok) setJobs(data.jobs);
      } catch (error) {
        toast.error('Failed to load your jobs');
      } finally {
        setLoading(false);
      }
    };
    if (user?.id) fetchJobs();
  }, [user]);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this listing?')) return;
    try {
      const res = await fetch(`/api/jobs/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('Job deleted successfully');
        setJobs(jobs.filter((j: any) => j._id !== id));
      }
    } catch (error) {
      toast.error('Deletion failed');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">My Job Listings</h1>
          <p className="text-slate-500">Manage all positions posted by your institution.</p>
        </div>
        <Link href="/dashboard/employer/post">
          <Button className="bg-red-600 hover:bg-red-700 h-11 px-6 font-bold">
            <PlusCircle className="w-5 h-5 mr-2" />
            Post New Role
          </Button>
        </Link>
      </div>

      <Card className="border-none shadow-xl">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                  <th className="px-6 py-4">Position</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Applications</th>
                  <th className="px-6 py-4">Posted Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                    <tr><td colSpan={5} className="py-20 text-center text-slate-400">Retrieving your listings...</td></tr>
                ) : jobs.length === 0 ? (
                    <tr><td colSpan={5} className="py-20 text-center text-slate-400">You haven't posted any jobs yet.</td></tr>
                ) : jobs.map((job: any) => (
                  <tr key={job._id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-5">
                      <p className="font-bold text-slate-900">{job.jobName}</p>
                      <p className="text-xs text-slate-500">{job.workingHours}</p>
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
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                        <FileText className="w-4 h-4 text-slate-400" />
                        {/* Application count would go here, hardcoding for now as API doesn't aggregate it yet */}
                        <span className="bg-slate-100 px-2 py-0.5 rounded text-xs">View on App page</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-sm text-slate-500">
                      {new Date(job.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-5 text-right">
                       <div className="flex justify-end gap-2">
                         <Link href={`/dashboard/employer/applications?jobId=${job._id}`}>
                            <Button size="icon" variant="outline" className="h-8 w-8 text-blue-600 hover:bg-blue-50" title="View Applications">
                                <ExternalLink className="w-4 h-4" />
                            </Button>
                         </Link>
                         <Button size="icon" variant="outline" className="h-8 w-8 text-red-600 hover:bg-red-50" title="Delete Job" onClick={() => handleDelete(job._id)}>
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

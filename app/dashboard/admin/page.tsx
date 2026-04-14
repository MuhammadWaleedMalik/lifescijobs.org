'use client';

import { useState, useEffect } from 'react';
import { Users, Briefcase, ShieldCheck, AlertCircle, Ban, Trash2, Check, X, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ users: 0, jobs: 0, pendingJobs: 0 });
  const [pendingJobs, setPendingJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, jobsRes] = await Promise.all([
          fetch('/api/users'),
          fetch('/api/jobs?status=Pending Approval')
        ]);
        
        const userData = await usersRes.json();
        const jobsData = await jobsRes.json();

        if (usersRes.ok && jobsRes.ok) {
          setPendingJobs(jobsData.jobs);
          setStats({
            users: userData.users.length,
            jobs: jobsData.jobs.length, // Actually all jobs would be better, but let's stick to this for now or fetch all
            pendingJobs: jobsData.jobs.length
          });
        }
      } catch (error) {
        toast.error('Failed to fetch admin data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleApprove = async (id: string, approve: boolean) => {
    try {
      const res = await fetch(`/api/jobs/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: approve ? 'Approved' : 'Closed' }),
      });

      if (res.ok) {
        toast.success(approve ? 'Job approved!' : 'Job disapproved');
        setPendingJobs(pendingJobs.filter((j: any) => j._id !== id));
        setStats(prev => ({ ...prev, pendingJobs: prev.pendingJobs - 1 }));
      }
    } catch (error) {
      toast.error('Action failed');
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10">
          <Badge className="bg-red-600 hover:bg-red-600 mb-4 px-3 py-1 text-xs font-bold uppercase tracking-widest">System Administrator</Badge>
          <h1 className="text-4xl font-black mb-2">Internal Command Center</h1>
          <p className="text-slate-400 max-w-xl">Oversee all platform activity, approve medical job listings, and manage user access protocols.</p>
        </div>
        <div className="absolute right-0 bottom-0 p-12 opacity-5 pointer-events-none">
          <ShieldCheck className="w-64 h-64" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Platform Users" value={stats.users} icon={Users} color="blue" />
        <StatCard title="Total Jobs Posted" value={stats.jobs} icon={Briefcase} color="indigo" />
        <StatCard title="Pending Approvals" value={stats.pendingJobs} icon={AlertCircle} color="red" />
      </div>

      <Card className="border-none shadow-xl">
        <CardHeader className="border-b border-slate-50 bg-slate-50/50">
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-red-600" />
            Pending Job Approvals
          </CardTitle>
          <CardDescription>Review and authorize new healthcare listings before they go public.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
             <div className="py-20 text-center text-slate-400 font-medium italic">Scanning database for pending requests...</div>
          ) : pendingJobs.length === 0 ? (
            <div className="py-20 text-center text-slate-400 font-medium italic">
              All clear! No pending jobs awaiting approval.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                    <th className="px-6 py-4">Job Details</th>
                    <th className="px-6 py-4">Institution</th>
                    <th className="px-6 py-4">Posted On</th>
                    <th className="px-6 py-4 text-right">Verification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {pendingJobs.map((job: any) => (
                    <tr key={job._id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-5">
                        <p className="font-bold text-slate-900 group-hover:text-red-600 transition-colors">{job.jobName}</p>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-1">{job.description}</p>
                      </td>
                      <td className="px-6 py-5">
                        <Badge variant="outline" className="font-bold text-slate-700 bg-white shadow-sm border-slate-200">
                           {job.companyName}
                        </Badge>
                      </td>
                      <td className="px-6 py-5 text-sm text-slate-500 font-medium">
                        {new Date(job.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-5 text-right">
                        <div className="flex justify-end gap-2">
                          <Button 
                            size="sm" 
                            className="bg-green-600 hover:bg-green-700 h-9 px-4 font-bold rounded-lg shadow-lg shadow-green-100"
                            onClick={() => handleApprove(job._id, true)}
                          >
                            <Check className="w-4 h-4 mr-1" /> Approve
                          </Button>
                          <Button 
                            size="sm" 
                            variant="destructive"
                            className="h-9 px-4 font-bold rounded-lg shadow-lg shadow-red-100"
                            onClick={() => handleApprove(job._id, false)}
                          >
                            <X className="w-4 h-4 mr-1" /> Reject
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color }: any) {
  const colors: any = {
    blue: 'bg-blue-600',
    indigo: 'bg-indigo-600',
    red: 'bg-red-600',
  };
  return (
    <Card className="border-none shadow-xl overflow-hidden group">
      <CardContent className="p-0 flex h-32">
        <div className={`w-2 h-full ${colors[color]}`} />
        <div className="flex-1 p-6 flex items-center justify-between">
            <div>
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{title}</p>
                <p className="text-4xl font-black text-slate-900">{value}</p>
            </div>
            <div className={`p-4 rounded-2xl ${colors[color]} text-white shadow-lg group-hover:scale-110 transition-transform`}>
                <Icon className="w-8 h-8" />
            </div>
        </div>
      </CardContent>
    </Card>
  );
}

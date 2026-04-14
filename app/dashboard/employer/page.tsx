'use client';

import { useState, useEffect } from 'react';
import { Briefcase, FileText, CheckCircle, Clock, PlusCircle, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';
import Link from 'next/link';

export default function EmployerDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ totalActive: 0, pendingApproval: 0, totalApps: 0 });
  const [recentJobs, setRecentJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [jobsRes, appsRes] = await Promise.all([
          fetch(`/api/jobs?employerId=${user?.id}`),
          fetch('/api/applications')
        ]);
        
        const jobsData = await jobsRes.json();
        const appsData = await appsRes.json();

        if (jobsRes.ok) {
          setRecentJobs(jobsData.jobs.slice(0, 5));
          const active = jobsData.jobs.filter((j: any) => j.status === 'Approved').length;
          const pending = jobsData.jobs.filter((j: any) => j.status === 'Pending Approval').length;
          setStats({
            totalActive: active,
            pendingApproval: pending,
            totalApps: appsData.applications?.length || 0
          });
        }
      } catch (error) {
        toast.error('Failed to fetch dashboard data');
      } finally {
        setLoading(false);
      }
    };
    if (user?.id) fetchData();
  }, [user]);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Company Dashboard</h1>
          <p className="text-slate-500">Manage your postings and review incoming talent.</p>
        </div>
        <Link href="/dashboard/employer/post">
          <Button className="bg-red-600 hover:bg-red-700 h-12 px-6 font-bold">
            <PlusCircle className="w-5 h-5 mr-2" />
            Post a New Job
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Active Listings" value={stats.totalActive} icon={Briefcase} color="blue" />
        <StatCard title="Pending Approval" value={stats.pendingApproval} icon={Clock} color="amber" />
        <StatCard title="Total Applications" value={stats.totalApps} icon={FileText} color="indigo" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-lg">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle>Recent Listings</CardTitle>
              <Link href="/dashboard/employer/my-jobs" className="text-sm text-red-600 font-medium hover:underline">View All</Link>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="py-8 text-center text-slate-400">Loading jobs...</div>
            ) : recentJobs.length === 0 ? (
              <div className="py-8 text-center text-slate-400">No jobs posted yet.</div>
            ) : (
              <div className="space-y-4">
                {recentJobs.map((job: any) => (
                  <div key={job._id} className="flex items-center justify-between p-3 rounded-lg border border-slate-50 hover:bg-slate-50 transition-colors">
                    <div>
                      <p className="font-semibold text-slate-900">{job.jobName}</p>
                      <p className="text-xs text-slate-500">{new Date(job.createdAt).toLocaleDateString()}</p>
                    </div>
                    <Badge variant={job.status === 'Approved' ? 'default' : 'secondary'} 
                      className={job.status === 'Approved' ? 'bg-green-100 text-green-700 hover:bg-green-100' : ''}>
                      {job.status}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg bg-slate-900 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
              <Briefcase className="w-32 h-32" />
          </div>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription className="text-slate-400">Common tasks for hiring managers.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 relative z-10">
            <ActionButton href="/dashboard/employer/applications" label="Review Applications" icon={FileText} />
            <ActionButton href="/dashboard/employer/profile" label="Edit Company Info" icon={CheckCircle} />
            <ActionButton href="/job-search" label="View Public Board" icon={ArrowRight} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color }: any) {
  const colors: any = {
    blue: 'bg-blue-50 text-blue-600',
    amber: 'bg-amber-50 text-amber-600',
    indigo: 'bg-indigo-50 text-indigo-600',
  };
  return (
    <Card className="border-none shadow-md">
      <CardContent className="p-6 flex items-center space-x-4">
        <div className={`p-4 rounded-2xl ${colors[color]}`}>
          <Icon className="w-8 h-8" />
        </div>
        <div>
          <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">{title}</p>
          <p className="text-3xl font-black text-slate-900">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function ActionButton({ href, label, icon: Icon }: any) {
  return (
    <Link href={href}>
      <Button variant="ghost" className="w-full justify-start text-slate-300 hover:text-white hover:bg-slate-800 h-12 gap-3 font-medium">
        <Icon className="w-5 h-5" />
        {label}
        <ArrowRight className="w-4 h-4 ml-auto opacity-50" />
      </Button>
    </Link>
  );
}

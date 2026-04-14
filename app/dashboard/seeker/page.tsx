'use client';

import { useState, useEffect } from 'react';
import { Briefcase, FileText, CheckCircle, Clock, XCircle, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';
import Link from 'next/link';

export default function SeekerDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, pending: 0, accepted: 0, rejected: 0 });
  const [apps, setApps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/applications');
        const data = await res.json();
        if (res.ok) {
          setApps(data.applications);
          const s = data.applications.reduce((acc: any, app: any) => {
            acc.total++;
            acc[app.status.toLowerCase()]++;
            return acc;
          }, { total: 0, pending: 0, accepted: 0, rejected: 0 });
          setStats(s);
        }
      } catch (error) {
        toast.error('Failed to fetch applications');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to withdraw this application?')) return;
    try {
      const res = await fetch(`/api/applications/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('Application withdrawn');
        setApps(apps.filter((a: any) => a._id !== id));
      }
    } catch (error) {
      toast.error('Failed to withdraw');
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Welcome back, {user?.name || 'Professional'}!</h1>
        <p className="text-slate-500">Track your healthcare career progress.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Total Applied" value={stats.total} icon={FileText} color="blue" />
        <StatCard title="Pending" value={stats.pending} icon={Clock} color="amber" />
        <StatCard title="Accepted" value={stats.accepted} icon={CheckCircle} color="green" />
        <StatCard title="Rejected" value={stats.rejected} icon={XCircle} color="red" />
      </div>

      <Card className="border-none shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>My Applications</CardTitle>
            <CardDescription>Status of your recent job applications.</CardDescription>
          </div>
          <Link href="/job-search">
            <Button className="bg-red-600 hover:bg-red-700">
              <Search className="w-4 h-4 mr-2" />
              Find More Jobs
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          {loading ? (
             <div className="py-10 text-center text-slate-400">Loading applications...</div>
          ) : apps.length === 0 ? (
            <div className="py-10 text-center text-slate-400">
              You haven't applied for any jobs yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-100 italic text-slate-500 text-sm">
                    <th className="pb-3 font-medium">Job Title</th>
                    <th className="pb-3 font-medium">Company</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium">Applied Date</th>
                    <th className="pb-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {apps.map((app: any) => (
                    <tr key={app._id} className="text-sm">
                      <td className="py-4 font-semibold text-slate-900">{app.jobId?.jobName}</td>
                      <td className="py-4 text-slate-600">{app.jobId?.companyName}</td>
                      <td className="py-4">
                        <Badge variant={app.status === 'Accepted' ? 'default' : app.status === 'Rejected' ? 'destructive' : 'secondary'} 
                          className={app.status === 'Accepted' ? 'bg-green-100 text-green-700 hover:bg-green-100' : ''}>
                          {app.status}
                        </Badge>
                      </td>
                      <td className="py-4 text-slate-500">{new Date(app.createdAt).toLocaleDateString()}</td>
                      <td className="py-4 text-right">
                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => handleDelete(app._id)}>
                          Withdraw
                        </Button>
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
    blue: 'bg-blue-50 text-blue-600',
    amber: 'bg-amber-50 text-amber-600',
    green: 'bg-green-50 text-green-600',
    red: 'bg-red-50 text-red-600',
  };
  return (
    <Card className="border-none shadow-md">
      <CardContent className="p-6 flex items-center space-x-4">
        <div className={`p-3 rounded-xl ${colors[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <p className="text-sm text-slate-500 font-medium">{title}</p>
          <p className="text-2xl font-bold text-slate-900">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

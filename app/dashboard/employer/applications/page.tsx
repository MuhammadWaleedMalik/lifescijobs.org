'use client';

import { useState, useEffect } from 'react';
import { FileText, Check, X, Mail, Phone, ExternalLink, Briefcase, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

export default function EmployerApplications() {
  const [apps, setApps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchApplications = async () => {
    try {
      const res = await fetch('/api/applications');
      const data = await res.json();
      if (res.ok) setApps(data.applications);
    } catch (error) {
      toast.error('Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleStatusUpdate = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/applications/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        toast.success(`Candidate ${newStatus}`);
        setApps(apps.map((a: any) => a._id === id ? { ...a, status: newStatus } : a));
      }
    } catch (error) {
      toast.error('Update failed');
    }
  };

  const filteredApps = apps.filter((a: any) => 
    a.jobId?.jobName?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    a.userId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.userId?.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Incoming Applications</h1>
          <p className="text-slate-500">Review and manage candidates for your active medical roles.</p>
        </div>
        <div className="relative w-80">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input 
                placeholder="Search candidates or jobs..." 
                className="pl-10 h-11 border-slate-200" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
      </div>

      <Card className="border-none shadow-xl overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                  <th className="px-6 py-4">Candidate Information</th>
                  <th className="px-6 py-4">Target Role</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Applied On</th>
                  <th className="px-6 py-4 text-right">Decision</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                    <tr><td colSpan={5} className="py-20 text-center text-slate-400">Processing applications...</td></tr>
                ) : filteredApps.length === 0 ? (
                    <tr><td colSpan={5} className="py-20 text-center text-slate-400">No applications received yet.</td></tr>
                ) : filteredApps.map((app: any) => (
                  <tr key={app._id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-5">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center font-bold text-red-600">
                          {app.userId?.name?.charAt(0) || '?'}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{app.userId?.name}</p>
                          <p className="text-xs text-slate-500 flex items-center gap-1">
                            <Mail className="w-3 h-3" /> {app.userId?.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <p className="font-semibold text-slate-700">{app.jobId?.jobName}</p>
                      <Badge variant="outline" className="text-[10px] uppercase font-black tracking-tighter">
                        ID: {app.jobId?._id?.slice(-6)}
                      </Badge>
                    </td>
                    <td className="px-6 py-5">
                      <Badge className={
                        app.status === 'Accepted' ? 'bg-green-100 text-green-700 hover:bg-green-100' : 
                        app.status === 'Rejected' ? 'bg-red-100 text-red-700 hover:bg-red-100' : 
                        'bg-amber-100 text-amber-700 hover:bg-amber-100'
                      }>
                        {app.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-5 text-sm text-slate-500">
                      {new Date(app.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-5 text-right">
                       {app.status === 'Pending' ? (
                        <div className="flex justify-end gap-2">
                          <Button 
                            size="sm" 
                            className="bg-green-600 hover:bg-green-700 h-9 font-bold"
                            onClick={() => handleStatusUpdate(app._id, 'Accepted')}
                          >
                            <Check className="w-4 h-4 mr-1" /> Hire
                          </Button>
                          <Button 
                            size="sm" 
                            variant="destructive"
                            className="h-9 font-bold"
                            onClick={() => handleStatusUpdate(app._id, 'Rejected')}
                          >
                            <X className="w-4 h-4 mr-1" /> Reject
                          </Button>
                        </div>
                       ) : (
                         <span className="text-xs font-bold text-slate-400">Actions disabled</span>
                       )}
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

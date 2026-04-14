'use client';

import { useState, useEffect } from 'react';
import { FileText, Briefcase, MapPin, Clock, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

export default function SeekerApplications() {
  const [apps, setApps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchData = async () => {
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
    fetchData();
  }, []);

  const filteredApps = apps.filter((a: any) => 
    a.jobId?.jobName?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    a.jobId?.companyName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Application Tracking</h1>
          <p className="text-slate-500">Monitor the status of your various healthcare job applications.</p>
        </div>
        <div className="relative w-80">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input 
                placeholder="Search by job or company..." 
                className="pl-10 h-11 border-slate-200" 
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
                  <th className="px-6 py-4">Job Role & Institution</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Applied Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                    <tr><td colSpan={4} className="py-20 text-center text-slate-400">Syncing applications...</td></tr>
                ) : filteredApps.length === 0 ? (
                    <tr><td colSpan={4} className="py-20 text-center text-slate-400">No matching applications found.</td></tr>
                ) : filteredApps.map((app: any) => (
                  <tr key={app._id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-900">{app.jobId?.jobName}</span>
                        <span className="text-xs text-slate-500 font-medium flex items-center gap-1 mt-1">
                            {app.jobId?.companyName}
                        </span>
                      </div>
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
                    <td className="px-6 py-5 text-sm text-slate-500 font-medium">
                      {new Date(app.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-5 text-right">
                       <Button variant="ghost" size="sm" className="text-red-600 font-bold hover:bg-red-50">
                        View Details
                       </Button>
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

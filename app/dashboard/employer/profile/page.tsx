'use client';

import { useState } from 'react';
import { User as UserIcon, Building2, Mail, Phone, FileText, Save, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

export default function EmployerProfile() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Profile update logic would go here
    setTimeout(() => {
        toast.success('Institutional profile updated successfully');
        setLoading(false);
    }, 1000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Institutional Profile</h1>
        <p className="text-slate-500">Manage your company details and representative information.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            <Card className="border-none shadow-xl">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-red-600" />
                        Company Details
                    </CardTitle>
                    <CardDescription>This information is visible to all job seekers.</CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label>Company Name</Label>
                                <Input defaultValue={user?.companyName} required />
                            </div>
                            <div className="space-y-2">
                                <Label>Industry</Label>
                                <Input defaultValue="Healthcare / Medical" disabled />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Institutional Description</Label>
                            <Textarea className="min-h-[150px]" placeholder="Tell us about your hospital or clinic..." />
                        </div>
                        
                        <div className="h-px bg-slate-100 my-4" />
                        
                         <CardTitle className="text-lg flex items-center gap-2 mb-4">
                            <UserIcon className="w-5 h-5 text-red-600" />
                            Primary Representative
                        </CardTitle>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label>Full Name</Label>
                                <Input placeholder="Hiring Manager Name" />
                            </div>
                            <div className="space-y-2">
                                <Label>Position / Role</Label>
                                <Input placeholder="eg. HR Director" />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="bg-slate-50/50 border-t border-slate-100 p-6 flex justify-end">
                        <Button type="submit" className="bg-red-600 hover:bg-red-700 h-11 px-8 font-bold" disabled={loading}>
                            {loading ? 'Saving...' : (
                                <span className="flex items-center">
                                    <Save className="w-4 h-4 mr-2" /> Save Changes
                                </span>
                            )}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>

        <div className="space-y-6">
            <Card className="border-none shadow-lg bg-slate-900 text-white">
                <CardHeader>
                    <CardTitle className="text-lg">Security & Privacy</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
                        <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Account Email</p>
                        <p className="font-medium">{user?.email}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
                        <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Status</p>
                        <div className="flex items-center gap-2 text-green-400 font-bold">
                            <ShieldCheck className="w-4 h-4" /> Fully Verified
                        </div>
                    </div>
                    <Button variant="outline" className="w-full border-slate-700 text-slate-300 hover:bg-slate-800 font-bold">
                        Change Password
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}

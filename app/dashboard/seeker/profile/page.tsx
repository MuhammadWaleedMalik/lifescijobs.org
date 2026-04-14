'use client';

import { useState } from 'react';
import { User as UserIcon, Mail, Phone, FileText, Save, ShieldCheck, BriefcaseIcon, GraduationCap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

export default function SeekerProfile() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Profile update logic would go here
    setTimeout(() => {
        toast.success('Professional profile updated successfully');
        setLoading(false);
    }, 1000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Professional Profile</h1>
        <p className="text-slate-500">Keep your healthcare career details up to date for better job matching.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
        <div className="lg:col-span-2 space-y-8">
            <Card className="border-none shadow-xl">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <FileText className="w-5 h-5 text-red-600" />
                        Career Specifications
                    </CardTitle>
                    <CardDescription>Your information helps hospitals find the right match.</CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label>Full Name</Label>
                                <Input defaultValue={user?.name} required />
                            </div>
                            <div className="space-y-2">
                                <Label>Profession</Label>
                                <Input defaultValue={user?.profession} placeholder="eg. Clinical Pharmacist" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label>Experience level</Label>
                                <Input defaultValue={user?.experience} placeholder="eg. 5+ Years" />
                            </div>
                            <div className="space-y-2">
                                <Label>Phone Number</Label>
                                <Input defaultValue={user?.phoneNumber} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label>Professional Bio</Label>
                            <Textarea className="min-h-[150px]" placeholder="Briefly describe your medical background and career goals..." defaultValue={user?.description} />
                        </div>
                    </CardContent>
                    <CardFooter className="bg-slate-50/50 border-t border-slate-100 p-6 flex justify-end">
                        <Button type="submit" className="bg-red-600 hover:bg-red-700 h-11 px-8 font-bold" disabled={loading}>
                            {loading ? 'Updating...' : (
                                <span className="flex items-center">
                                    <Save className="w-4 h-4 mr-2" /> Update Profile
                                </span>
                            )}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>

        <div className="space-y-6">
            <Card className="border-none shadow-lg bg-[#1E293B] text-white overflow-hidden relative">
                 <div className="absolute top-0 right-0 p-8 opacity-5">
                    <BriefcaseIcon className="w-32 h-32" />
                </div>
                <CardHeader>
                    <CardTitle className="text-lg">Account Verified</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 relative z-10">
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 border border-slate-700">
                        <ShieldCheck className="w-6 h-6 text-green-400" />
                        <div>
                            <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Trust Status</p>
                            <p className="text-sm font-bold text-green-400">Identity Verified</p>
                        </div>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed italic">
                        Verified professionals receive 4x more engagement from hospital HR departments.
                    </p>
                </CardContent>
            </Card>

            <Card className="border-none shadow-none bg-slate-100">
                <CardHeader>
                    <CardTitle className="text-sm font-black text-slate-500 uppercase tracking-widest">Account Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    <Button variant="outline" className="w-full h-11 justify-start font-bold text-slate-700 bg-white">
                        Reset Password
                    </Button>
                    <Button variant="outline" className="w-full h-11 justify-start font-bold text-red-600 border-red-100 hover:bg-red-50 bg-white">
                        Delete My Account
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}

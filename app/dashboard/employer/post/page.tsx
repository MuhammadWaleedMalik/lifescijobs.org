'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Briefcase, Clock, DollarSign, Building, GraduationCap, ChevronLeft, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';
import Link from 'next/link';

export default function PostJob() {
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          companyName: user?.companyName || 'Unknown Company'
        }),
      });

      if (res.ok) {
        toast.success('Job posted and pending approval!');
        router.push('/dashboard/employer');
      } else {
        const result = await res.json();
        toast.error(result.error || 'Failed to post job');
      }
    } catch (error) {
      toast.error('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <Link href="/dashboard/employer">
        <Button variant="ghost" className="pl-0 text-slate-500 hover:text-slate-900">
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back to Dashboard
        </Button>
      </Link>

      <div className="max-w-3xl">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Post a New Role</h1>
        <p className="text-slate-500">Recruit top healthcare professionals for your institution.</p>
      </div>

      <Card className="max-w-3xl border-none shadow-xl">
        <CardHeader className="bg-slate-50 border-b border-slate-100 p-8">
          <CardTitle>Job Specification</CardTitle>
          <CardDescription>All fields are required for approval.</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="p-8 space-y-6">
            <div className="space-y-2">
              <Label htmlFor="jobName">Job Title</Label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <Input id="jobName" name="jobName" placeholder="eg. Senior Cardiological Nurse" className="pl-10 h-11" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <Label htmlFor="workingHours">Working Hours</Label>
                    <div className="relative">
                        <Clock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                        <Input id="workingHours" name="workingHours" placeholder="eg. 40 hrs / week" className="pl-10 h-11" required />
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="salaryDescription">Salary Range</Label>
                    <div className="relative">
                        <DollarSign className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                        <Input id="salaryDescription" name="salaryDescription" placeholder="eg. $80k - $120k / year" className="pl-10 h-11" required />
                    </div>
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="experienceRequired">Experience Required</Label>
                <div className="relative">
                    <GraduationCap className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <Input id="experienceRequired" name="experienceRequired" placeholder="eg. 3+ years in surgical ward" className="pl-10 h-11" required />
                </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Job Description</Label>
              <Textarea id="description" name="description" placeholder="Provide a detailed overview of the role and responsibilities..." className="min-h-[200px] py-4" required />
            </div>
          </CardContent>
          <CardFooter className="bg-slate-50 border-t border-slate-100 p-8 flex justify-end">
            <Button type="submit" className="bg-red-600 hover:bg-red-700 h-12 px-8 font-bold" disabled={loading}>
              {loading ? 'Submitting...' : (
                <span className="flex items-center">
                   <Plus className="w-5 h-5 mr-2" /> Publish Job Posting
                </span>
              )}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}

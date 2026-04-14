'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Briefcase, User, Building2, ShieldCheck, Mail, Phone, Lock, FileText, BriefcaseIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export default function Signup() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>, role: string) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, role }),
      });

      const result = await res.json();

      if (res.ok) {
        toast.success(`Account created as ${role}! Please log in.`);
        router.push('/login');
      } else {
        toast.error(result.error || 'Signup failed');
      }
    } catch (error) {
      toast.error('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md mb-8">
        <Link href="/" className="flex justify-center items-center space-x-2">
          <div className="w-10 h-10 bg-red-600 rotate-45 flex items-center justify-center">
            <Briefcase className="w-6 h-6 text-white -rotate-45" />
          </div>
          <span className="text-2xl font-bold text-slate-900 tracking-tight">
            Healthecareer
          </span>
        </Link>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">
          Create your account
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-red-600 hover:text-red-500">
            Log In
          </Link>
        </p>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-xl">
        <Tabs defaultValue="seeker" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-slate-200">
            <TabsTrigger value="seeker" className="data-[state=active]:bg-white data-[state=active]:text-red-600">
              Job Seeker
            </TabsTrigger>
            <TabsTrigger value="employer" className="data-[state=active]:bg-white data-[state=active]:text-red-600">
              Employer / Company
            </TabsTrigger>
          </TabsList>

          <TabsContent value="seeker">
            <Card className="border-none shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5 text-red-600" />
                  Job Seeker Registration
                </CardTitle>
                <CardDescription>
                  Find your next dream job in healthcare.
                </CardDescription>
              </CardHeader>
              <form onSubmit={(e) => handleSignup(e, 'JobSeeker')}>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" name="name" placeholder="John Doe" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" name="email" type="email" placeholder="john@example.com" required />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phoneNumber">Phone Number</Label>
                      <Input id="phoneNumber" name="phoneNumber" placeholder="+1 (555) 000-0000" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="profession">Profession</Label>
                      <Input id="profession" name="profession" placeholder="eg. Registered Nurse" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="experience">Experience Summary</Label>
                    <Input id="experience" name="experience" placeholder="eg. 5 years in ICU" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">About You</Label>
                    <Textarea id="description" name="description" placeholder="Brief bio about your career goals..." required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" name="password" type="password" required />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold h-12" disabled={loading}>
                    {loading ? 'Creating Account...' : 'Sign Up as Job Seeker'}
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>

          <TabsContent value="employer">
            <Card className="border-none shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-red-600" />
                  Employer / Company Registration
                </CardTitle>
                <CardDescription>
                  Post jobs and find top healthcare talent.
                </CardDescription>
              </CardHeader>
              <form onSubmit={(e) => handleSignup(e, 'Employer')}>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="companyName">Company Name</Label>
                      <Input id="companyName" name="companyName" placeholder="City Hospital" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Work Email</Label>
                      <Input id="email" name="email" type="email" placeholder="hiring@hospital.com" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="companyDescription">Company Description</Label>
                    <Textarea id="companyDescription" name="companyDescription" placeholder="Tell us about your institution..." required />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="memberName">Representative Name</Label>
                      <Input id="memberName" name="memberName" placeholder="Jane Smith" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phoneNumber">Contact Phone</Label>
                      <Input id="phoneNumber" name="phoneNumber" placeholder="+1 (555) 000-0000" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="memberDescription">Representative Role</Label>
                    <Input id="memberDescription" name="memberDescription" placeholder="eg. HR Director" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" name="password" type="password" required />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold h-12" disabled={loading}>
                    {loading ? 'Creating Account...' : 'Sign Up as Employer'}
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

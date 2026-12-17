'use client';
import { Suspense as LoginSuspense } from 'react';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Briefcase, Mail, Lock, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

function LoginForm() {
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect');

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get('email');
    const password = formData.get('password');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const result = await res.json();

      if (res.ok) {
        login(result.user);
        if (redirect) {
          router.push(redirect === 'post-job' ? '/dashboard/employer' : redirect);
        } else {
          const rolePath = result.user.role === 'JobSeeker' ? 'seeker' : result.user.role.toLowerCase();
          router.push(`/dashboard/${rolePath}`);
        }
      } else {
        toast.error(result.error || 'Login failed');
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
            LifeSciJobs
          </span>
        </Link>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">
          Welcome back
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Don't have an account?{' '}
          <Link href="/signup" className="font-medium text-red-600 hover:text-red-500">
            Sign Up
          </Link>
        </p>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Card className="border-none shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LogIn className="w-5 h-5 text-red-600" />
              Sign In
            </CardTitle>
            <CardDescription>
              Access your dashboard and manage your account.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input id="email" name="email" type="email" className="pl-10" placeholder="name@example.invalid" required />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <a href="#" className="text-xs font-medium text-red-600 hover:text-red-500">
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input id="password" name="password" type="password" className="pl-10" required />
                </div>
              </div>
              {redirect === 'post-job' && (
                <div className="bg-red-50 p-3 rounded-md border border-red-100">
                  <p className="text-xs text-red-600 font-medium">Please log in as an Employer to post a job.</p>
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold h-12" disabled={loading}>
                {loading ? 'Logging in...' : 'Sign In'}
              </Button>
            </CardFooter>
          </form>
        </Card>
        
        <div className="mt-6 text-center">
            <p className="text-xs text-slate-500">
                <a href="/site-admin/" className="underline">LifeSciJobs admin sign-in</a>
            </p>
        </div>
      </div>
    </div>
  );
}


export default function Login() {
  return <LoginSuspense fallback={null}><LoginForm /></LoginSuspense>;
}

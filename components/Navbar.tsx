'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Briefcase, Menu, X, User as UserIcon, LayoutDashboard, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const router = useRouter();

  const handlePostJob = () => {
    if (!user) {
      router.push('/login?redirect=post-job');
    } else if (user.role === 'Employer' || user.role === 'Admin') {
      router.push('/dashboard/employer');
    } else {
      router.push('/employers');
    }
  };

  const dashboardLink = user ? `/dashboard/${user.role.toLowerCase()}` : '/login';

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-red-600 rotate-45 flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-white -rotate-45" />
            </div>
            <span className="text-xl font-semibold text-gray-900 tracking-tight">
              Healthecareer
            </span>
          </Link>

          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/job-search" className="text-gray-600 hover:text-red-600 font-medium transition-colors">
              Job Search
            </Link>
            <Link href="/professionals" className="text-gray-600 hover:text-red-600 font-medium transition-colors">
              Professionals
            </Link>
            <Link href="/employers" className="text-gray-600 hover:text-red-600 font-medium transition-colors">
              Employers
            </Link>
            <Link href="/partners" className="text-gray-600 hover:text-red-600 font-medium transition-colors">
              Partners
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-red-600 font-medium transition-colors">
              About
            </Link>
          </div>

          <div className="hidden lg:flex items-center space-x-4">
            {!user ? (
              <>
                <Link href="/login" className="text-gray-600 hover:text-red-600 font-medium transition-colors">
                  Log In
                </Link>
                <Link href="/signup">
                  <Button variant="outline" className="border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white font-bold px-6">
                    Sign Up
                  </Button>
                </Link>
                <Button 
                  onClick={handlePostJob}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold px-6"
                >
                  Post a Job
                </Button>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full bg-slate-100 p-0">
                      <UserIcon className="h-6 w-6 text-slate-600" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user.email}</p>
                        <p className="text-xs leading-none text-muted-foreground capitalize">
                          {user.role} Account
                        </p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href={dashboardLink} className="cursor-pointer">
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        <span>Dashboard</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout} className="text-red-600 cursor-pointer">
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <Button 
                  onClick={handlePostJob}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold px-6"
                >
                  Post a Job
                </Button>
              </div>
            )}
          </div>

          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-900" />
            ) : (
              <Menu className="w-6 h-6 text-gray-900" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4 px-2">
              <Link href="/job-search" className="text-gray-700 hover:text-red-600 font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
                Job Search
              </Link>
              <Link href="/professionals" className="text-gray-700 hover:text-red-600 font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
                Professionals
              </Link>
              <Link href="/employers" className="text-gray-700 hover:text-red-600 font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
                Employers
              </Link>
              <Link href="/partners" className="text-gray-700 hover:text-red-600 font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
                Partners
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-red-600 font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
                About
              </Link>
              <div className="pt-4 border-t border-gray-200 space-y-3">
                {!user ? (
                  <>
                    <Link href="/login" className="block text-gray-700 hover:text-red-600 font-medium" onClick={() => setMobileMenuOpen(false)}>
                      Log In
                    </Link>
                    <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
                       <Button variant="outline" className="w-full border-2 border-slate-900 text-slate-900 font-bold mb-2">
                        Sign Up
                      </Button>
                    </Link>
                    <Button onClick={handlePostJob} className="w-full bg-red-600 text-white font-bold">
                      Post a Job
                    </Button>
                  </>
                ) : (
                  <>
                    <Link href={dashboardLink} className="block text-gray-700 font-medium" onClick={() => setMobileMenuOpen(false)}>
                      Dashboard
                    </Link>
                    <Button onClick={logout} variant="ghost" className="text-red-600 p-0 hover:bg-transparent font-medium">
                      Log Out
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

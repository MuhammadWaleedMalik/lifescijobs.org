'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  FileText, 
  Settings, 
  LogOut, 
  Home,
  CheckCircle,
  Clock,
  PlusCircle,
  User as UserIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';

interface SidebarProps {
  role: 'Admin' | 'Employer' | 'JobSeeker';
}

export default function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  const { logout, user } = useAuth();

  const menuItems = {
    Admin: [
      { name: 'Dashboard', href: '/dashboard/admin', icon: LayoutDashboard },
      { name: 'Manage Jobs', href: '/dashboard/admin/jobs', icon: Briefcase },
      { name: 'Manage Users', href: '/dashboard/admin/users', icon: Users },
    ],
    Employer: [
      { name: 'Overview', href: '/dashboard/employer', icon: LayoutDashboard },
      { name: 'Post New Job', href: '/dashboard/employer/post', icon: PlusCircle },
      { name: 'My Jobs', href: '/dashboard/employer/my-jobs', icon: Briefcase },
      { name: 'Applications', href: '/dashboard/employer/applications', icon: FileText },
      { name: 'Job History', href: '/dashboard/employer/history', icon: Clock },
      { name: 'Company Profile', href: '/dashboard/employer/profile', icon: Settings },
    ],
    JobSeeker: [
      { name: 'My Feed', href: '/dashboard/seeker', icon: LayoutDashboard },
      { name: 'Applications', href: '/dashboard/seeker/applications', icon: FileText },
      { name: 'Profile Settings', href: '/dashboard/seeker/profile', icon: Settings },
    ],
  };

  const currentMenu = menuItems[role] || [];

  return (
    <div className="flex flex-col h-full bg-slate-900 text-white w-64 fixed left-0 top-0 z-40">
      <div className="p-6 border-b border-slate-800">
        <Link href="/" className="flex items-center space-x-2">
           <div className="w-8 h-8 bg-red-600 rotate-45 flex items-center justify-center">
            <Briefcase className="w-5 h-5 text-white -rotate-45" />
          </div>
          <span className="text-xl font-bold tracking-tight">Healthecareer</span>
        </Link>
      </div>

      <div className="p-4">
        <div className="bg-slate-800 rounded-lg p-3 flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center font-bold text-white">
            {user?.email?.charAt(0).toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-semibold truncate">{user?.email}</p>
            <p className="text-xs text-slate-400 capitalize">{role}</p>
          </div>
        </div>

        <nav className="space-y-1">
          {currentMenu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group',
                pathname === item.href
                  ? 'bg-red-600 text-white shadow-lg'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              )}
            >
              <item.icon className={cn(
                'w-5 h-5',
                pathname === item.href ? 'text-white' : 'text-slate-500 group-hover:text-red-500'
              )} />
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-4 border-t border-slate-800 space-y-2">
        <Link href="/">
          <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800 gap-3">
            <Home className="w-5 h-5" />
            <span>Go Back Home</span>
          </Button>
        </Link>
        <Button 
          onClick={logout}
          variant="outline" 
          className="w-full justify-start border-slate-700 text-slate-300 hover:bg-red-600 hover:border-red-600 hover:text-white gap-3 transition-all font-bold"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </Button>
      </div>
    </div>
  );
}

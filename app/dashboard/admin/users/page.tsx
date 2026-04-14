'use client';

import { useState, useEffect } from 'react';
import { Users, Trash2, Ban, ShieldCheck, UserCheck, Search, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

export default function ManageUsers() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch('/api/users');
        const data = await res.json();
        if (res.ok) setUsers(data.users);
      } catch (error) {
        toast.error('Failed to fetch users');
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleStatusChange = async (userId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/users/${userId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        toast.success(`User status updated to ${newStatus}`);
        setUsers(users.map((u: any) => u._id === userId ? { ...u, status: newStatus } : u));
      }
    } catch (error) {
      toast.error('Failed to update user');
    }
  };

  const handleDelete = async (userId: string) => {
      if (!confirm('Permanently delete this user?')) return;
      try {
        const res = await fetch(`/api/users/${userId}`, { method: 'DELETE' });
        if (res.ok) {
          toast.success('User deleted');
          setUsers(users.filter((u: any) => u._id !== userId));
        }
      } catch (error) {
        toast.error('Failed to delete user');
      }
  };

  const filteredUsers = users.filter((u: any) => 
    u.email.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (u.name && u.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (u.companyName && u.companyName.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">User Management</h1>
          <p className="text-slate-500">Monitor and control global platform participants.</p>
        </div>
        <div className="relative w-72">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input 
                placeholder="Search by email, name, role..." 
                className="pl-10" 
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
                  <th className="px-6 py-4">Participant</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Phone</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Administrative Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                    <tr><td colSpan={5} className="py-20 text-center text-slate-400">Loading system users...</td></tr>
                ) : filteredUsers.length === 0 ? (
                    <tr><td colSpan={5} className="py-20 text-center text-slate-400">No users found.</td></tr>
                ) : filteredUsers.map((u: any) => (
                  <tr key={u._id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-5">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600">
                          {u.email.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 line-clamp-1">{u.name || u.companyName || u.email}</p>
                          <p className="text-xs text-slate-500">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <Badge variant="outline" className="font-semibold text-slate-600 bg-white">
                        {u.role}
                      </Badge>
                    </td>
                    <td className="px-6 py-5 text-sm font-medium text-slate-500">
                      {u.phoneNumber}
                    </td>
                    <td className="px-6 py-5">
                      <Badge className={
                        u.status === 'Active' ? 'bg-green-100 text-green-700 hover:bg-green-100' : 
                        u.status === 'Temporarily Banned' ? 'bg-amber-100 text-amber-700 hover:bg-amber-100' : 
                        'bg-red-100 text-red-700 hover:bg-red-100'
                      }>
                        {u.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-5 text-right">
                       <div className="flex justify-end gap-2">
                         {u.status === 'Active' ? (
                            <Button size="icon" variant="outline" className="h-8 w-8 text-amber-600 border-amber-200 hover:bg-amber-50" title="Ban User" onClick={() => handleStatusChange(u._id, 'Temporarily Banned')}>
                                <Ban className="w-4 h-4" />
                            </Button>
                         ) : (
                            <Button size="icon" variant="outline" className="h-8 w-8 text-green-600 border-green-200 hover:bg-green-50" title="Activate User" onClick={() => handleStatusChange(u._id, 'Active')}>
                                <UserCheck className="w-4 h-4" />
                            </Button>
                         )}
                         <Button size="icon" variant="outline" className="h-8 w-8 text-red-600 border-red-200 hover:bg-red-50" title="Delete User" onClick={() => handleDelete(u._id)}>
                            <Trash2 className="w-4 h-4" />
                         </Button>
                       </div>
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

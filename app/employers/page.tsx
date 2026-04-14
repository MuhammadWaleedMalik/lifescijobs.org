'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Building2, PlusCircle, LayoutDashboard, Target, Zap, ShieldCheck, Users } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';

export default function EmployersPage() {
  const { user } = useAuth();

  const isEmployer = user?.role === 'Employer' || user?.role === 'Admin';

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="relative py-24 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <Badge className="bg-red-600 mb-6 px-4 py-1.5 font-bold uppercase tracking-widest">Hiring Solutions</Badge>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight leading-none">
              The Engine of <span className="text-red-600">Healthcare</span> Recruitment.
            </h1>
            <p className="text-slate-400 text-xl font-medium mb-12 leading-relaxed">
              Post listings, manage candidates, and build your medical dream team with the platform designed specifically for the healthcare ecosystem.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              {isEmployer ? (
                <>
                  <Link href="/dashboard/employer/post">
                    <Button className="bg-red-600 hover:bg-red-700 h-16 px-10 rounded-2xl text-lg font-black shadow-2xl shadow-red-900/40">
                      <PlusCircle className="w-6 h-6 mr-2" /> Post a Job Now
                    </Button>
                  </Link>
                  <Link href="/dashboard/employer">
                    <Button variant="outline" className="border-2 border-slate-700 text-white hover:bg-slate-800 h-16 px-10 rounded-2xl text-lg font-black">
                      <LayoutDashboard className="w-6 h-6 mr-2" /> Employer Dashboard
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/signup">
                    <Button className="bg-red-600 hover:bg-red-700 h-16 px-10 rounded-2xl text-lg font-black shadow-2xl shadow-red-900/40">
                      Register as Employer
                    </Button>
                  </Link>
                  <Link href="/login">
                    <Button variant="outline" className="border-2 border-slate-700 text-white hover:bg-slate-800 h-16 px-10 rounded-2xl text-lg font-black">
                      Employer Log In
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <FeatureCard 
              icon={Target} 
              title="Targeted Talent" 
              desc="Access a specialized pool of nurses, doctors, and tech staff looking for their next challenge."
            />
            <FeatureCard 
              icon={Zap} 
              title="Instant Reach" 
              desc="Your listings are pushed to our global network of medical professionals immediately after approval."
            />
            <FeatureCard 
              icon={ShieldCheck} 
              title="Verified Profiles" 
              desc="Every job seeker is vetted to ensure you only deal with qualified and authentic candidates."
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
            <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-slate-100">
                <div className="lg:w-1/2 p-12 md:p-20 space-y-8">
                    <Badge variant="secondary" className="bg-slate-100 text-slate-900 font-black">WHY US?</Badge>
                    <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-tight">Scale Your Institutional Hiring With Ease.</h2>
                    <p className="text-slate-500 font-medium text-lg leading-relaxed">
                        Healthecareer isn't just a job board. It's a recruitment suite tailored for the unique demands of medical HR.
                    </p>
                    <ul className="space-y-4">
                        {[
                            'Direct dashboard for application tracking',
                            'Automated job closure upon successful hire',
                            'Full institutional profile management',
                            'No hidden fees for listing approved jobs'
                        ].map((item) => (
                            <li key={item} className="flex items-center gap-3 font-bold text-slate-700">
                                <div className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                                    <Check className="w-4 h-4" />
                                </div>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="lg:w-1/2 bg-slate-900 p-20 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 flex items-center justify-center">
                        <Users className="w-full h-full text-white" />
                    </div>
                    <div className="relative z-10 text-center space-y-6">
                        <p className="text-red-600 font-black text-6xl">95%</p>
                        <p className="text-white font-bold text-xl px-10">Of employers find a qualified candidate within 14 days of listing.</p>
                        <Link href="/signup">
                            <Button className="bg-white text-slate-900 hover:bg-red-600 hover:text-white h-14 px-8 rounded-xl font-bold transition-all">
                                Join the Network
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function FeatureCard({ icon: Icon, title, desc }: any) {
    return (
        <Card className="border-none shadow-none text-center space-y-4 pt-10">
            <div className="w-20 h-20 bg-red-50 text-red-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group hover:bg-red-600 hover:text-white transition-all shadow-xl shadow-red-50">
                <Icon className="w-10 h-10 transition-transform group-hover:rotate-12" />
            </div>
            <h3 className="text-2xl font-black text-slate-900">{title}</h3>
            <p className="text-slate-500 font-medium leading-relaxed">{desc}</p>
        </Card>
    );
}

function Check({ className }: any) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 6 9 17l-5-5"/></svg>
    )
}

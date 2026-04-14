'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Badge } from '@/components/ui/badge';
import { Heart, Shield, Globe, Award, TrendingUp, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-red-600/5 -skew-x-12 translate-x-1/4"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <Badge className="bg-slate-900 mb-6">Our Mission</Badge>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tight">
              Healing the <span className="text-red-600">Hiring</span> Gap.
            </h1>
            <p className="text-slate-600 text-xl font-medium leading-relaxed mb-10">
              Healthecareer was founded on a simple principle: medical recruitment should be as specialized as the care medical professionals provide every day. We bridge the gap between world-class institutions and top-tier talent.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            <ValueCard 
              icon={Heart} 
              title="Patient-First Talent" 
              desc="We prioritize candidates who demonstrate a commitment to clinical excellence and patient empathy."
            />
            <ValueCard 
              icon={Shield} 
              title="Verified Authority" 
              desc="Every institution on our platform is verified to ensure legitimate and professional opportunities."
            />
            <ValueCard 
              icon={Globe} 
              title="National Reach" 
              desc="From urban medical centers to rural clinics, we connect talent to where it's needed most."
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2 space-y-8">
                <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">Driven by Data, <br/>Defined by Care.</h2>
                <div className="space-y-6">
                    <ProgressItem label="Verification Accuracy" value="99.9%" />
                    <ProgressItem label="Placement Success Rate" value="84%" />
                    <ProgressItem label="User Loyalty Score" value="9.8/10" />
                </div>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                    <StatBox number="50k+" label="Job Seekers" />
                    <StatBox number="1.2k+" label="Hospitals" />
                </div>
                <div className="space-y-4">
                    <StatBox number="250k" label="Applications" />
                    <StatBox number="15k" label="Success Stories" />
                </div>
            </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
            <Badge variant="outline" className="mb-6 font-bold border-red-600 text-red-600">The Team</Badge>
            <h2 className="text-4xl font-black text-slate-900 mb-8">Guided by Experts.</h2>
            <p className="text-slate-500 text-lg font-medium leading-relaxed mb-12">
                Our leadership team combines decades of medical administrative experience with cutting-edge recruitment technology experts to create a seamless platform for the 21st century healthcare market.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[1,2,3,4].map(i => (
                    <div key={i} className="space-y-3">
                        <div className="w-24 h-24 bg-slate-100 rounded-3xl mx-auto border-2 border-white shadow-lg overflow-hidden grayscale hover:grayscale-0 transition-all">
                            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i * 123}`} alt="Team Member" />
                        </div>
                        <div>
                            <p className="font-bold text-slate-900">Dr. Smith {i}</p>
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Board Advisor</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function ValueCard({ icon: Icon, title, desc }: any) {
    return (
        <div className="space-y-6 p-8 rounded-[2.5rem] bg-white border border-slate-50 hover:border-red-100 hover:shadow-2xl transition-all duration-300">
            <div className="w-14 h-14 bg-red-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-red-100">
                <Icon className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-black text-slate-900">{title}</h3>
            <p className="text-slate-500 font-medium leading-relaxed">{desc}</p>
        </div>
    );
}

function ProgressItem({ label, value }: any) {
    return (
        <div className="space-y-2">
            <div className="flex justify-between text-sm font-bold uppercase tracking-widest">
                <span>{label}</span>
                <span className="text-red-500">{value}</span>
            </div>
            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-red-600 rounded-full" style={{ width: value }}></div>
            </div>
        </div>
    )
}

function StatBox({ number, label }: any) {
    return (
        <div className="bg-slate-800 p-8 rounded-[2rem] text-center border border-slate-700 hover:border-red-600 transition-colors">
            <p className="text-3xl font-black text-white mb-1 tracking-tighter">{number}</p>
            <p className="text-xs font-black text-slate-500 uppercase tracking-widest">{label}</p>
        </div>
    )
}

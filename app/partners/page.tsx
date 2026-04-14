'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Badge } from '@/components/ui/badge';
import { Handshake, Star, Building, Zap, Shield, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PartnersPage() {
  return (
    <main className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <section className="py-24 px-4 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-red-600/5 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <Badge className="bg-red-600 mb-6">Partnership Program</Badge>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tighter leading-none">
            Better Together, <br/>Stronger <span className="text-red-600">Healthier</span>.
          </h1>
          <p className="text-slate-500 text-xl font-medium max-w-2xl mx-auto leading-relaxed mb-12">
            Join the ecosystem of elite medical schools, associations, and government bodies powering the future of healthcare recruitment.
          </p>
          <Button className="bg-slate-900 hover:bg-red-600 text-white h-16 px-12 rounded-2xl text-lg font-black shadow-xl transition-all">
            Become a Partner
          </Button>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
            <div className="space-y-8">
                <Badge variant="outline" className="border-slate-300 text-slate-500 font-bold uppercase tracking-widest">For Institutions</Badge>
                <h2 className="text-4xl font-black text-slate-900 tracking-tight">Scale Your Professional <br/>Reach Globally.</h2>
                <div className="space-y-6">
                    <PartnerBenefit icon={Zap} title="Direct API Access" desc="Seamlessly sync your internal job boards with Healthecareer database." />
                    <PartnerBenefit icon={Shield} title="Co-Branded Portals" desc="Create custom recruitment micro-sites for your university or association." />
                    <PartnerBenefit icon={Star} title="Priority Listing" desc="Partner institution jobs appear at the top of relevant search results." />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                {[1,2,3,4].map(i => (
                    <div key={i} className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-slate-100 flex items-center justify-center hover:shadow-xl transition-all">
                        <div className="w-full aspect-video bg-slate-50 rounded-xl flex items-center justify-center grayscale group-hover:grayscale-0 transition-opacity">
                            <Building className="w-12 h-12 text-slate-200" />
                        </div>
                    </div>
                ))}
            </div>
        </div>

        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12 opacity-5">
                <Handshake className="w-64 h-64 text-white" />
            </div>
            <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-black text-white mb-8">Ready to grow your network?</h2>
                <p className="text-slate-400 text-lg font-medium mb-12">
                    Our partnership team is ready to discuss how we can integrate your professional community with our healthcare career platform.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button variant="outline" className="h-14 px-10 rounded-xl border-slate-700 text-white hover:bg-slate-800 font-bold">
                        Download Partner Kit
                    </Button>
                    <Button className="h-14 px-10 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold">
                        Contact Partnerships
                    </Button>
                </div>
            </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function PartnerBenefit({ icon: Icon, title, desc }: any) {
    return (
        <div className="flex items-start gap-4 p-6 bg-white rounded-3xl border border-slate-100 hover:border-red-100 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center flex-shrink-0">
                <Icon className="w-6 h-6" />
            </div>
            <div>
                <h4 className="text-lg font-black text-slate-900">{title}</h4>
                <p className="text-slate-500 font-medium text-sm leading-relaxed">{desc}</p>
            </div>
        </div>
    )
}

'use client';

import Link from 'next/link';
import { Briefcase } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-red-600 rotate-45 flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-white -rotate-45" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Healthecareer
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              The premier healthcare job board connecting top medical professionals with leading healthcare institutions and companies.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6 text-lg">Quick Links</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/job-search" className="text-sm hover:text-red-500 transition-colors">
                  Job Search
                </Link>
              </li>
              <li>
                <Link href="/professionals" className="text-sm hover:text-red-500 transition-colors">
                  Professionals
                </Link>
              </li>
              <li>
                <Link href="/employers" className="text-sm hover:text-red-500 transition-colors">
                  Employers
                </Link>
              </li>
              <li>
                <Link href="/partners" className="text-sm hover:text-red-500 transition-colors">
                  Partners
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6 text-lg">Healthecareer</h3>
            <ul className="space-y-4 text-sm">
              <li>
                <Link href="/about" className="hover:text-red-500 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-red-500 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-red-500 transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6 text-lg">Legal</h3>
            <ul className="space-y-4 text-sm">
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Healthecareer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

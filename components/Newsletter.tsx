'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [frequency, setFrequency] = useState('daily');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ email, frequency });
  };

  return (
    <section className="bg-slate-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Never Miss a New Opportunity
        </h2>
        <p className="text-slate-300 text-lg mb-8">
          Subscribe and get the latest jobs directly to your inbox
        </p>

        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
            <div className="flex-1 w-full">
              <Label htmlFor="frequency" className="text-white text-sm mb-2 block text-left">
                Get a
              </Label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setFrequency('daily')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    frequency === 'daily'
                      ? 'bg-white text-slate-900'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  Daily
                </button>
                <button
                  type="button"
                  onClick={() => setFrequency('weekly')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    frequency === 'weekly'
                      ? 'bg-white text-slate-900'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  Weekly
                </button>
              </div>
            </div>

            <div className="flex-1 w-full">
              <Label htmlFor="email" className="text-white text-sm mb-2 block text-left">
                email of all new jobs
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your-email@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white border-slate-300 text-slate-900 h-11"
                required
              />
            </div>

            <Button
              type="submit"
              className="bg-teal-500 hover:bg-teal-600 text-white font-semibold h-11 px-8 w-full sm:w-auto"
            >
              Subscribe
            </Button>
          </div>

          <p className="text-xs text-slate-400 mt-4">
            You are protected by reCAPTCHA and the Google{' '}
            <a href="#" className="underline hover:text-slate-300">
              Privacy Policy
            </a>{' '}
            &{' '}
            <a href="#" className="underline hover:text-slate-300">
              Terms of Service
            </a>{' '}
            Apply.
          </p>
        </form>
      </div>
    </section>
  );
}

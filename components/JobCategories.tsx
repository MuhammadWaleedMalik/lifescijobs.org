'use client';

import { Pill, Droplet, Beaker, Stethoscope } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import jobsData from '@/data/jobs.json';

const iconMap: { [key: string]: React.ReactNode } = {
  Pill: <Pill className="w-12 h-12 text-slate-600 mb-4" />,
  Capsules: <Droplet className="w-12 h-12 text-slate-600 mb-4" />,
  Beaker: <Beaker className="w-12 h-12 text-slate-600 mb-4" />,
  Stethoscope: <Stethoscope className="w-12 h-12 text-slate-600 mb-4" />,
};

export default function JobCategories() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">
          Browse Jobs by Category
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {jobsData.categories.map((category) => (
            <Card
              key={category.id}
              className="hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            >
              <CardContent className="p-6 text-center">
                <div className="flex justify-center">
                  {iconMap[category.icon]}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {category.name}
                </h3>
                <p className="text-sm text-slate-500">
                  {category.jobCount} {category.jobCount === 1 ? 'job' : 'jobs'}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

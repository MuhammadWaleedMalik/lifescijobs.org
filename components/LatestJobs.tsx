'use client';

import { Button } from '@/components/ui/button';
import JobCard from './JobCard';
import jobsData from '@/data/jobs.json';

export default function LatestJobs() {
  const displayedJobs = jobsData.jobs.slice(0, 12);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-8">Latest Jobs</h2>

        <div className="space-y-4 mb-8">
          {displayedJobs.map((job) => (
            <JobCard
              key={job.id}
              title={job.title}
              company={job.company}
              location={job.location}
              category={job.category}
              postedDaysAgo={job.postedDaysAgo}
              logo={job.logo}
              logoColor={job.logoColor as 'red' | 'slate'}
              employmentType={job.employmentType}
            />
          ))}
        </div>

        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            className="border-slate-300 text-slate-700 hover:bg-slate-50"
          >
            Browse All Jobs
          </Button>
        </div>
      </div>
    </section>
  );
}

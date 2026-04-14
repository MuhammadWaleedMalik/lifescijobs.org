'use client';

import { Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface JobCardProps {
  title: string;
  company: string;
  location: string;
  category: string;
  postedDaysAgo: number;
  logo: string;
  logoColor: 'red' | 'slate';
  employmentType?: string;
}

export default function JobCard({
  title,
  company,
  location,
  category,
  postedDaysAgo,
  logo,
  logoColor,
  employmentType,
}: JobCardProps) {
  const logoColorClasses = {
    red: 'bg-red-100 text-red-600 font-bold',
    slate: 'bg-slate-200 text-slate-700 font-bold',
  };

  return (
    <Card className="hover:shadow-md transition-shadow duration-300 cursor-pointer">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div
            className={`w-12 h-12 rounded flex items-center justify-center flex-shrink-0 text-lg ${logoColorClasses[logoColor]}`}
          >
            {logo}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-slate-900 mb-1 truncate">
              {title}
            </h3>

            <div className="text-sm text-slate-600 mb-3">
              <p className="font-medium">{company}</p>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span>{location}</span>
                {employmentType && (
                  <>
                    <span className="text-slate-400">•</span>
                    <span>{employmentType}</span>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between flex-wrap gap-2">
              <Badge variant="outline" className="text-xs">
                {category}
              </Badge>
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {postedDaysAgo}d ago
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

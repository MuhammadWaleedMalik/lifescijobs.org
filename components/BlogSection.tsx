'use client';

import { Calendar } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const blogPosts = [
  {
    id: 1,
    title: 'Pharmacy Technician Career Guide (Checklist)',
    excerpt: 'Curious about how much pharmacy techs make? Where to get the education & how to ace the job search? Learn everything you need to know here to boost your success in th...',
    image: 'https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?auto=compress&cs=tinysrgb&w=400',
    date: 'April 8, 2025',
  },
  {
    id: 2,
    title: 'Top Pharmaceutical Careers',
    excerpt: 'Searching for a new career move in the pharmaceutical field? Look no further. Discover everything healthcare. Discover cutting-edge jobs, salaries, and career paths in the...',
    image: 'https://images.pexels.com/photos/3825527/pexels-photo-3825527.jpeg?auto=compress&cs=tinysrgb&w=400',
    date: 'March 18, 2025',
  },
  {
    id: 3,
    title: "How to Find a Job in Today's Turbulent Economic Times",
    excerpt: 'Discover proven strategies to find a job in today\'s challenging economy. Learn how to navigate AI trends, and unemployment with expert insights...',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400',
    date: 'March 10, 2025',
  },
];

export default function BlogSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-12">Blog Posts</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="aspect-video w-full overflow-hidden bg-slate-100">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-slate-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <Link href={`/blog/${post.id}`} className="text-sm text-teal-600 hover:text-teal-700 font-medium">
                    Read more →
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/blog">
            <Button
              variant="outline"
              size="lg"
              className="border-slate-300 text-slate-700 hover:bg-slate-50"
            >
              View All Posts →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

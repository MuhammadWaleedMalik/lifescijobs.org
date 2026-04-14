import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import JobCategories from '@/components/JobCategories';
import LatestJobs from '@/components/LatestJobs';
import BlogSection from '@/components/BlogSection';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <JobCategories />
      <LatestJobs />
      <BlogSection />
      <Newsletter />
      <Footer />
    </main>
  );
}

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BlogSection from '@/components/BlogSection';

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Blog</h1>
        <p className="text-lg text-slate-600 mb-12">
          Stay updated with the latest career advice, industry insights, and job search tips.
        </p>
        <BlogSection />
      </div>
      <Footer />
    </main>
  );
}

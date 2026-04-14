import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function JobsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">All Jobs</h1>
        <p className="text-lg text-slate-600">
          Browse through all available pharma job opportunities. Content coming soon.
        </p>
      </div>
      <Footer />
    </main>
  );
}

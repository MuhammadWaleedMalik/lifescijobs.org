import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ProfilesPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Profiles</h1>
        <p className="text-lg text-slate-600">
          View candidate profiles and connect with talent. Content coming soon.
        </p>
      </div>
      <Footer />
    </main>
  );
}

import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { AuthProvider } from '@/context/AuthContext';
import { Toaster } from 'sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  icons: {"icon":"/lifescijobs.png"},

  title: "lifescijobs",
  description: 'Find the best healthcare jobs. Connecting top talent with leading medical companies.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div data-domain-logo="true" style={{padding:"8px clamp(12px, 4vw, 56px)",borderBottom:"1px solid #d9dde3",background:"#fbfcfd",color:"#161d25"}}><a href="/" aria-label="lifescijobs.org home" style={{display:"inline-flex",alignItems:"center",gap:8,color:"inherit",fontWeight:700,textDecoration:"none"}}><img src="/lifescijobs.png" alt="" width="32" height="32" style={{objectFit:"contain"}} />lifescijobs.org</a></div>
        
        <AuthProvider>
          {children}
          <Toaster position="top-center" richColors />
        </AuthProvider>
      <aside data-deployment-contacts="" aria-label="Demo phone and admin sign-in" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem 1.5rem", padding: "0.75rem 1rem", borderTop: "1px solid #d8e0e7", background: "#f5f7f9", color: "#1e293b", fontSize: "0.875rem", lineHeight: 1.6 }}>
        <span><strong>Mock phone</strong> 12345678</span>
        <span><strong>Admin sign-in email</strong> admin@lifescijobs.org</span>
      </aside>
      </body>
    </html>
  );
}

'use client';

import Sidebar from '@/components/Sidebar';
import TopNavbar from '@/components/TopNavbar';
import Footer from '@/components/Footer';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <TopNavbar />
        <main className="flex-1 p-6 mt-16 pb-12 mb-8">{children}</main>
        <Footer />
      </div>
    </div>
  );
}


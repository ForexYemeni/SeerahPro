'use client';

import { useAppStore } from '@/store/app-store';
import { LandingPage } from '@/components/landing/landing-page';
import { AuthPage } from '@/components/auth/auth-page';
import { DashboardPage } from '@/components/dashboard/dashboard-page';
import { BuilderPage } from '@/components/builder/builder-page';

export default function Home() {
  const currentPage = useAppStore((s) => s.currentPage);

  return (
    <main className="min-h-screen">
      {currentPage === 'landing' && <LandingPage />}
      {currentPage === 'auth' && <AuthPage />}
      {currentPage === 'dashboard' && <DashboardPage />}
      {currentPage === 'builder' && <BuilderPage />}
    </main>
  );
}

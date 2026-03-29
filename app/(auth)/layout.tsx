// file: app/(auth)/layout.tsx
import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';
import AuthLayoutClient from './AuthLayoutClient';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-dark-950">
      {/* Minimal top bar */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 glass safe-top">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-dark-400 hover:text-dark-200 transition-colors group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-primary-500/20">
            JK
          </div>
          <span className="text-sm font-bold text-gradient hidden sm:block">JK Career Hub</span>
        </Link>
        <Link
          href="/"
          className="flex items-center gap-1.5 text-sm text-dark-400 hover:text-dark-200 transition-colors"
        >
          <Home className="h-4 w-4" />
          <span className="hidden sm:block">Home</span>
        </Link>
      </div>

      {/* Auth signout bar if logged in */}
      <AuthLayoutClient />

      {/* Page content — padded for fixed top bar */}
      <div className="pt-14">
        {children}
      </div>
    </div>
  );
}

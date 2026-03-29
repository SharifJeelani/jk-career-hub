// file: app/not-found.tsx
import Link from 'next/link';
import { Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <div className="text-center max-w-md px-4">
        <p className="text-6xl font-bold text-primary-400 mb-4">404</p>
        <h1 className="text-2xl font-bold mb-2">Page Not Found</h1>
        <p className="text-dark-400 mb-6">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <div className="flex gap-3 justify-center">
          <Link href="/" className="btn-primary"><Home className="h-4 w-4" /> Go Home</Link>
          <Link href="/search" className="btn-secondary"><Search className="h-4 w-4" /> Search</Link>
        </div>
      </div>
    </div>
  );
}

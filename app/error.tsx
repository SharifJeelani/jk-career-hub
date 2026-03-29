// file: app/error.tsx
'use client';
import { useEffect } from 'react';
import { AlertCircle, RefreshCw, Home } from 'lucide-react';
import Link from 'next/link';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error('App error:', error);
  }, [error]);

  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <div className="text-center max-w-md px-4">
        <AlertCircle className="h-16 w-16 text-red-400 mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-2">Something went wrong</h1>
        <p className="text-dark-400 mb-6">An unexpected error occurred. Please try again or go back to the homepage.</p>
        <div className="flex gap-3 justify-center">
          <button onClick={reset} className="btn-primary"><RefreshCw className="h-4 w-4" /> Try Again</button>
          <Link href="/" className="btn-secondary"><Home className="h-4 w-4" /> Go Home</Link>
        </div>
      </div>
    </div>
  );
}

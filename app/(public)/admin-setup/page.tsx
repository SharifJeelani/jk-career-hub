// file: app/(public)/admin-setup/page.tsx
'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/hooks/useAuth';
import { Shield, Loader2, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function AdminSetupPage() {
  const { user, authUser, isLoading } = useAuth();
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSetup = async () => {
    setStatus('loading');
    try {
      const res = await fetch('/api/admin/setup', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setMessage(data.message);
      } else {
        setStatus('error');
        setMessage(data.error);
      }
    } catch (err: any) {
      setStatus('error');
      setMessage(err.message || 'Something went wrong');
    }
  };

  if (isLoading) {
    return (
      <div className="container-main py-20 text-center">
        <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary-400" />
        <p className="text-dark-400 mt-4">Loading...</p>
      </div>
    );
  }

  return (
    <div className="container-main py-12">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-8">
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary-500/20 to-secondary-500/20 flex items-center justify-center mx-auto mb-4 ring-1 ring-primary-500/20">
            <Shield className="h-8 w-8 text-primary-400" />
          </div>
          <h1 className="text-2xl font-bold">Super Admin Setup</h1>
          <p className="text-dark-400 mt-2">First-time setup — promote your account to Super Admin</p>
        </div>

        <div className="card-static p-6 space-y-6">
          {!authUser ? (
            <div className="text-center space-y-4">
              <AlertCircle className="h-10 w-10 text-amber-400 mx-auto" />
              <p className="text-dark-300">You need to sign in first before setting up admin access.</p>
              <Link href="/login?redirect=/admin-setup" className="btn-primary">
                Sign In First <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : status === 'success' ? (
            <div className="text-center space-y-4">
              <CheckCircle className="h-12 w-12 text-emerald-400 mx-auto" />
              <h2 className="text-xl font-bold text-emerald-300">Admin Access Granted!</h2>
              <p className="text-dark-400">{message}</p>
              <Link href="/admin" className="btn-primary">
                Go to Admin Panel <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : status === 'error' ? (
            <div className="text-center space-y-4">
              <AlertCircle className="h-12 w-12 text-red-400 mx-auto" />
              <h2 className="text-xl font-bold text-red-300">Setup Failed</h2>
              <p className="text-dark-400">{message}</p>
              <button onClick={() => setStatus('idle')} className="btn-secondary">Try Again</button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl bg-dark-800/60 p-4 space-y-2">
                <p className="text-sm text-dark-400">Signed in as:</p>
                <div className="flex items-center gap-3">
                  {user?.avatar_url ? (
                    <img src={user.avatar_url} alt="" className="h-10 w-10 rounded-full" />
                  ) : (
                    <div className="h-10 w-10 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-400 font-bold">
                      {user?.name?.[0] || 'U'}
                    </div>
                  )}
                  <div>
                    <p className="font-medium">{user?.name || authUser.email}</p>
                    <p className="text-xs text-dark-500">{authUser.email}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-amber-500/10 border border-amber-500/20 p-4">
                <p className="text-sm text-amber-300 font-medium">⚠ Important</p>
                <p className="text-xs text-amber-300/80 mt-1">
                  This will make your account the Super Admin. This only works if no admin exists yet. This action cannot be reversed from this page.
                </p>
              </div>

              <button
                onClick={handleSetup}
                disabled={status === 'loading'}
                className="btn-primary w-full justify-center py-3.5"
              >
                {status === 'loading' ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <>
                    <Shield className="h-5 w-5" />
                    Make Me Super Admin
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

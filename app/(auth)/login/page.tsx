'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Phone, ArrowRight, ArrowLeft, Loader2, Shield, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';
  const supabase = createClient();

  const [mode, setMode] = useState<'choice' | 'phone' | 'otp'>('choice');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/api/auth/callback?next=${redirect}`,
      },
    });
  };

  const handleSendOTP = async () => {
    setLoading(true);
    setError('');
    const formattedPhone = phone.startsWith('+91') ? phone : `+91${phone.replace(/\D/g, '')}`;
    const { error: err } = await supabase.auth.signInWithOtp({ phone: formattedPhone });
    if (err) {
      setError(err.message);
      setLoading(false);
    } else {
      setMode('otp');
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    setLoading(true);
    setError('');
    const formattedPhone = phone.startsWith('+91') ? phone : `+91${phone.replace(/\D/g, '')}`;
    const { error: err } = await supabase.auth.verifyOtp({
      phone: formattedPhone,
      token: otp,
      type: 'sms',
    });
    if (err) {
      setError(err.message);
      setLoading(false);
    } else {
      router.push(redirect);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden py-12">
      {/* Animated 3D Background */}
      <div className="absolute inset-0 bg-dark-950" />
      {/* Primary orb */}
      <div className="absolute top-[-10%] left-[15%] w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, rgba(139,92,246,0.1) 40%, transparent 70%)',
          filter: 'blur(60px)',
          animation: 'float 8s ease-in-out infinite',
        }}
      />
      <div className="absolute bottom-[-10%] right-[10%] w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)',
          filter: 'blur(50px)',
          animation: 'float 10s ease-in-out infinite reverse',
        }}
      />
      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="w-full max-w-md relative z-10">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm text-dark-400 hover:text-dark-200 mb-8 transition-colors group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Go Back
        </button>

        {/* Card container with 3D shadow */}
        <div
          className="rounded-3xl overflow-hidden"
          style={{
            background: 'linear-gradient(145deg, rgba(15,23,42,0.97) 0%, rgba(8,12,22,0.99) 100%)',
            border: '1px solid rgba(99,102,241,0.15)',
            boxShadow: '0 0 0 1px rgba(255,255,255,0.04), 0 25px 80px rgba(0,0,0,0.5), 0 0 60px rgba(99,102,241,0.08), inset 0 1px 0 rgba(255,255,255,0.06)',
          }}
        >
          {/* Top accent bar */}
          <div className="h-[2px] bg-gradient-to-r from-primary-500/80 via-secondary-400/60 to-transparent" />

          <div className="p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="h-14 w-14 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-2xl"
                  style={{
                    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
                    boxShadow: '0 8px 30px rgba(99,102,241,0.4), inset 0 1px 0 rgba(255,255,255,0.15)',
                  }}
                >
                  JK
                </div>
              </div>
              <h1 className="text-3xl font-bold" style={{
                background: 'linear-gradient(135deg, #e2e8f0 0%, #c7d2fe 60%, #a5b4fc 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>Welcome Back</h1>
              <p className="text-dark-400 mt-2 text-sm">Sign in to access jobs, admissions & more</p>
            </div>

        <div className="space-y-6">
          {error && (
            <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-3.5 text-sm text-red-300 flex items-start gap-2">
              <span className="text-red-400 mt-0.5">⚠</span> {error}
            </div>
          )}

          {mode === 'choice' && (
            <>
              <button
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 bg-white text-gray-800 hover:bg-gray-50 font-semibold py-3.5 px-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <svg className="h-5 w-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                )}
                Continue with Google
              </button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-dark-700/50" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="px-3 bg-dark-900 text-dark-500">or use phone</span>
                </div>
              </div>

              <button
                onClick={() => setMode('phone')}
                className="btn-secondary w-full justify-center gap-3 py-3.5"
              >
                <Phone className="h-5 w-5" />
                Continue with Phone OTP
              </button>
            </>
          )}

          {mode === 'phone' && (
            <div className="space-y-4">
              <div>
                <label className="label">Phone Number</label>
                <div className="flex gap-2">
                  <span className="input w-16 flex items-center justify-center text-dark-400 bg-dark-800/80 font-medium">
                    +91
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="Enter 10-digit number"
                    className="input flex-1"
                    maxLength={10}
                    autoFocus
                  />
                </div>
              </div>
              <button
                onClick={handleSendOTP}
                disabled={loading || phone.length !== 10}
                className="btn-primary w-full justify-center py-3.5"
              >
                {loading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <>Send OTP <ArrowRight className="h-4 w-4" /></>
                )}
              </button>
              <button
                onClick={() => { setMode('choice'); setError(''); }}
                className="btn-ghost w-full justify-center text-sm"
              >
                <ArrowLeft className="h-4 w-4" /> Back to login options
              </button>
            </div>
          )}

          {mode === 'otp' && (
            <div className="space-y-4">
              <div className="text-center py-2">
                <div className="h-12 w-12 rounded-2xl bg-primary-500/10 flex items-center justify-center mx-auto mb-3">
                  <Shield className="h-6 w-6 text-primary-400" />
                </div>
                <p className="text-sm text-dark-300">
                  OTP sent to <span className="text-white font-medium">+91 {phone}</span>
                </p>
              </div>
              <div>
                <label className="label">Enter OTP</label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="Enter 6-digit OTP"
                  className="input text-center text-xl tracking-[0.5em] font-mono"
                  maxLength={6}
                  autoFocus
                />
              </div>
              <button
                onClick={handleVerifyOTP}
                disabled={loading || otp.length !== 6}
                className="btn-primary w-full justify-center py-3.5"
              >
                {loading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <>Verify & Sign In <Sparkles className="h-4 w-4" /></>
                )}
              </button>
              <button
                onClick={() => { setMode('phone'); setOtp(''); setError(''); }}
                className="btn-ghost w-full justify-center text-sm"
              >
                <ArrowLeft className="h-4 w-4" /> Change number or resend
              </button>
            </div>
          )}
        </div>

        <p className="text-center text-xs text-dark-500 mt-6">
          By signing in, you agree to our{' '}
          <Link href="/terms" className="text-dark-400 hover:text-primary-400 underline underline-offset-2">Terms</Link> and{' '}
          <Link href="/privacy" className="text-dark-400 hover:text-primary-400 underline underline-offset-2">Privacy Policy</Link>
        </p>
          </div>
        </div>

        {/* Trust badges */}
        <div className="flex items-center justify-center gap-6 mt-6">
          {['🔒 Secure Login', '✅ Verified Platform', '🎯 1000+ Opportunities'].map((badge) => (
            <span key={badge} className="text-[11px] text-dark-600">{badge}</span>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.02); }
        }
      `}</style>
    </div>
  );
}

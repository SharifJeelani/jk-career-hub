// file: app/(auth)/register/page.tsx
'use client';

// Register redirects to login — same flow, user auto-created on first sign in
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/login');
  }, [router]);
  return null;
}

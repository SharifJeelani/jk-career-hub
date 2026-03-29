'use client';

import { AuthProvider } from '@/lib/hooks/useAuth';
import { ToastProvider } from '@/components/ui/Toast';
import NavigationLoader from '@/components/NavigationLoader';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <ToastProvider>
        <NavigationLoader />
        {children}
      </ToastProvider>
    </AuthProvider>
  );
}

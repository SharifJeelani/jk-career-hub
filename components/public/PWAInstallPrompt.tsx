// file: components/public/PWAInstallPrompt.tsx
'use client';
import { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';

export default function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Register service worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      // Show prompt if not dismissed before
      const dismissed = localStorage.getItem('pwa-dismissed');
      if (!dismissed) setShow(true);
    };

    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const install = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const result = await deferredPrompt.userChoice;
    if (result.outcome === 'accepted') setShow(false);
    setDeferredPrompt(null);
  };

  const dismiss = () => {
    setShow(false);
    localStorage.setItem('pwa-dismissed', 'true');
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 md:bottom-6 md:left-auto md:right-6 md:w-80 z-50 bg-dark-800 border border-dark-700 rounded-xl p-4 shadow-2xl animate-in slide-in-from-bottom duration-300">
      <button onClick={dismiss} className="absolute top-2 right-2 text-dark-400 hover:text-white"><X className="h-4 w-4" /></button>
      <div className="flex items-start gap-3">
        <div className="h-10 w-10 rounded-lg bg-primary-500/20 flex items-center justify-center shrink-0">
          <Download className="h-5 w-5 text-primary-400" />
        </div>
        <div>
          <p className="font-semibold text-sm">Install JK Career Hub</p>
          <p className="text-xs text-dark-400 mt-1">Get instant access to jobs & updates. Works offline!</p>
          <button onClick={install} className="btn-primary text-xs mt-2 py-1.5">Install App</button>
        </div>
      </div>
    </div>
  );
}

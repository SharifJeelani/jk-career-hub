// file: components/ui/Toast.tsx
'use client';
import { createContext, useContext, useState, useCallback } from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import React from 'react';

interface Toast { id: string; message: string; type: 'success' | 'error' | 'info'; }

interface ToastContextType { toast: (message: string, type?: Toast['type']) => void; }

const ToastContext = createContext<ToastContextType>({ toast: () => {} });

export function useToast() { return useContext(ToastContext); }

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((message: string, type: Toast['type'] = 'info') => {
    const id = Math.random().toString(36).slice(2);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
  }, []);

  const removeToast = (id: string) => setToasts(prev => prev.filter(t => t.id !== id));

  const icons = { success: CheckCircle, error: AlertCircle, info: Info };
  const colors = { success: 'border-green-500/30 bg-green-500/10', error: 'border-red-500/30 bg-red-500/10', info: 'border-primary-500/30 bg-primary-500/10' };
  const iconColors = { success: 'text-green-400', error: 'text-red-400', info: 'text-primary-400' };

  return React.createElement(
    ToastContext.Provider,
    { value: { toast: addToast } },
    children,
    React.createElement('div', { className: 'fixed bottom-4 right-4 z-[100] space-y-2 max-w-sm' },
      toasts.map(t => {
        const Icon = icons[t.type];
        return React.createElement('div', {
          key: t.id,
          className: `flex items-start gap-3 px-4 py-3 rounded-lg border ${colors[t.type]} shadow-lg backdrop-blur animate-in slide-in-from-right duration-200`,
        },
          React.createElement(Icon, { className: `h-5 w-5 ${iconColors[t.type]} shrink-0 mt-0.5` }),
          React.createElement('p', { className: 'text-sm flex-1' }, t.message),
          React.createElement('button', { onClick: () => removeToast(t.id), className: 'text-dark-400 hover:text-white shrink-0' },
            React.createElement(X, { className: 'h-4 w-4' })
          ),
        );
      })
    )
  );
}

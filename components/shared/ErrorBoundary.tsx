// file: components/shared/ErrorBoundary.tsx
'use client';
import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface Props { children: React.ReactNode; fallback?: React.ReactNode; }
interface State { hasError: boolean; error?: Error; }

export default class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      return React.createElement('div', { className: 'card text-center py-12' },
        React.createElement(AlertCircle, { className: 'h-12 w-12 mx-auto text-red-400 mb-3' }),
        React.createElement('h2', { className: 'font-semibold text-lg mb-2' }, 'Something went wrong'),
        React.createElement('p', { className: 'text-sm text-dark-400 mb-4' }, this.state.error?.message || 'An unexpected error occurred.'),
        React.createElement('button', {
          onClick: () => this.setState({ hasError: false }),
          className: 'btn-primary inline-flex items-center gap-2',
        }, React.createElement(RefreshCw, { className: 'h-4 w-4' }), 'Try Again'),
      );
    }
    return this.props.children;
  }
}

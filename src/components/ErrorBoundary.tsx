import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'Terjadi gangguan tak terduga.',
    };
  }

  render() {
    if (this.state.hasError) {
      let friendlyDetail = this.state.message;
      try {
        const parsed = JSON.parse(this.state.message) as { error?: string };
        if (parsed && parsed.error) {
          friendlyDetail = parsed.error;
        }
      } catch {
        // Keep raw message if not JSON
      }

      return (
        <div className="min-h-screen bg-[#EAF6FF] flex items-center justify-center p-6">
          <div className="arcade-card max-w-md w-full rounded-2xl bg-white p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-xl border-2 border-slate-900 bg-rose-100 text-rose-700 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Ups, Ada Gangguan Sebentar
            </h2>
            <p className="text-sm text-slate-700 break-words">{friendlyDetail}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="arcade-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-yellow-400 text-slate-950 text-sm font-bold"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Muat Ulang Halaman</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

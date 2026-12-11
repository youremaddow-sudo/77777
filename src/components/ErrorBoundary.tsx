import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'An unexpected error occurred.' };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught application error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      let friendly = this.state.message;
      try {
        const parsed = JSON.parse(this.state.message);
        if (parsed && parsed.error) {
          friendly = `Database sync error (${parsed.operationType || 'request'}): ${parsed.error}`;
        }
      } catch {
        // Use raw message
      }

      return (
        <div className="min-h-screen bg-background text-on-surface flex items-center justify-center p-6">
          <div className="glass-card rounded-3xl max-w-lg w-full p-8 text-center space-y-5 border border-outline-variant/40">
            <div className="w-14 h-14 rounded-2xl bg-error/15 text-error mx-auto flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl">error</span>
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-bold font-display">Something went wrong</h2>
              <p className="text-sm text-on-surface-variant break-words">{friendly}</p>
            </div>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="gold-glow-btn px-6 py-2.5 rounded-full text-sm font-bold cursor-pointer"
            >
              Reload Workspace
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

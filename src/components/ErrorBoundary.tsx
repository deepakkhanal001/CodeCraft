"use client";

import { Component, type ReactNode } from "react";

export class ErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="grid min-h-screen place-items-center bg-[var(--bg)] px-6 text-center">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[var(--primary)]">
              Something went wrong
            </p>
            <p className="mb-5 text-sm text-[var(--muted)]">
              A client error interrupted this page. Try reloading.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn btn-primary btn-md"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

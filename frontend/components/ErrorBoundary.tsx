"use client";

import React from "react";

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
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("ErrorBoundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#141313] flex items-center justify-center p-10">
          <div className="border border-[#444748] bg-[#0e0e0e] p-10 max-w-lg w-full text-center space-y-6">
            <span className="material-symbols-outlined text-[48px] text-[#ff5555] block">
              error
            </span>
            <h1 className="font-['Geist'] text-[24px] font-bold text-white uppercase tracking-tight">
              Something went wrong
            </h1>
            <p className="font-['JetBrains_Mono'] text-[12px] text-[#8e9192] uppercase tracking-widest">
              {this.state.message || "An unexpected error occurred."}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="w-full h-12 bg-white text-[#141313] font-['JetBrains_Mono'] text-[12px] font-bold uppercase tracking-widest hover:bg-transparent hover:text-white hover:border hover:border-white transition-all cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

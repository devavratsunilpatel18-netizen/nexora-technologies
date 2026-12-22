import React from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, Home, Box } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-12rem)] flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 text-center">
      <div className="glass-panel rounded-3xl p-8 sm:p-12 border-cyan-500/20 max-w-lg w-full space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-400/40 text-cyan-400 flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(0,229,255,0.2)]">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest">
            Error 404 // Coordinate Out of Bounds
          </span>
          <h1 className="text-3xl font-black text-white">System Node Not Found</h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            The requested technological route or research specification does not exist in the NEXORA index.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="btn-neon-cyan w-full sm:w-auto px-5 py-2.5 rounded-xl font-mono text-xs font-semibold uppercase flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/experience"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl font-mono text-xs text-slate-300 hover:text-white bg-slate-900 border border-slate-800 flex items-center justify-center gap-2"
          >
            <Box className="w-4 h-4 text-purple-400" />
            <span>Enter 3D Lab</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

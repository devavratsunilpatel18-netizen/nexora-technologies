import React from "react";

export default function Loading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 space-y-4">
      <div className="relative w-14 h-14 flex items-center justify-center">
        <div className="absolute inset-0 rounded-2xl border-2 border-cyan-400 border-t-transparent animate-spin" />
        <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center font-mono text-[10px] text-cyan-300 font-bold">
          NX
        </div>
      </div>
      <div className="text-center space-y-1">
        <p className="font-mono text-xs text-cyan-300 font-semibold tracking-wider uppercase">
          Synthesizing Quantum Buffer...
        </p>
        <p className="font-mono text-[10px] text-slate-500">
          NEXORA Technologies • Telemetry Ingest
        </p>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Mail, MapPin, ShieldCheck, Sparkles, Box, Terminal, ExternalLink } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#050711] border-t border-cyan-500/10 pt-16 pb-12 overflow-hidden">
      {/* Background ambient gradient glow */}
      <div className="absolute inset-0 bg-radial-bottom-glow pointer-events-none opacity-40" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Column 1: Brand & Identity */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group inline-flex">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-600/20 border border-cyan-400/30">
                <span className="font-mono font-black text-cyan-400 text-lg">NX</span>
              </div>
              <div>
                <span className="font-extrabold text-xl text-white tracking-wider">NEXORA</span>
                <span className="text-[10px] tracking-[0.25em] text-cyan-400/80 uppercase font-mono block">
                  Technologies
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              &quot;Beyond the Limits of Imagination.&quot; Dedicated to engineering next-generation
              computational architectures, autonomous multi-agent swarm meshes, and adaptive neural intelligence.
            </p>

            <div className="space-y-2 pt-2 text-xs text-slate-400 font-mono">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Headquarters: Mumbai, India (Founded 2024)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-purple-400 shrink-0" />
                <a href="mailto:hello@nexora.example" className="hover:text-cyan-300 transition-colors">
                  hello@nexora.example
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Provisional Host: nexora.vercel.app</span>
              </div>
            </div>
          </div>

          {/* Column 2: Platform Navigation */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-4 font-semibold">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Overview & Hero
                </Link>
              </li>
              <li>
                <Link href="/technologies" className="hover:text-white transition-colors">
                  Technology Pillars
                </Link>
              </li>
              <li>
                <Link href="/experience" className="hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                  <Box className="w-3.5 h-3.5 text-cyan-400" />
                  3D Interactive Lab
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  Research Projects
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us & Roadmap
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact & Inquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Demonstration Domains */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-4 font-semibold">
              Research Domains
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>Artificial Intelligence</li>
              <li>Autonomous Drone Swarms</li>
              <li>Temporal Stream Analytics</li>
              <li>Type-Safe Microkernels</li>
              <li>Non-Invasive BCI Decoders</li>
              <li>Post-Quantum Cryptography</li>
            </ul>
          </div>

          {/* Column 4: System & Governance */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-4 font-semibold">
              Governance
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link
                  href="/admin/login"
                  className="hover:text-purple-300 transition-colors flex items-center gap-1.5 text-slate-300 font-mono text-xs"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
                  Admin Console
                </Link>
              </li>
              <li>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono bg-cyan-950/60 text-cyan-400 border border-cyan-800/40">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  PostgreSQL Active
                </span>
              </li>
              <li className="text-xs text-slate-500 pt-2">
                Mission: Make advanced technology accessible.
              </li>
              <li className="text-xs text-slate-500">
                Vision: Build a more intelligent future.
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Disclaimer Box */}
        <div className="glass-panel rounded-xl p-4 text-xs text-slate-400 leading-relaxed border-cyan-500/10 mb-8">
          <p className="flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <span>
              <strong>Concept Demonstration Platform Notice:</strong> NEXORA Technologies is a fictional
              concept company founded in 2024, Mumbai, India. All research projects (SYNAPSE-X, AETHERIS, CHRONOS-CORE, etc.),
              laboratory simulations, and operational metrics presented on this platform are illustrative demonstration data
              engineered for full-stack software and interactive WebGL validation.
            </span>
          </p>
        </div>

        {/* Bottom Bar with Back to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-800/60 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} NEXORA Technologies. All rights reserved. Mumbai, India.
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] text-slate-400">
              Status: <span className="text-emerald-400">Operational</span>
            </span>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 border border-slate-800 transition-colors flex items-center gap-1 font-mono text-xs"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

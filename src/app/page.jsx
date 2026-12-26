'use client';

import Link from 'next/link';
import {
  Leaf,
  ShieldCheck,
  Map,
  Activity,
  ArrowRight,
  Recycle,
  Users,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

const features = [
  {
    icon: Map,
    title: 'Live Pollution Heatmaps',
    description:
      'Monitor bin status and waste hotspots across neighborhoods in real time with interactive geospatial mapping.',
  },
  {
    icon: Activity,
    title: 'AI Bin & Image Analysis',
    description:
      'Automatically detect bin fill levels, overflow risk, and collection priority directly from uploaded photos.',
  },
  {
    icon: ShieldCheck,
    title: 'Smart Worker Dispatch',
    description:
      'Auto-assign nearby workers to urgent complaints, track completion times, and verify resolution.',
  },
  {
    icon: Recycle,
    title: 'Recycle Marketplace',
    description:
      'Connect citizens and societies with verified recyclers for scheduled pickups and EcoPoints rewards.',
  },
];

const roles = [
  {
    title: 'Citizens',
    detail: 'Report waste hotspots with one photo, track cleanup status, and earn EcoPoints.',
  },
  {
    title: 'Field Workers',
    detail: 'Receive prioritized tasks, share arrival ETAs, and log verified bin clearances.',
  },
  {
    title: 'Society Heads',
    detail: 'Monitor area cleanliness scores, request pickups, and view local heatmaps.',
  },
  {
    title: 'Admins & Recyclers',
    detail: 'Approve accounts & KYC, oversee city-wide analytics, and manage recycling rates.',
  },
];

const Landing = () => {
  return (
    <div className="min-h-screen bg-[#0B0E14] text-white flex flex-col font-sans selection:bg-[#10B981]/30 selection:text-white">
      {/* Navbar */}
      <nav className="border-b border-white/10 bg-[#0B0E14]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-[#10B981]/15 border border-[#10B981]/30 flex items-center justify-center group-hover:bg-[#10B981]/25 transition-colors">
              <Leaf className="w-4 h-4 text-[#10B981]" />
            </div>
            <span className="font-bold text-lg tracking-tight">SmartWasteX</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8 text-sm text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#roles" className="hover:text-white transition-colors">
              Portals
            </a>
          </div>

          <div className="flex items-center space-x-3">
            <Link
              href="/login"
              className="px-3.5 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-semibold hover:bg-[#059669] transition-colors shadow-sm shadow-[#10B981]/20"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative overflow-hidden pt-20 pb-24 md:pt-28 md:pb-32 px-6">
          {/* Subtle ambient glow */}
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[640px] h-[320px] bg-[#10B981]/10 blur-[120px] rounded-full" />

          <div className="relative max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-[#10B981] mb-8">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI-Powered Urban Waste Intelligence</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.08]">
              Smart Waste.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10B981] to-emerald-300">
                Cleaner Cities.
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Real-time waste monitoring, AI bin analysis, automated worker dispatch, and a recycling marketplace—unified in one clean platform.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href="/register"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3 bg-[#10B981] text-white rounded-lg text-sm font-semibold hover:bg-[#059669] transition-colors shadow-lg shadow-[#10B981]/20"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link
                href="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3 bg-white/5 border border-white/10 text-white rounded-lg text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                Sign in to Dashboard
              </Link>
            </div>

            {/* Clean highlights strip */}
            <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto text-xs text-gray-400">
              <div className="flex items-center justify-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981] flex-shrink-0" />
                <span>Automated AI Image Triage</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981] flex-shrink-0" />
                <span>Face ID &amp; Role-Based Access</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981] flex-shrink-0" />
                <span>Live Area Cleanliness Scores</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 px-6 border-t border-white/10 bg-[#0F131C]/60">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#10B981] mb-2">
                Core Capabilities
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Everything needed for modern waste operations
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((item) => (
                <div
                  key={item.title}
                  className="p-6 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#10B981]/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#10B981]/10 border border-[#10B981]/20 flex items-center justify-center mb-4">
                    <item.icon className="w-5 h-5 text-[#10B981]" />
                  </div>
                  <h3 className="text-base font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Roles / Portals Section */}
        <section id="roles" className="py-20 px-6 border-t border-white/10">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#10B981] mb-2">
                  Built For Everyone
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2.5">
                  <Users className="w-6 h-6 text-[#10B981]" />
                  <span>Role-Tailored Portals</span>
                </h2>
              </div>
              <Link
                href="/register"
                className="text-sm font-medium text-[#10B981] hover:text-emerald-300 inline-flex items-center transition-colors"
              >
                Create your account <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {roles.map((role) => (
                <div
                  key={role.title}
                  className="p-5 rounded-xl bg-white/[0.02] border border-white/10 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-2">{role.title}</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">{role.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 bg-[#0B0E14]">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Leaf className="w-4 h-4 text-[#10B981]" />
            <span className="font-semibold text-sm">SmartWasteX</span>
            <span className="text-xs text-gray-500">· Built by Antigravity</span>
          </div>
          <div className="flex items-center space-x-6 text-xs text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#roles" className="hover:text-white transition-colors">
              Portals
            </a>
            <Link href="/login" className="hover:text-white transition-colors">
              Log in
            </Link>
            <Link href="/register" className="hover:text-white transition-colors">
              Register
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;

'use client';

import Link from 'next/link';
import {
  Leaf,
  ShieldCheck,
  Map,
  Activity,
  ArrowRight,
  Recycle,
  Check,
} from 'lucide-react';

const features = [
  {
    icon: Map,
    title: 'Live Pollution Heatmaps',
    description:
      'Track bin status and waste hotspots across neighborhoods in real time on an interactive city map.',
  },
  {
    icon: Activity,
    title: 'Automated Bin Analysis',
    description:
      'Detect fill levels, overflow risk, and collection priority directly from uploaded bin and street photos.',
  },
  {
    icon: ShieldCheck,
    title: 'Worker Dispatch & Tracking',
    description:
      'Assign nearby field workers to open complaints, share arrival ETAs, and verify completed cleanups.',
  },
  {
    icon: Recycle,
    title: 'Recycle Marketplace',
    description:
      'Connect households and societies with verified recyclers for scheduled pickups and EcoPoints rewards.',
  },
];

const roles = [
  {
    title: 'Citizens',
    detail: 'Report waste issues with a photo, follow cleanup progress, and earn EcoPoints.',
  },
  {
    title: 'Field Workers',
    detail: 'View assigned tasks, update arrival times, and log completed bin clearances.',
  },
  {
    title: 'Society Heads',
    detail: 'Monitor area cleanliness scores, request pickups, and check local heatmaps.',
  },
  {
    title: 'Admins & Recyclers',
    detail: 'Review account & KYC requests, track city analytics, and manage recycling rates.',
  },
];

const Landing = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col font-sans">
      {/* Navbar */}
      <header className="border-b border-gray-200 bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-[#10B981] flex items-center justify-center">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight text-gray-900">SmartWasteX</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600">
            <a href="#features" className="hover:text-gray-900 transition-colors">
              Features
            </a>
            <a href="#roles" className="hover:text-gray-900 transition-colors">
              Portals
            </a>
          </nav>

          <div className="flex items-center space-x-3">
            <Link
              href="/login"
              className="px-3.5 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-semibold hover:bg-[#059669] transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-white pt-20 pb-20 md:pt-28 md:pb-24 px-6 border-b border-gray-100">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#10B981] mb-4">
              Smart City Waste Management
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-gray-900 mb-6 leading-[1.12]">
              Smart waste management for cleaner cities.
            </h1>

            <p className="text-base sm:text-lg text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Monitor bin levels, analyze waste reports, dispatch collection workers, and manage recycling pickups from one simple dashboard.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href="/register"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-[#10B981] text-white rounded-lg text-sm font-semibold hover:bg-[#059669] transition-colors shadow-sm"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link
                href="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors"
              >
                Sign in to Dashboard
              </Link>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto text-xs font-medium text-gray-600">
              <div className="flex items-center justify-center space-x-2">
                <Check className="w-4 h-4 text-[#10B981] flex-shrink-0" />
                <span>Photo-based bin analysis</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Check className="w-4 h-4 text-[#10B981] flex-shrink-0" />
                <span>Face ID &amp; role-based access</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Check className="w-4 h-4 text-[#10B981] flex-shrink-0" />
                <span>Area cleanliness rankings</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 px-6 bg-[#F9FAFB] border-b border-gray-200">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 mb-3">
                Built for daily waste operations
              </h2>
              <p className="text-sm sm:text-base text-gray-600">
                Everything citizens, workers, society heads, and city admins need in one place.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((item) => (
                <div
                  key={item.title}
                  className="p-6 rounded-xl bg-white border border-gray-200 hover:border-gray-300 transition-colors shadow-sm"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-4">
                    <item.icon className="w-5 h-5 text-[#10B981]" />
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Portals Section */}
        <section id="roles" className="py-20 px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 mb-2">
                  Dedicated portals for every role
                </h2>
                <p className="text-sm sm:text-base text-gray-600">
                  Each user gets a focused workspace tailored to their responsibilities.
                </p>
              </div>
              <Link
                href="/register"
                className="text-sm font-semibold text-[#10B981] hover:text-[#059669] inline-flex items-center transition-colors"
              >
                Create an account <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {roles.map((role) => (
                <div
                  key={role.title}
                  className="p-5 rounded-xl bg-[#F9FAFB] border border-gray-200"
                >
                  <h3 className="text-sm font-semibold text-gray-900 mb-2">{role.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{role.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-10 bg-[#F9FAFB]">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Leaf className="w-4 h-4 text-[#10B981]" />
            <span className="font-semibold text-sm text-gray-900">SmartWasteX</span>
            <span className="text-xs text-gray-500">· Built by Anurag Rajak</span>
          </div>
          <div className="flex items-center space-x-6 text-xs font-medium text-gray-600">
            <a href="#features" className="hover:text-gray-900 transition-colors">
              Features
            </a>
            <a href="#roles" className="hover:text-gray-900 transition-colors">
              Portals
            </a>
            <Link href="/login" className="hover:text-gray-900 transition-colors">
              Log in
            </Link>
            <Link href="/register" className="hover:text-gray-900 transition-colors">
              Register
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;

'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Leaf,
  Map,
  ArrowRight,
  Check,
  Camera,
  Award,
  Truck,
  ScanFace,
  UserCheck,
  Activity,
  Recycle,
  Menu,
  X,
} from 'lucide-react';

const heroHighlights = [
  {
    icon: Activity,
    label: 'AI Bin Analysis',
    sub: 'Instant fill & overflow detection',
  },
  {
    icon: Map,
    label: 'Live Heatmaps',
    sub: 'Real-time area waste density',
  },
  {
    icon: Truck,
    label: 'Auto Dispatch',
    sub: 'Smart worker task assignment',
  },
  {
    icon: Recycle,
    label: 'EcoPoints & Recycle',
    sub: 'Doorstep recyclable pickups',
  },
];

const showcaseItems = [
  {
    tag: 'AI Image Analysis',
    title: 'Upload a photo, get instant waste triage',
    description:
      'Citizens and workers can snap or upload a bin photo. SmartWasteX analyzes fill level, overflow risk, pollution score, and automatically assigns priority.',
    image: '/images/ai-triage.svg',
    alt: 'SmartWasteX AI bin analysis and auto dispatch preview',
    points: [
      'Detects Empty, Medium, Full, and Overflow states',
      'Auto-creates and assigns tasks to nearby area workers',
      'Flags High and Emergency complaints for admins',
    ],
  },
  {
    tag: 'Recycle Marketplace',
    title: 'Schedule recyclable pickups & earn EcoPoints',
    description:
      'Households and societies can compare verified recycler rates for Plastic, Iron, Copper, Paper, and E-waste, schedule pickups, and earn EcoPoints.',
    image: '/images/recycle-market.svg',
    alt: 'SmartWasteX Recycle Marketplace pricing and pickup schedule preview',
    points: [
      'Live per-kg pricing managed by verified recyclers',
      'Pickup scheduling with status tracking & notifications',
      'EcoPoints leaderboard for top contributing citizens',
    ],
  },
];

const allFeatures = [
  {
    icon: Camera,
    title: 'Public Complaint Reporting',
    description:
      'Report garbage hotspots with GPS coordinates, area name, and photo evidence in seconds.',
  },
  {
    icon: Map,
    title: 'Interactive Pollution Heatmap',
    description:
      'View live waste density across neighborhoods with color-coded markers and severity filters.',
  },
  {
    icon: Truck,
    title: 'Worker Dispatch & Tracking',
    description:
      'Track active workers, acceptance ETAs, completed cleanup history, and area coverage.',
  },
  {
    icon: Award,
    title: 'Society & Citizen Rankings',
    description:
      'Compare area cleanliness scores and celebrate top EcoPoints contributors across the city.',
  },
  {
    icon: UserCheck,
    title: 'Account & KYC Verification',
    description:
      'Admin approval queue for workers, society heads, and recyclers with Aadhaar/ID KYC review.',
  },
  {
    icon: ScanFace,
    title: 'Face ID & Real-Time Alerts',
    description:
      'Optional browser-based Face ID login alongside password auth, plus live task & approval notifications.',
  },
];

const roles = [
  {
    title: 'Citizens',
    detail: 'Report waste issues with a photo, follow cleanup progress, and earn EcoPoints.',
  },
  {
    title: 'Field Workers',
    detail: 'View assigned tasks, share arrival ETAs, and log completed bin clearances.',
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col font-sans overflow-x-hidden">
      {/* Navbar with animated bottom border */}
      <header className="bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          <Link href="/" className="flex items-center space-x-2 flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-[#10B981] flex items-center justify-center shadow-sm">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-base sm:text-lg tracking-tight text-gray-900">SmartWasteX</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600">
            <a
              href="#workflow"
              className="relative py-1 hover:text-gray-900 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#10B981] after:transition-all after:duration-300 hover:after:w-full"
            >
              How it Works
            </a>
            <a
              href="#features"
              className="relative py-1 hover:text-gray-900 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#10B981] after:transition-all after:duration-300 hover:after:w-full"
            >
              Features
            </a>
            <a
              href="#roles"
              className="relative py-1 hover:text-gray-900 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#10B981] after:transition-all after:duration-300 hover:after:w-full"
            >
              Portals
            </a>
          </nav>

          <div className="flex items-center space-x-2 sm:space-x-3">
            <Link
              href="/login"
              className="px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors whitespace-nowrap"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="px-3 sm:px-4 py-2 bg-[#10B981] text-white rounded-lg text-xs sm:text-sm font-semibold hover:bg-[#059669] transition-colors whitespace-nowrap"
            >
              Get Started
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-1">
            <a
              href="#workflow"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              How it Works
            </a>
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Features
            </a>
            <a
              href="#roles"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Portals
            </a>
          </div>
        )}
        <div className="h-[2px] w-full nav-animated-border" />
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-white pt-10 pb-10 sm:pt-14 sm:pb-12 md:pt-20 md:pb-16 px-4 sm:px-6 border-b border-gray-200">
          <div className="max-w-5xl mx-auto text-center">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#10B981] mb-3">
              Smart City Waste Management
            </p>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-gray-900 mb-4 sm:mb-5 leading-[1.15]">
              Smart waste management for cleaner cities.
            </h1>

            <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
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

            {/* Compact 4-card overview filling space cleanly */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
              {heroHighlights.map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-xl bg-[#F9FAFB] border border-gray-200 flex items-start space-x-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-4 h-4 text-[#10B981]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{item.label}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Visual Showcase Section */}
        <section id="workflow" className="py-12 sm:py-14 px-4 sm:px-6 bg-[#F9FAFB] border-b border-gray-200">
          <div className="max-w-6xl mx-auto space-y-8 sm:space-y-10">
            {showcaseItems.map((item, idx) => (
              <div
                key={item.title}
                className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center bg-white border border-gray-200 rounded-2xl p-5 sm:p-8 shadow-sm"
              >
                <div className={idx % 2 === 1 ? 'lg:order-2' : ''}>
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#10B981] bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-md mb-4">
                    {item.tag}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 mb-3">
                    {item.title}
                  </h2>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-5">
                    {item.description}
                  </p>
                  <ul className="space-y-2.5">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start space-x-2.5 text-sm text-gray-700">
                        <Check className="w-4 h-4 text-[#10B981] mt-0.5 flex-shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={idx % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="overflow-hidden rounded-xl border border-gray-200 bg-[#F9FAFB]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-auto block"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* All Project Functionalities */}
        <section id="features" className="py-12 sm:py-16 px-4 sm:px-6 bg-white border-b border-gray-200">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#10B981] mb-2">
                Complete Platform
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 mb-2">
                All functionalities in one place
              </h2>
              <p className="text-sm sm:text-base text-gray-600">
                Everything citizens, field workers, society heads, recyclers, and admins need for daily operations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allFeatures.map((item) => (
                <div
                  key={item.title}
                  className="p-6 rounded-xl bg-[#F9FAFB] border border-gray-200 hover:border-gray-300 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center mb-4">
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
        <section id="roles" className="py-12 sm:py-16 px-4 sm:px-6 bg-[#F9FAFB]">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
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
                  className="p-5 rounded-xl bg-white border border-gray-200 shadow-sm"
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
      <footer className="border-t border-gray-200 py-8 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center space-x-2">
            <Leaf className="w-4 h-4 text-[#10B981]" />
            <span className="font-semibold text-sm text-gray-900">SmartWasteX</span>
            <span className="text-xs text-gray-500">· Built by Anurag Rajak</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-gray-600">
            <a href="#workflow" className="hover:text-gray-900 transition-colors">
              How it Works
            </a>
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

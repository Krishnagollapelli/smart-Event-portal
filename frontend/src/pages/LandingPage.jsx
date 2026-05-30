// LandingPage.jsx
import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import { useAuth } from "../context/AuthContext";

const features = [
  {
    icon: "M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z",
    title: "QR Ticket System",
    desc: "Secure QR-based tickets generated instantly on registration. Verified server-side to prevent fakes.",
  },
  {
    icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
    title: "Role-Based Access",
    desc: "Three roles — Participant, Organizer, Admin — each with dedicated dashboards and permissions.",
  },
  {
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
    title: "Analytics & Reports",
    desc: "Visual charts for registration trends, attendance rates, and event popularity. Export to CSV.",
  },
  {
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
    title: "Secure Authentication",
    desc: "JWT auth, email verification, bcrypt password hashing, and rate limiting on all auth routes.",
  },
  {
    icon: "M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z M15 13a3 3 0 11-6 0 3 3 0 016 0z",
    title: "Live QR Scanning",
    desc: "Organizers scan attendee QR codes in real-time using phone cameras. Instant check-in validation.",
  },
  {
    icon: "M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z",
    title: "Dark Mode",
    desc: "Full dark mode support across all pages. Persisted per user preference automatically.",
  },
];

const steps = [
  {
    step: "01",
    title: "Create Account",
    desc: "Sign up, verify your email, and access your personal dashboard.",
  },
  {
    step: "02",
    title: "Browse Events",
    desc: "Discover upcoming workshops, hackathons, conferences, and more.",
  },
  {
    step: "03",
    title: "Register & Get Ticket",
    desc: "Register with one click and receive a unique QR-coded ticket.",
  },
  {
    step: "04",
    title: "Attend & Check In",
    desc: "Show your QR code at the venue for instant verified check-in.",
  },
];

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-indigo-800 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.05%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur rounded-full px-4 py-1.5 text-sm mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Smart Event Registration Portal
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold leading-tight mb-6">
              Manage Events with
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
                Confidence & Speed
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-2xl">
              From registration to check-in — automate your entire event
              workflow. QR tickets, real-time attendance tracking, and powerful
              analytics all in one platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              {user ? (
                <Link
                  to={
                    user.role === "admin"
                      ? "/admin"
                      : user.role === "organizer"
                        ? "/organizer"
                        : "/dashboard"
                  }
                  className="btn-primary bg-white text-primary-700 hover:bg-white/90 text-base px-8 py-3"
                >
                  Go to Dashboard →
                </Link>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="btn-primary bg-white text-primary-700 hover:bg-white/90 text-base px-8 py-3"
                  >
                    Get Started Free
                  </Link>
                  <Link
                    to="/events"
                    className="btn-outline border-white/40 text-white hover:bg-white/10 text-base px-8 py-3"
                  >
                    Browse Events
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Events Hosted", value: "500+" },
            { label: "Registrations", value: "12,000+" },
            { label: "Organizers", value: "150+" },
            { label: "Attendance Rate", value: "94%" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-display font-bold text-primary-600 dark:text-primary-400">
                {s.value}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white">
              Everything You Need
            </h2>
            <p className="mt-3 text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
              A complete event management platform built for modern organizers
              and participants.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="card p-6 hover:shadow-md transition-shadow"
              >
                <div className="w-11 h-11 bg-primary-50 dark:bg-primary-900/20 rounded-2xl flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-primary-600 dark:text-primary-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.75}
                      d={f.icon}
                    />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white">
              How It Works
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <div key={s.step} className="relative text-center">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-5 left-1/2 w-full h-px bg-slate-200 dark:bg-slate-700" />
                )}
                <div className="relative w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-4">
                  {s.step}
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      {!user && (
        <section className="py-20 bg-primary-600 dark:bg-primary-800 text-white text-center">
          <div className="max-w-2xl mx-auto px-4">
            <h2 className="text-3xl font-display font-bold mb-4">
              Ready to get started?
            </h2>
            <p className="text-white/80 mb-8">
              Join thousands of organizers and participants already using
              EventPortal.
            </p>
            <Link
              to="/register"
              className="inline-block bg-white text-primary-700 font-semibold px-8 py-3 rounded-xl hover:bg-white/90 transition-colors"
            >
              Create Free Account
            </Link>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-10 text-center text-sm">
        <p>© 202 Smart Event Portal. Built with React + Node.js + MongoDB.</p>
      </footer>
    </div>
  );
}

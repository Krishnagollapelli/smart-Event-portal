// LoginPage.jsx
// LoginPage.jsx
import React from "react";
import { Link } from "react-router-dom";
import LoginForm from "../../components/auth/LoginForm";
import { useTheme } from "../../context/ThemeContext";

export default function LoginPage() {
  const { isDark, toggle } = useTheme();
  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 to-indigo-700 flex-col items-center justify-center p-12 text-white">
        <div className="max-w-md text-center">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-9 h-9 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h2 className="text-3xl font-display font-bold mb-3">Welcome Back</h2>
          <p className="text-white/80">
            Sign in to manage your events, registrations, and tickets.
          </p>
        </div>
      </div>
      {/* Right panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <div className="flex items-center justify-between mb-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <span className="font-display font-semibold text-slate-900 dark:text-white">
                EventPortal
              </span>
            </Link>
            <button
              onClick={toggle}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
            >
              {isDark ? "☀️" : "🌙"}
            </button>
          </div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-2">
            Sign in
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
            Enter your credentials to access your account
          </p>
          <div className="card p-6">
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
}

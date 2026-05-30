// RegisterPage.jsx
import React from "react";
import { Link } from "react-router-dom";
import RegisterForm from "../../components/auth/RegisterForm";
import { useTheme } from "../../context/ThemeContext";

export default function RegisterPage() {
  const { isDark, toggle } = useTheme();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 sm:p-12 bg-slate-50 dark:bg-slate-950">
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
          Create your account
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
          Join EventPortal and start exploring events
        </p>
        <div className="card p-6">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}

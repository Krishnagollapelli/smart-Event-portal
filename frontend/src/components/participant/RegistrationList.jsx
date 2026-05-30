// RegistrationList.jsx
// RegistrationList.jsx
import React from "react";
import { Link } from "react-router-dom";
import { formatDate } from "../../utils/formatters";

export default function RegistrationList({ registrations = [] }) {
  if (registrations.length === 0) {
    return (
      <div className="text-center py-10 text-slate-400">
        <p>No registrations found.</p>
        <Link to="/events" className="btn-primary text-sm mt-3 inline-block">
          Browse Events
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {registrations.map((r) => (
        <div
          key={r._id}
          className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        >
          <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0">
            <svg
              className="w-5 h-5 text-primary-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
              />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-slate-900 dark:text-white truncate">
              {r.event?.title}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {formatDate(r.event?.date)} · {r.event?.venue}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1 flex-shrink-0">
            <span
              className={`text-xs ${
                r.status === "checked_in"
                  ? "badge-green"
                  : r.status === "cancelled"
                    ? "badge-red"
                    : "badge-blue"
              }`}
            >
              {r.status?.replace("_", " ")}
            </span>
            <span className="font-mono text-xs text-slate-400">
              {r.ticketId}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

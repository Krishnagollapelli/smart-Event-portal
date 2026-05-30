// ParticipantTable.jsx
import React, { useState } from "react";
import { formatDateTime } from "../../utils/formatters";

export default function ParticipantTable({ registrations, onExport }) {
  const [search, setSearch] = useState("");

  const filtered = registrations.filter(
    (r) =>
      r.participant?.name?.toLowerCase().includes(search.toLowerCase()) ||
      r.participant?.email?.toLowerCase().includes(search.toLowerCase()) ||
      r.ticketId?.toLowerCase().includes(search.toLowerCase()),
  );

  const statusBadge = (status) => {
    const map = {
      active: "badge-blue",
      checked_in: "badge-green",
      cancelled: "badge-red",
    };
    return (
      <span className={map[status] || "badge-blue"}>
        {status?.replace("_", " ")}
      </span>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 justify-between">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-field max-w-xs"
          placeholder="Search participants..."
        />
        {onExport && (
          <button
            onClick={onExport}
            className="btn-secondary flex items-center gap-2 text-sm"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            Export CSV
          </button>
        )}
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-800">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800/50">
            <tr>
              {[
                "Ticket ID",
                "Name",
                "Email",
                "Registered",
                "Status",
                "Attendance",
              ].map((h) => (
                <th
                  key={h}
                  className="text-left px-4 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-8 text-slate-400">
                  No participants found
                </td>
              </tr>
            ) : (
              filtered.map((r) => (
                <tr
                  key={r._id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/30"
                >
                  <td className="px-4 py-3 font-mono text-xs text-slate-500">
                    {r.ticketId}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">
                    {r.participant?.name}
                  </td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                    {r.participant?.email}
                  </td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                    {formatDateTime(r.registrationDate)}
                  </td>
                  <td className="px-4 py-3">{statusBadge(r.status)}</td>
                  <td className="px-4 py-3">
                    <span
                      className={
                        r.attendanceStatus === "present"
                          ? "badge-green"
                          : "badge-yellow"
                      }
                    >
                      {r.attendanceStatus}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-slate-400">
        {filtered.length} of {registrations.length} participants
      </p>
    </div>
  );
}

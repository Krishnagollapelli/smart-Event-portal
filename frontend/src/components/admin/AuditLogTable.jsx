// AuditLogTable.jsx
import React, { useState } from "react";
import { formatDateTime } from "../../utils/formatters";

export default function AuditLogTable({ logs }) {
  const [search, setSearch] = useState("");

  const filtered = logs.filter(
    (l) =>
      l.action?.toLowerCase().includes(search.toLowerCase()) ||
      l.performedBy?.name?.toLowerCase().includes(search.toLowerCase()) ||
      l.performedBy?.email?.toLowerCase().includes(search.toLowerCase()),
  );

  const actionColor = (action) => {
    if (action?.includes("LOGIN") || action?.includes("REGISTER"))
      return "badge-blue";
    if (action?.includes("CREATED")) return "badge-green";
    if (action?.includes("DELETED") || action?.includes("REJECTED"))
      return "badge-red";
    if (action?.includes("APPROVED") || action?.includes("CHECKED_IN"))
      return "badge-green";
    if (action?.includes("UPDATED") || action?.includes("CANCELLED"))
      return "badge-yellow";
    return "badge-blue";
  };

  return (
    <div className="space-y-4">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="input-field max-w-xs"
        placeholder="Search logs..."
      />
      <div className="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-800">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800/50">
            <tr>
              {["Action", "Performed By", "Target", "Details", "Time"].map(
                (h) => (
                  <th
                    key={h}
                    className="text-left px-4 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide"
                  >
                    {h}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-8 text-slate-400">
                  No logs found
                </td>
              </tr>
            ) : (
              filtered.map((log) => (
                <tr
                  key={log._id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/30"
                >
                  <td className="px-4 py-3">
                    <span
                      className={`${actionColor(log.action)} text-xs font-mono`}
                    >
                      {log.action?.replace(/_/g, " ")}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {log.performedBy ? (
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">
                          {log.performedBy.name}
                        </p>
                        <p className="text-xs text-slate-400">
                          {log.performedBy.email}
                        </p>
                      </div>
                    ) : (
                      <span className="text-slate-400">System</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400 text-xs">
                    {log.targetUser?.name || log.targetEvent?.title || "—"}
                  </td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400 text-xs max-w-xs">
                    {log.details ? (
                      <code className="text-xs">
                        {JSON.stringify(log.details).slice(0, 60)}
                      </code>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400 text-xs whitespace-nowrap">
                    {formatDateTime(log.createdAt)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-slate-400">
        {filtered.length} of {logs.length} logs
      </p>
    </div>
  );
}

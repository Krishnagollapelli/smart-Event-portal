// TicketCard.jsx
import React, { useRef } from "react";
import QRCode from "qrcode.react";
import { formatDateTime, formatDate } from "../../utils/formatters";

export default function TicketCard({ registration }) {
  const { event, ticketId, status, attendanceStatus, qrData } = registration;

  const statusColor =
    status === "checked_in"
      ? "border-green-400 dark:border-green-600"
      : status === "cancelled"
        ? "border-red-300 dark:border-red-700 opacity-60"
        : "border-primary-300 dark:border-primary-700";

  const qrValue = qrData || ticketId || registration._id;

  return (
    <div
      className={`card overflow-hidden border-2 ${statusColor} transition-all`}
    >
      <div className="flex flex-col sm:flex-row">
        {/* Left: Event Info */}
        <div className="flex-1 p-5">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white text-base leading-tight">
                {event?.title}
              </h3>
              <span className="badge-blue text-xs mt-1 inline-block">
                {event?.category}
              </span>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span
                className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  status === "checked_in"
                    ? "badge-green"
                    : status === "cancelled"
                      ? "badge-red"
                      : "badge-blue"
                }`}
              >
                {status?.replace("_", " ")}
              </span>
              {attendanceStatus === "present" && (
                <span className="badge-green text-xs">✓ Attended</span>
              )}
            </div>
          </div>

          <div className="space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <svg
                className="w-4 h-4 text-slate-400 flex-shrink-0"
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
              <span>{formatDateTime(event?.date)}</span>
            </div>
            <div className="flex items-center gap-2">
              <svg
                className="w-4 h-4 text-slate-400 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
              </svg>
              <span className="truncate">{event?.venue}</span>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <p className="text-xs text-slate-400">Ticket ID</p>
            <p className="font-mono text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              {ticketId}
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden sm:flex flex-col items-center justify-center px-1">
          <div className="w-px flex-1 border-l-2 border-dashed border-slate-200 dark:border-slate-700" />
          <div className="w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 my-1" />
          <div className="w-px flex-1 border-l-2 border-dashed border-slate-200 dark:border-slate-700" />
        </div>

        {/* Right: QR Code */}
        <div className="flex items-center justify-center p-5 bg-slate-50 dark:bg-slate-800/50 sm:w-36">
          {status !== "cancelled" ? (
            <div className="flex flex-col items-center gap-2">
              <div className="bg-white p-2 rounded-xl shadow-sm">
                <QRCode
                  value={String(qrValue)}
                  size={88}
                  level="M"
                  includeMargin={false}
                />
              </div>
              <p className="text-xs text-slate-400 text-center">
                Scan to check in
              </p>
            </div>
          ) : (
            <div className="text-center">
              <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center mx-auto">
                <svg
                  className="w-10 h-10 text-red-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>
              <p className="text-xs text-red-400 mt-2">Cancelled</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

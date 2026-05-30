import React from "react";
import { Link } from "react-router-dom";
import {
  formatDate,
  formatCurrency,
  formatRelativeTime,
} from "../../utils/formatters";

const categoryColors = {
  Workshop: "badge-blue",
  Seminar: "badge-purple",
  Webinar: "badge-green",
  Hackathon: "badge-red",
  Competition: "badge-yellow",
  Conference: "badge-blue",
  Meetup: "badge-green",
  Other: "badge-yellow",
};

const categoryGradients = {
  Workshop: "from-blue-500 to-indigo-600",
  Seminar: "from-purple-500 to-pink-600",
  Webinar: "from-green-500 to-teal-600",
  Hackathon: "from-red-500 to-orange-600",
  Competition: "from-yellow-500 to-amber-600",
  Conference: "from-sky-500 to-blue-600",
  Meetup: "from-emerald-500 to-green-600",
  Other: "from-slate-500 to-slate-600",
};

export default function EventCard({ event }) {
  if (!event) return null;

  const isFull = event.registeredCount >= event.capacity;
  const isPast = new Date(event.date) < new Date();
  const gradient = categoryGradients[event.category] || categoryGradients.Other;

  return (
    <Link
      to={`/events/${event._id}`}
      className="card overflow-hidden hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 group block"
    >
      {/* Banner */}
      <div
        className={`h-40 bg-gradient-to-br ${gradient} relative overflow-hidden`}
      >
        {event.banner ? (
          <img
            src={event.banner}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              className="w-16 h-16 text-white/30"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}

        <div className="absolute top-3 left-3">
          <span
            className={`${
              categoryColors[event.category] || "badge-blue"
            } text-xs`}
          >
            {event.category}
          </span>
        </div>

        {isFull && (
          <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-medium px-2 py-0.5 rounded-full">
            Full
          </div>
        )}

        {isPast && !isFull && (
          <div className="absolute top-3 right-3 bg-slate-500 text-white text-xs font-medium px-2 py-0.5 rounded-full">
            Ended
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-primary-600 transition-colors line-clamp-1">
          {event.title}
        </h3>

        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
          {event.description}
        </p>

        <div className="mt-3 space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <svg
              className="w-3.5 h-3.5 flex-shrink-0"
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

            <span>
              {formatDate(event.date)} · {formatRelativeTime(event.date)}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <svg
              className="w-3.5 h-3.5 flex-shrink-0"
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

            <span className="truncate">{event.venue}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
            {formatCurrency(event.fee)}
          </span>

          <span className="text-xs text-slate-400 dark:text-slate-500">
            {event.capacity - event.registeredCount} seats left
          </span>
        </div>
      </div>
    </Link>
  );
}

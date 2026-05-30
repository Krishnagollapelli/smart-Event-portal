// OrganizerDashboard.jsx
import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/common/DashboardLayout";
import StatCard from "../../components/common/StatCard";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";
import { Link } from "react-router-dom";
import { formatDate } from "../../utils/formatters";

export default function OrganizerDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    events: 0,
    registrations: 0,
    revenue: 0,
    checkins: 0,
  });
  const [recentEvents, setRecentEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [eventsRes, analyticsRes] = await Promise.all([
        api.get("/events", { params: { organizer: "me", limit: 5 } }),
        api.get("/analytics/registrations"),
      ]);
      const events = eventsRes.data.events || [];
      setRecentEvents(events);
      const totalRegs = events.reduce(
        (s, e) => s + (e.registeredCount || 0),
        0,
      );
      const totalRevenue = events.reduce(
        (s, e) => s + (e.fee || 0) * (e.registeredCount || 0),
        0,
      );
      setStats({
        events: eventsRes.data.pagination?.total || events.length,
        registrations: totalRegs,
        revenue: totalRevenue,
        checkins: analyticsRes.data?.totalCheckins || 0,
      });
    } catch {
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
              Welcome, {user?.name?.split(" ")[0]}! 🎉
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              Manage your events and track attendance
            </p>
          </div>
          <Link
            to="/organizer/events/create"
            className="btn-primary hidden sm:inline-flex items-center gap-2"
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
                d="M12 4v16m8-8H4"
              />
            </svg>
            New Event
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Events"
            value={stats.events}
            icon="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            color="blue"
          />
          <StatCard
            title="Registrations"
            value={stats.registrations}
            icon="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
            color="green"
          />
          <StatCard
            title="Revenue (₹)"
            value={stats.revenue.toLocaleString("en-IN")}
            icon="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            color="orange"
          />
          <StatCard
            title="Check-ins"
            value={stats.checkins}
            icon="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            color="purple"
          />
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              to: "/organizer/events/create",
              label: "Create Event",
              icon: "M12 4v16m8-8H4",
              color: "bg-primary-50 dark:bg-primary-900/20 text-primary-600",
            },
            {
              to: "/organizer/scanner",
              label: "Scan QR Codes",
              icon: "M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z M15 13a3 3 0 11-6 0 3 3 0 016 0z",
              color: "bg-green-50 dark:bg-green-900/20 text-green-600",
            },
            {
              to: "/organizer/analytics",
              label: "View Analytics",
              icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
              color: "bg-purple-50 dark:bg-purple-900/20 text-purple-600",
            },
          ].map((a) => (
            <Link
              key={a.to}
              to={a.to}
              className="card p-4 flex items-center gap-3 hover:shadow-md transition-shadow"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${a.color}`}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={a.icon}
                  />
                </svg>
              </div>
              <span className="font-medium text-slate-900 dark:text-white text-sm">
                {a.label}
              </span>
            </Link>
          ))}
        </div>

        {/* Recent events */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900 dark:text-white">
              My Events
            </h2>
            <Link
              to="/organizer/events"
              className="text-sm text-primary-600 hover:text-primary-700"
            >
              View all →
            </Link>
          </div>
          {recentEvents.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              <p className="mb-3">No events yet</p>
              <Link
                to="/organizer/events/create"
                className="btn-primary text-sm"
              >
                Create Your First Event
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentEvents.map((e) => (
                <div
                  key={e._id}
                  className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800"
                >
                  <div className="w-9 h-9 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-4 h-4 text-primary-600"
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
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900 dark:text-white text-sm truncate">
                      {e.title}
                    </p>
                    <p className="text-xs text-slate-400">
                      {formatDate(e.date)} · {e.registeredCount}/{e.capacity}{" "}
                      registered
                    </p>
                  </div>
                  <Link
                    to={`/organizer/events/${e._id}/registrations`}
                    className="text-xs text-primary-600 hover:text-primary-700 font-medium whitespace-nowrap"
                  >
                    View →
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

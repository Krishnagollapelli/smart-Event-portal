import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/common/DashboardLayout";
import StatCard from "../../components/common/StatCard";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import { Link } from "react-router-dom";
import api from "../../services/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const PIE_COLORS = ["#2563eb", "#16a34a", "#f59e0b", "#dc2626", "#7c3aed"];

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/admin/analytics")
      .then((res) => setStats(res.data))
      .finally(() => setLoading(false));
  }, []);

  const monthlyData = (stats?.monthlyRegs || []).map((d) => ({
    name: `${MONTHS[d._id.month - 1]} ${d._id.year}`,
    registrations: d.count,
  }));

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            Admin Dashboard
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Platform-wide overview and management
          </p>
        </div>

        {loading ? (
          <LoadingSpinner fullPage={false} />
        ) : (
          stats && (
            <>
              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                <StatCard
                  title="Total Users"
                  value={stats.stats.totalUsers}
                  icon="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                  color="blue"
                />
                <StatCard
                  title="Organizers"
                  value={stats.stats.totalOrganizers}
                  icon="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  color="purple"
                />
                <StatCard
                  title="Total Events"
                  value={stats.stats.totalEvents}
                  icon="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  color="orange"
                />
                <StatCard
                  title="Registrations"
                  value={stats.stats.totalRegistrations}
                  icon="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  color="green"
                />
                <StatCard
                  title="Checked In"
                  value={stats.stats.checkedIn}
                  icon="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  color="green"
                />
                <StatCard
                  title="Attendance Rate"
                  value={`${stats.stats.attendanceRate}%`}
                  icon="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  color="blue"
                />
              </div>

              {/* Quick nav */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  {
                    to: "/admin/users",
                    label: "Manage Users",
                    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
                    color: "blue",
                  },
                  {
                    to: "/admin/organizer-requests",
                    label: "Organizer Requests",
                    icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
                    color: "green",
                  },
                  {
                    to: "/admin/audit-logs",
                    label: "Audit Logs",
                    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
                    color: "purple",
                  },
                  {
                    to: "/admin/analytics",
                    label: "Analytics",
                    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
                    color: "orange",
                  },
                ].map((a) => (
                  <Link
                    key={a.to}
                    to={a.to}
                    className="card p-4 hover:shadow-md transition-shadow flex flex-col items-center gap-2 text-center"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center
                    ${
                      a.color === "blue"
                        ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600"
                        : a.color === "green"
                          ? "bg-green-50 dark:bg-green-900/20 text-green-600"
                          : a.color === "purple"
                            ? "bg-purple-50 dark:bg-purple-900/20 text-purple-600"
                            : "bg-orange-50 dark:bg-orange-900/20 text-orange-600"
                    }`}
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
                          strokeWidth={1.75}
                          d={a.icon}
                        />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-slate-900 dark:text-white">
                      {a.label}
                    </span>
                  </Link>
                ))}
              </div>

              {/* Charts row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Monthly registrations */}
                <div className="card p-6">
                  <h2 className="font-semibold text-slate-900 dark:text-white mb-4">
                    Monthly Registrations
                  </h2>
                  {monthlyData.length === 0 ? (
                    <p className="text-slate-400 text-center py-10">
                      No data available
                    </p>
                  ) : (
                    <div className="h-56">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={monthlyData}
                          margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#e2e8f0"
                          />
                          <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                          <YAxis tick={{ fontSize: 11 }} />
                          <Tooltip
                            contentStyle={{
                              borderRadius: "12px",
                              border: "none",
                              boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                            }}
                          />
                          <Bar
                            dataKey="registrations"
                            fill="#2563eb"
                            radius={[4, 4, 0, 0]}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>

                {/* Popular events */}
                <div className="card p-6">
                  <h2 className="font-semibold text-slate-900 dark:text-white mb-4">
                    Popular Events
                  </h2>
                  {!stats.popularEvents?.length ? (
                    <p className="text-slate-400 text-center py-10">
                      No data available
                    </p>
                  ) : (
                    <div className="h-56">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={stats.popularEvents}
                            dataKey="count"
                            nameKey="title"
                            cx="50%"
                            cy="50%"
                            outerRadius={80}
                            label={({ title, percent }) =>
                              `${(percent * 100).toFixed(0)}%`
                            }
                          >
                            {stats.popularEvents.map((_, i) => (
                              <Cell
                                key={i}
                                fill={PIE_COLORS[i % PIE_COLORS.length]}
                              />
                            ))}
                          </Pie>
                          <Tooltip
                            contentStyle={{
                              borderRadius: "12px",
                              border: "none",
                              boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                            }}
                          />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>
              </div>
            </>
          )
        )}
      </div>
    </DashboardLayout>
  );
}

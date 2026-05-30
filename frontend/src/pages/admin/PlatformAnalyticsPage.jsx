// PlatformAnalyticsPage.jsx
import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/common/DashboardLayout";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import api from "../../services/api";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const COLORS = [
  "#6366f1",
  "#22c55e",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
];

export default function PlatformAnalyticsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get("/admin/analytics"),
      api.get("/analytics/registrations"),
      api.get("/analytics/events"),
    ])
      .then(([adminRes, regRes, eventsRes]) => {
        setData({
          admin: adminRes.data,
          registrations: regRes.data,
          events: eventsRes.data,
        });
      })
      .finally(() => setLoading(false));
  }, []);

  const categoryData = data?.events?.byCategory || [];
  const regTrend = data?.registrations?.trend || [];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            Platform Analytics
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            High-level view of platform activity
          </p>
        </div>

        {loading ? (
          <LoadingSpinner fullPage={false} />
        ) : (
          <>
            {/* Key metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  label: "Total Users",
                  value: data?.admin?.totalUsers || 0,
                  color: "text-blue-600",
                },
                {
                  label: "Total Events",
                  value: data?.admin?.totalEvents || 0,
                  color: "text-purple-600",
                },
                {
                  label: "Registrations",
                  value: data?.admin?.totalRegistrations || 0,
                  color: "text-green-600",
                },
                {
                  label: "Platform Revenue (₹)",
                  value: (data?.registrations?.revenue || 0).toLocaleString(
                    "en-IN",
                  ),
                  color: "text-orange-600",
                },
              ].map((s) => (
                <div key={s.label} className="card p-4 text-center">
                  <p className={`text-2xl font-bold font-display ${s.color}`}>
                    {s.value}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Registration trend */}
              {regTrend.length > 0 && (
                <div className="card p-5">
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-4">
                    Registration Trend
                  </h3>
                  <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={regTrend}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip
                          contentStyle={{
                            borderRadius: "12px",
                            border: "none",
                            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="count"
                          stroke="#6366f1"
                          strokeWidth={2}
                          dot={false}
                          name="Registrations"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {/* Events by category */}
              {categoryData.length > 0 && (
                <div className="card p-5">
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-4">
                    Events by Category
                  </h3>
                  <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={categoryData}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          dataKey="count"
                          nameKey="category"
                          label={({ category, percent }) =>
                            `${category} ${(percent * 100).toFixed(0)}%`
                          }
                          labelLine={false}
                        >
                          {categoryData.map((_, i) => (
                            <Cell key={i} fill={COLORS[i % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </div>

            {/* User roles breakdown */}
            {data?.admin?.usersByRole && (
              <div className="card p-5">
                <h3 className="font-semibold text-slate-900 dark:text-white mb-4">
                  Users by Role
                </h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={data.admin.usersByRole}
                      margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="role" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip
                        contentStyle={{
                          borderRadius: "12px",
                          border: "none",
                          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                        }}
                      />
                      <Bar
                        dataKey="count"
                        fill="#6366f1"
                        radius={[4, 4, 0, 0]}
                        name="Users"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  );
}

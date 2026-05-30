import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/common/DashboardLayout";
import AttendanceReport from "../../components/organizer/AttendanceReport";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import api from "../../services/api";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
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

export default function EventAnalyticsPage() {
  const [regData, setRegData] = useState([]);
  const [attendanceData, setAttendanceData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [regRes, attRes] = await Promise.all([
          api.get("/analytics/registrations"),
          api.get("/analytics/attendance"),
        ]);
        const formatted = (regRes.data.data || []).map((d) => ({
          name: `${MONTHS[d._id.month - 1]} ${d._id.year}`,
          registrations: d.count,
        }));
        setRegData(formatted);
        setAttendanceData(attRes.data.data || []);
      } catch {
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            Event Analytics
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Registration trends and attendance statistics
          </p>
        </div>

        {loading ? (
          <LoadingSpinner fullPage={false} />
        ) : (
          <>
            {/* Registration Trend */}
            <div className="card p-6">
              <h2 className="font-semibold text-slate-900 dark:text-white mb-4">
                Registration Trend
              </h2>
              {regData.length === 0 ? (
                <p className="text-center text-slate-400 py-10">
                  No registration data available
                </p>
              ) : (
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={regData}
                      margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="name" tick={{ fontSize: 12 }} />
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
                        dataKey="registrations"
                        stroke="#2563eb"
                        strokeWidth={2}
                        dot={{ r: 4, fill: "#2563eb" }}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

            {/* Attendance Report */}
            <div className="card p-6">
              <AttendanceReport data={attendanceData} />
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}

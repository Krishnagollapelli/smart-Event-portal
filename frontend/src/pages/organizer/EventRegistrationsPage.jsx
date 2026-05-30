import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import DashboardLayout from "../../components/common/DashboardLayout";
import ParticipantTable from "../../components/organizer/ParticipantTable";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import api from "../../services/api";
import { useToast } from "../../context/ToastContext";
import { formatDate } from "../../utils/formatters";

export default function EventRegistrationsPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [eventRes, regRes] = await Promise.all([
          api.get(`/events/${id}`),
          api.get(`/registrations/event/${id}`),
        ]);
        setEvent(eventRes.data.event);
        setRegistrations(regRes.data.registrations || []);
      } catch {
        toast.error("Failed to load data.");
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [id]);

  const handleExport = async () => {
    try {
      const res = await api.get(`/analytics/export/${id}`, {
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = `registrations-${id}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
      toast.success("CSV exported!");
    } catch {
      toast.error("Export failed.");
    }
  };

  const present = registrations.filter(
    (r) => r.attendanceStatus === "present",
  ).length;

  return (
    <DashboardLayout>
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <Link
            to="/organizer/events"
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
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
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </Link>
          <div>
            <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
              {event ? event.title : "Registrations"}
            </h1>
            {event && (
              <p className="text-slate-500 dark:text-slate-400 mt-0.5 text-sm">
                {formatDate(event.date)} · {event.venue}
              </p>
            )}
          </div>
        </div>

        {/* Quick stats */}
        {!loading && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {
                label: "Total Registered",
                value: registrations.length,
                color: "text-primary-600",
              },
              { label: "Checked In", value: present, color: "text-green-600" },
              {
                label: "Absent",
                value: registrations.length - present,
                color: "text-red-500",
              },
              {
                label: "Attendance Rate",
                value: registrations.length
                  ? `${Math.round((present / registrations.length) * 100)}%`
                  : "0%",
                color: "text-purple-600",
              },
            ].map((s) => (
              <div key={s.label} className="card p-4 text-center">
                <p className={`text-2xl font-display font-bold ${s.color}`}>
                  {s.value}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="card p-5">
          {loading ? (
            <LoadingSpinner fullPage={false} />
          ) : (
            <ParticipantTable
              registrations={registrations}
              onExport={handleExport}
            />
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

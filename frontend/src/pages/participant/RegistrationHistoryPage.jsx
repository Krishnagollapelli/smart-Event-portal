// RegistrationHistoryPage.jsx
import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/common/DashboardLayout";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import api from "../../services/api";
import { formatDate, formatDateTime } from "../../utils/formatters";
import { useToast } from "../../context/ToastContext";

export default function RegistrationHistoryPage() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const res = await api.get("/registrations/my");
      setRegistrations(res.data.registrations || []);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (!confirm("Cancel this registration?")) return;
    try {
      await api.put(`/registrations/${id}/cancel`);
      toast.success("Registration cancelled.");
      fetchRegistrations();
    } catch (err) {
      toast.error(err.response?.data?.message || "Cancel failed.");
    }
  };

  const statusBadge = (status) => {
    const map = {
      active: "badge-green",
      cancelled: "badge-red",
      checked_in: "badge-blue",
    };
    return (
      <span className={map[status] || "badge-blue"}>
        {status?.replace("_", " ")}
      </span>
    );
  };

  return (
    <DashboardLayout>
      <div className="space-y-5">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            Registration History
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            All your past and current event registrations
          </p>
        </div>
        {loading ? (
          <LoadingSpinner fullPage={false} />
        ) : registrations.length === 0 ? (
          <div className="card p-10 text-center text-slate-400">
            No registrations yet
          </div>
        ) : (
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 dark:bg-slate-800/50">
                  <tr>
                    {[
                      "Event",
                      "Date",
                      "Venue",
                      "Registered On",
                      "Status",
                      "Attendance",
                      "Action",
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
                  {registrations.map((r) => (
                    <tr
                      key={r._id}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/30"
                    >
                      <td className="px-4 py-3 font-medium text-slate-900 dark:text-white max-w-xs">
                        <p className="truncate">{r.event?.title}</p>
                        <p className="text-xs text-slate-400 font-mono">
                          {r.ticketId}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                        {formatDate(r.event?.date)}
                      </td>
                      <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                        {r.event?.venue}
                      </td>
                      <td className="px-4 py-3 text-slate-500 dark:text-slate-400 whitespace-nowrap">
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
                      <td className="px-4 py-3">
                        {r.status === "active" && (
                          <button
                            onClick={() => handleCancel(r._id)}
                            className="text-red-500 hover:text-red-700 text-xs font-medium"
                          >
                            Cancel
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

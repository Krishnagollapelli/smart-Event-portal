import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/common/DashboardLayout";
import OrganizerApprovals from "../../components/admin/OrganizerApprovals";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import api from "../../services/api";

export default function OrganizerRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    fetchRequests();
  }, [statusFilter]);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const params = statusFilter ? { status: statusFilter } : {};
      const res = await api.get("/organizer-requests", { params });
      setRequests(res.data.requests || []);
    } finally {
      setLoading(false);
    }
  };

  const pending = requests.filter((r) => r.status === "pending").length;

  return (
    <DashboardLayout>
      <div className="space-y-5">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            Organizer Requests
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {pending > 0 && (
              <span className="text-yellow-600 font-medium">
                {pending} pending ·{" "}
              </span>
            )}
            {requests.length} total requests
          </p>
        </div>

        <div className="flex gap-2 flex-wrap">
          {["All", "pending", "approved", "rejected"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s === "All" ? "" : s)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors capitalize ${(s === "All" && !statusFilter) || statusFilter === s ? "bg-primary-600 text-white" : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-primary-400"}`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="card p-5">
          {loading ? (
            <LoadingSpinner fullPage={false} />
          ) : (
            <OrganizerApprovals requests={requests} onRefresh={fetchRequests} />
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

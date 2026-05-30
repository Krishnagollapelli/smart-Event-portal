// AuditLogsPage.jsx
import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/common/DashboardLayout";
import AuditLogTable from "../../components/admin/AuditLogTable";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import api from "../../services/api";

export default function AuditLogsPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchLogs = async (p = 1) => {
    setLoading(true);
    try {
      const res = await api.get("/admin/audit-logs", {
        params: { page: p, limit: 50 },
      });
      setLogs(res.data.logs || []);
      setTotalPages(res.data.pagination?.pages || 1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs(page);
  }, [page]);

  return (
    <DashboardLayout>
      <div className="space-y-5">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            Audit Logs
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Full activity log across the platform
          </p>
        </div>

        {loading ? (
          <LoadingSpinner fullPage={false} />
        ) : (
          <>
            <div className="card p-5">
              <AuditLogTable logs={logs} />
            </div>
            {totalPages > 1 && (
              <div className="flex justify-center gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="btn-secondary text-sm px-4 py-2"
                >
                  ← Prev
                </button>
                <span className="flex items-center px-4 text-sm text-slate-500">
                  {page} / {totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="btn-secondary text-sm px-4 py-2"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  );
}

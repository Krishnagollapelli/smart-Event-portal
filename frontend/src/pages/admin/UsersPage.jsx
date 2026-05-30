import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/common/DashboardLayout";
import UserTable from "../../components/admin/UserTable";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import api from "../../services/api";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [roleFilter, setRoleFilter] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 1 });

  useEffect(() => {
    fetchUsers();
  }, [roleFilter, page]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const params = { page, limit: 20 };
      if (roleFilter) params.role = roleFilter;
      const res = await api.get("/admin/users", { params });
      setUsers(res.data.users || []);
      setPagination(res.data.pagination || { total: 0, pages: 1 });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-5">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            User Management
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {pagination.total} total users
          </p>
        </div>

        {/* Role filter */}
        <div className="flex gap-2 flex-wrap">
          {["All", "participant", "organizer", "admin"].map((r) => (
            <button
              key={r}
              onClick={() => {
                setRoleFilter(r === "All" ? "" : r);
                setPage(1);
              }}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors capitalize ${(r === "All" && !roleFilter) || roleFilter === r ? "bg-primary-600 text-white" : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-primary-400"}`}
            >
              {r}
            </button>
          ))}
        </div>

        <div className="card p-5">
          {loading ? (
            <LoadingSpinner fullPage={false} />
          ) : (
            <UserTable users={users} onRefresh={fetchUsers} />
          )}
        </div>

        {pagination.pages > 1 && (
          <div className="flex justify-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="btn-secondary text-sm px-4 py-2"
            >
              ← Prev
            </button>
            <span className="flex items-center px-4 text-sm text-slate-600 dark:text-slate-400">
              {page} / {pagination.pages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(pagination.pages, p + 1))}
              disabled={page === pagination.pages}
              className="btn-secondary text-sm px-4 py-2"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

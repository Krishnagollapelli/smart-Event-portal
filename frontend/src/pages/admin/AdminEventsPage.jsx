import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/common/DashboardLayout";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import api from "../../services/api";
import { formatDate, formatCurrency } from "../../utils/formatters";
import { useToast } from "../../context/ToastContext";
import { Link } from "react-router-dom";

export default function AdminEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 1 });
  const { toast } = useToast();

  useEffect(() => {
    fetchEvents();
  }, [search, page]);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const params = { page, limit: 20 };
      if (search) params.search = search;
      const res = await api.get("/events", { params });
      setEvents(res.data.events || []);
      setPagination(res.data.pagination || { total: 0, pages: 1 });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!confirm(`Delete "${title}"?`)) return;
    try {
      await api.delete(`/events/${id}`);
      toast.success("Event deleted.");
      fetchEvents();
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed.");
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-5">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            All Events
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {pagination.total} events on the platform
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSearch(searchInput);
            setPage(1);
          }}
          className="flex gap-3 max-w-sm"
        >
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="input-field flex-1"
            placeholder="Search events..."
          />
          <button type="submit" className="btn-primary">
            Search
          </button>
        </form>

        <div className="card overflow-hidden">
          {loading ? (
            <div className="p-8">
              <LoadingSpinner fullPage={false} />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 dark:bg-slate-800/50">
                  <tr>
                    {[
                      "Title",
                      "Organizer",
                      "Date",
                      "Category",
                      "Capacity",
                      "Fee",
                      "Actions",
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
                  {events.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="text-center py-8 text-slate-400"
                      >
                        No events found
                      </td>
                    </tr>
                  ) : (
                    events.map((e) => (
                      <tr
                        key={e._id}
                        className="hover:bg-slate-50 dark:hover:bg-slate-800/30"
                      >
                        <td className="px-4 py-3">
                          <p className="font-medium text-slate-900 dark:text-white max-w-xs truncate">
                            {e.title}
                          </p>
                          {e.isCancelled && (
                            <span className="badge-red text-xs">Cancelled</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                          {e.organizer?.name}
                        </td>
                        <td className="px-4 py-3 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                          {formatDate(e.date)}
                        </td>
                        <td className="px-4 py-3">
                          <span className="badge-blue">{e.category}</span>
                        </td>
                        <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                          {e.registeredCount}/{e.capacity}
                        </td>
                        <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                          {formatCurrency(e.fee)}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <Link
                              to={`/events/${e._id}`}
                              className="text-primary-600 hover:text-primary-700 text-xs font-medium"
                            >
                              View
                            </Link>
                            <button
                              onClick={() => handleDelete(e._id, e.title)}
                              className="text-red-500 hover:text-red-700 text-xs font-medium"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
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

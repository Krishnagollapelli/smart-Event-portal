// EventsPage.jsx
import React, { useEffect, useState } from "react";
import Navbar from "../../components/common/Navbar";
import EventCard from "../../components/common/EventCard";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import api from "../../services/api";

const CATEGORIES = [
  "All",
  "Workshop",
  "Seminar",
  "Webinar",
  "Hackathon",
  "Competition",
  "Conference",
  "Meetup",
  "Other",
];

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 1 });
  const [searchInput, setSearchInput] = useState("");

  useEffect(() => {
    fetchEvents();
  }, [search, category, page]);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const params = { page, limit: 12 };
      if (search) params.search = search;
      if (category !== "All") params.category = category;
      const res = await api.get("/events", { params });
      setEvents(res.data.events || []);
      setPagination(res.data.pagination || { total: 0, pages: 1 });
    } catch {
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  };

  const handleCategory = (cat) => {
    setCategory(cat);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />

      {/* Hero */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-6">
            Browse Events
          </h1>
          <form onSubmit={handleSearch} className="flex gap-3 max-w-lg">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="input-field flex-1"
              placeholder="Search events, venues..."
            />
            <button type="submit" className="btn-primary">
              Search
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category filter */}
        <div className="flex gap-2 flex-wrap mb-6">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => handleCategory(c)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${category === c ? "bg-primary-600 text-white" : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-primary-400"}`}
            >
              {c}
            </button>
          ))}
        </div>

        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
          {pagination.total} events found
        </p>

        {loading ? (
          <LoadingSpinner fullPage={false} />
        ) : events.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            <svg
              className="w-16 h-16 mx-auto mb-4 opacity-30"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <p className="text-lg">No events found</p>
            <p className="text-sm mt-1">Try a different search or category</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {events.map((e) => (
                <EventCard key={e._id} event={e} />
              ))}
            </div>
            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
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
                  onClick={() =>
                    setPage((p) => Math.min(pagination.pages, p + 1))
                  }
                  disabled={page === pagination.pages}
                  className="btn-secondary text-sm px-4 py-2"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// MyTicketsPage.jsx
import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/common/DashboardLayout";
import TicketCard from "../../components/participant/TicketCard";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import api from "../../services/api";

export default function MyTicketsPage() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/registrations/my")
      .then((res) => {
        setRegistrations(
          res.data.registrations?.filter((r) => r.status !== "cancelled") || [],
        );
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-5">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            My Tickets
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Your QR tickets for registered events
          </p>
        </div>
        {loading ? (
          <LoadingSpinner fullPage={false} />
        ) : registrations.length === 0 ? (
          <div className="card p-10 text-center text-slate-400">
            <p className="mb-3">No active tickets</p>
            <a href="/events" className="btn-primary text-sm inline-block">
              Browse Events
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {registrations.map((r) => (
              <TicketCard key={r._id} registration={r} />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

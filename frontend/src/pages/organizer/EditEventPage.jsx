import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DashboardLayout from "../../components/common/DashboardLayout";
import EventForm from "../../components/organizer/EventForm";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import api from "../../services/api";

export default function EditEventPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/events/${id}`)
      .then((res) => setEvent(res.data.event))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <DashboardLayout>
      <div className="max-w-3xl space-y-5">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            Edit Event
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Update your event details
          </p>
        </div>
        <div className="card p-6">
          {loading ? (
            <LoadingSpinner fullPage={false} />
          ) : event ? (
            <EventForm initialData={event} eventId={id} isEdit />
          ) : (
            <p className="text-slate-400 text-center py-8">Event not found.</p>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

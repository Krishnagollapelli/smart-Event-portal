import React from "react";
import DashboardLayout from "../../components/common/DashboardLayout";
import EventForm from "../../components/organizer/EventForm";

export default function CreateEventPage() {
  return (
    <DashboardLayout>
      <div className="max-w-3xl space-y-5">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            Create Event
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Fill in the details to publish your event
          </p>
        </div>
        <div className="card p-6">
          <EventForm />
        </div>
      </div>
    </DashboardLayout>
  );
}

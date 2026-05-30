import React from "react";
import DashboardLayout from "../../components/common/DashboardLayout";
import QRScanner from "../../components/organizer/QRScanner";

export default function ScannerPage() {
  return (
    <DashboardLayout>
      <div className="max-w-2xl space-y-5">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            QR Scanner
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Scan attendee QR codes to mark attendance
          </p>
        </div>

        <div className="card p-4 border-l-4 border-yellow-400 bg-yellow-50 dark:bg-yellow-900/10">
          <p className="text-sm text-yellow-800 dark:text-yellow-300 font-medium">
            ⚠️ Make sure you have camera permissions enabled. Only scan tickets
            for events you organize.
          </p>
        </div>

        <QRScanner />
      </div>
    </DashboardLayout>
  );
}

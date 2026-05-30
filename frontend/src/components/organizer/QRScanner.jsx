// QRScanner.jsx
import React, { useEffect, useRef, useState } from "react";
import api from "../../services/api";
import { useToast } from "../../context/ToastContext";
import { formatDateTime } from "../../utils/formatters";

export default function QRScanner() {
  const scannerRef = useRef(null);
  const html5QrRef = useRef(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [manualInput, setManualInput] = useState("");
  const { toast } = useToast();

  const startScanner = async () => {
    try {
      const { Html5Qrcode } = await import("html5-qrcode");
      html5QrRef.current = new Html5Qrcode("qr-reader");
      await html5QrRef.current.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 250, height: 250 } },
        (decodedText) => {
          handleScan(decodedText);
          stopScanner();
        },
        () => {},
      );
      setScanning(true);
    } catch (err) {
      toast.error("Camera access denied or not available.");
    }
  };

  const stopScanner = async () => {
    if (html5QrRef.current) {
      try {
        await html5QrRef.current.stop();
      } catch {}
      html5QrRef.current = null;
    }
    setScanning(false);
  };

  useEffect(
    () => () => {
      stopScanner();
    },
    [],
  );

  const handleScan = async (qrData) => {
    setLoading(true);
    setResult(null);
    try {
      const res = await api.post("/attendance/scan", { qrData });
      setResult({ success: true, ...res.data });
      toast.success("Check-in successful!");
    } catch (err) {
      const msg = err.response?.data?.message || "Scan failed.";
      setResult({ success: false, message: msg });
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (manualInput.trim()) {
      handleScan(manualInput.trim());
      setManualInput("");
    }
  };

  return (
    <div className="space-y-6">
      {/* Camera Scanner */}
      <div className="card p-5">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <svg
            className="w-5 h-5 text-primary-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
          Camera Scanner
        </h3>

        <div
          id="qr-reader"
          ref={scannerRef}
          className="w-full max-w-sm mx-auto rounded-xl overflow-hidden"
        />

        <div className="flex justify-center mt-4">
          {scanning ? (
            <button
              onClick={stopScanner}
              className="btn-danger flex items-center gap-2"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"
                />
              </svg>
              Stop Scanner
            </button>
          ) : (
            <button
              onClick={startScanner}
              className="btn-primary flex items-center gap-2"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              Start Camera
            </button>
          )}
        </div>
      </div>

      {/* Manual Input */}
      <div className="card p-5">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">
          Manual QR Data Input
        </h3>
        <form onSubmit={handleManualSubmit} className="flex gap-3">
          <input
            type="text"
            value={manualInput}
            onChange={(e) => setManualInput(e.target.value)}
            className="input-field flex-1"
            placeholder="Paste QR data or JSON here..."
          />
          <button
            type="submit"
            disabled={loading || !manualInput.trim()}
            className="btn-primary whitespace-nowrap"
          >
            {loading ? "Scanning..." : "Scan"}
          </button>
        </form>
      </div>

      {/* Result */}
      {result && (
        <div
          className={`card p-5 border-2 ${result.success ? "border-green-400 dark:border-green-600" : "border-red-400 dark:border-red-600"}`}
        >
          <div className="flex items-center gap-3 mb-3">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center ${result.success ? "bg-green-100 dark:bg-green-900/30" : "bg-red-100 dark:bg-red-900/30"}`}
            >
              <svg
                className={`w-6 h-6 ${result.success ? "text-green-600" : "text-red-600"}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={result.success ? "M5 13l4 4L19 7" : "M6 18L18 6M6 6l12 12"}
                />
              </svg>
            </div>
            <div>
              <p
                className={`font-semibold ${result.success ? "text-green-700 dark:text-green-400" : "text-red-700 dark:text-red-400"}`}
              >
                {result.success ? "Check-in Successful!" : result.message}
              </p>
            </div>
          </div>
          {result.success && result.participant && (
            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 space-y-1.5">
              <p className="text-sm">
                <span className="text-slate-500">Name:</span>{" "}
                <strong className="text-slate-900 dark:text-white">
                  {result.participant.name}
                </strong>
              </p>
              <p className="text-sm">
                <span className="text-slate-500">Email:</span>{" "}
                <span className="text-slate-700 dark:text-slate-300">
                  {result.participant.email}
                </span>
              </p>
              {result.event && (
                <p className="text-sm">
                  <span className="text-slate-500">Event:</span>{" "}
                  <span className="text-slate-700 dark:text-slate-300">
                    {result.event.title}
                  </span>
                </p>
              )}
              {result.checkInTime && (
                <p className="text-sm">
                  <span className="text-slate-500">Time:</span>{" "}
                  <span className="text-slate-700 dark:text-slate-300">
                    {formatDateTime(result.checkInTime)}
                  </span>
                </p>
              )}
            </div>
          )}
          <button
            onClick={() => setResult(null)}
            className="btn-secondary mt-3 text-sm"
          >
            Scan Next
          </button>
        </div>
      )}
    </div>
  );
}

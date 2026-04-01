"use client";

import { useState } from "react";
import { useParams } from "next/navigation";

export default function ScanPage() {
  // Grab the unique car ID directly from the URL (e.g., /scan/12345)
  const params = useParams();
  const carId = params.carId; 

  // Track what state the page is in so we can show loading spinners or success messages
  const [status, setStatus] = useState("idle");

  const handleNotify = async () => {
    setStatus("loading");

    try {
      // We will build this exact API route in the next step to trigger Telegram
      const response = await fetch("/api/notify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ carId }),
      });

      if (!response.ok) {
        throw new Error("Failed to send notification");
      }

      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-900 p-6 text-white">
      <div className="max-w-md w-full text-center space-y-8 bg-gray-800 p-8 rounded-2xl shadow-2xl border border-gray-700">
        
        {/* IDLE STATE: Show the button */}
        {status === "idle" && (
          <>
            <div className="text-6xl mb-4">🚗</div>
            <h1 className="text-2xl font-bold">Excuse me!</h1>
            <p className="text-gray-400">
              Does this vehicle need to be moved? Tap the button below to instantly and anonymously alert the owner.
            </p>
            <button 
              onClick={handleNotify}
              className="w-full bg-red-600 text-white font-bold text-lg py-4 px-6 rounded-xl hover:bg-red-700 transition-colors shadow-lg shadow-red-500/30 mt-6"
            >
              🚨 Notify Owner
            </button>
          </>
        )}

        {/* LOADING STATE: Show a spinner */}
        {status === "loading" && (
          <div className="space-y-4 py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
            <p className="text-gray-400 font-medium">Alerting the owner...</p>
          </div>
        )}

        {/* SUCCESS STATE: Show confirmation */}
        {status === "success" && (
          <div className="space-y-4 py-8">
            <div className="text-6xl mb-4">✅</div>
            <h2 className="text-2xl font-bold text-green-400">Owner Notified!</h2>
            <p className="text-gray-300">
              A secure alert has been sent to the owner's phone. They should be here shortly. Thank you!
            </p>
          </div>
        )}

        {/* ERROR STATE: Show failure */}
        {status === "error" && (
          <div className="space-y-4 py-8">
            <div className="text-6xl mb-4">⚠️</div>
            <h2 className="text-xl font-bold text-red-400">Something went wrong</h2>
            <p className="text-gray-400">
              We couldn't reach the owner right now.
            </p>
            <button 
              onClick={() => setStatus("idle")}
              className="mt-4 text-gray-300 underline hover:text-white"
            >
              Try again
            </button>
          </div>
        )}

      </div>
    </main>
  );
}
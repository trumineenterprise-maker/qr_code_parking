"use client"; // Required because we use React state for the form

import { useState } from "react";
import QRCode from "react-qr-code";
import Link from "next/link";

export default function RegisterPage() {
  const [phone, setPhone] = useState("");
  const [plate, setPlate] = useState("");
  
  // We will store the unique QR URL here after they register
  const [qrUrl, setQrUrl] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault(); 

    // TODO: Later we will actually save 'phone' and 'plate' to your Supabase database here.
    
    // For right now, let's generate a fake database ID to test our QR visual logic!
    const uniqueCarId = crypto.randomUUID();

    // Construct the unique URL for this specific car.
    // window.location.origin gets your current domain (e.g., http://localhost:3000)
    const uniqueUrl = `${window.location.origin}/scan/${uniqueCarId}`;
    
    setQrUrl(uniqueUrl);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-6">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg">
        
        {/* If we don't have a QR URL yet, show the registration form */}
        {!qrUrl ? (
          <>
            <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">Register Vehicle</h1>
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  required 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3 text-gray-900"
                  placeholder="+91 234 567 8900"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">License Plate</label>
                <input 
                  type="text" 
                  required 
                  value={plate}
                  onChange={(e) => setPlate(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3 text-gray-900 uppercase"
                  placeholder="XX YY ZZZZ"
                />
              </div>

              <button 
                type="submit" 
                className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 mt-4 transition-colors"
              >
                Generate QR Code
              </button>
            </form>
            
            <div className="mt-4 text-center">
              <Link href="/" className="text-sm text-gray-500 hover:underline">
                Cancel and go back
              </Link>
            </div>
          </>
        ) : (
          /* If we DO have a QR URL, hide the form and show the QR code */
          <div className="text-center space-y-6">
            <h2 className="text-2xl font-bold text-green-600">Success!</h2>
            <p className="text-gray-600">Here is the unique QR code for your car. Print it and place it on your dashboard.</p>
            
            {/* The actual QR Code component */}
            <div className="flex justify-center bg-white p-4 border rounded-xl shadow-sm">
              <QRCode value={qrUrl} size={200} />
            </div>
            
            <p className="text-xs text-gray-400 break-all bg-gray-50 p-2 rounded border">
              Points to: <br/> <span className="text-blue-500">{qrUrl}</span>
            </p>

            <Link href="/" className="inline-block bg-gray-100 text-gray-700 font-semibold py-2 px-6 rounded-lg hover:bg-gray-200 mt-4 transition-colors">
              Back to Home
            </Link>
          </div>
        )}

      </div>
    </main>
  );
}
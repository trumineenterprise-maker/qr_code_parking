import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-6">
      <div className="max-w-md w-full text-center space-y-8 bg-white p-8 rounded-2xl shadow-lg">

        {/* Header Section */}
        <div>
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
            QR Car Alert 🚗
          </h1>
          <p className="mt-4 text-gray-500 text-lg">
            Protect your car. Keep your phone number private. Let people notify you instantly if you need to move your vehicle.
          </p>
        </div>

        {/* How it works Section */}
        <div className="text-left space-y-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
          <h2 className="font-semibold text-gray-700">How it works:</h2>
          <ol className="list-decimal list-inside text-gray-600 space-y-2 text-sm">
            <li>Register your car & phone number.</li>
            <li>Print your unique QR code sticker.</li>
            <li>Get Telegram alerts when someone scans it!</li>
          </ol>
        </div>

        {/* Call to Action */}
        <div className="pt-4">
          <Link
            href="/register"
            className="w-full inline-block bg-blue-600 text-white font-semibold py-3 px-6 rounded-xl hover:bg-blue-700 transition-colors shadow-md"
          >
            Register Your Car Now
          </Link>
        </div>

      </div>
    </main>
  );
}

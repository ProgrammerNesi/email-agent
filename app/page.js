"use client";

import { useState } from "react";

export default function Home() {
  const [emailText, setEmailText] = useState("");

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6">

      {/* Hero Section */}
      <div className="text-center max-w-3xl">
        <h1 className="text-5xl font-bold leading-tight">
          AI Email Action Agent
        </h1>

        <p className="mt-4 text-lg text-gray-400">
          We convert emails into actions, not just summaries.
        </p>
      </div>

      {/* Input Card */}
      <div className="mt-12 w-full max-w-3xl bg-gray-900 rounded-2xl shadow-lg p-8 border border-gray-800">

        <h2 className="text-xl font-semibold mb-4">
          Paste your email below
        </h2>

        <textarea
          value={emailText}
          onChange={(e) => setEmailText(e.target.value)}
          placeholder="Paste email content here..."
          className="w-full h-40 p-4 bg-black border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />

        <button
          className="mt-6 w-full bg-blue-600 hover:bg-blue-700 transition duration-200 py-3 rounded-lg font-medium"
        >
          Analyze Email
        </button>

      </div>

      {/* Footer */}
      <div className="mt-16 text-sm text-gray-500">
        Built with Next.js App Router
      </div>

    </main>
  );
}
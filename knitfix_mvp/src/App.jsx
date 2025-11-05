import React, { useState } from "react";
import "./index.css";

export default function App() {
  const [submitted, setSubmitted] = useState(false);
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/your-id";
  const WHATSAPP_LINK = "https://wa.me/31XXXXXXXXX";

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <h1 className="font-semibold text-xl">KnitFix</h1>
        <a href={WHATSAPP_LINK} className="bg-emerald-700 text-white px-4 py-2 rounded-2xl">
          WhatsApp
        </a>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-10">
        {!submitted ? (
          <form
            action={FORMSPREE_ENDPOINT}
            method="POST"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="bg-white p-6 rounded-3xl shadow-md border border-neutral-200 space-y-4"
          >
            <h2 className="text-xl font-semibold">Repair request / waitlist</h2>
            <input name="name" placeholder="Your name" className="w-full border rounded-xl p-2" />
            <input name="email" type="email" placeholder="you@mail.com" className="w-full border rounded-xl p-2" />
            <textarea name="message" rows="4" placeholder="Describe your knit issue" className="w-full border rounded-xl p-2"></textarea>
            <button type="submit" className="w-full bg-emerald-700 text-white py-2 rounded-2xl">Send request</button>
          </form>
        ) : (
          <p className="text-center text-emerald-700 font-semibold">Request received. We’ll reply within 24h!</p>
        )}
      </main>
    </div>
  );
}

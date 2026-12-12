import type { Route } from "./+types/ndisaccess";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "NDIS Access Hub | Therapy Sausages for Plan Participants" },
    {
      name: "description",
      content:
        "NDIS-friendly animal-assisted therapy with Therapy Sausages dachshunds. In-person and virtual options for participants, plan managers and support coordinators. Giving-first.",
    },
  ];
}

export default function NDISAccess() {
  const [done, setDone] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 bg-[#fdf6e3]/95 backdrop-blur border-b border-[#c45c26]/20">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-[#c45c26]">
            <span className="text-2xl">🐾</span> Therapy Sausages
          </Link>
          <Link to="/book" className="bg-[#c45c26] text-white px-4 py-2 rounded-full text-sm">Book Session</Link>
        </div>
      </header>

      <section className="hero-gradient text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="opacity-90 mb-3">New Online Element — NDIS Ready</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">NDIS Access Hub</h1>
          <p className="text-lg opacity-95">
            Dedicated pathway for NDIS participants. Animal-assisted regulation, emotional support and joy with the real Therapy Sausages pack. In-person on the Gold Coast/Noosa or virtual. We work with plan managers and coordinators. Portion of every booking supports broader dog welfare access.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Participant Enquiry</p>
              <p className="text-sm text-gray-700">Tell us your goals. We reply with options, pricing and how it fits your plan.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Plan Manager / Coordinator</p>
              <p className="text-sm text-gray-700">Invoices, evidence of outcomes, flexible scheduling. Proven for anxiety, trauma and daily regulation.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first model. Real dogs. Real results. From true to tremendous for participants and the pack.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-ndisaccess") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-ndisaccess", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Request NDIS Access</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name or organisation" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Send Enquiry</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">📋</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">Enquiry received</h3>
                <p className="text-gray-700 mb-4">We'll be in touch within 24 hours with next steps and options that fit your plan.</p>
                <Link to="/virtualpack" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Explore Virtual Options →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}

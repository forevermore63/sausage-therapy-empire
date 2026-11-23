import type { Route } from "./+types/packcircle";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "PackCircle | Exclusive Dachshund Therapy Membership | Therapy Sausages" },
    {
      name: "description",
      content:
        "PackCircle: monthly membership for exclusive pack updates, priority booking, virtual presence and healing insights. $39/month. $10 to dog welfare. From true to tremendous.",
    },
  ];
}

export default function PackCircle() {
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
          <Link to="/book" className="bg-[#c45c26] text-white px-4 py-2 rounded-full text-sm">Book Full Session</Link>
        </div>
      </header>

      <section className="hero-gradient text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="opacity-90 mb-3">Brand new online element — 24 November 2026</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">PackCircle</h1>
          <p className="text-lg opacity-95">
            The exclusive monthly circle for those who choose the pack. Priority booking for sessions, weekly virtual presence drops, private healing insights, and first access to new engines. $10 of every month supports dog welfare. The membership that compounds the dream while you live.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">PackCircle · $39/month</p>
              <p className="text-sm text-gray-700">Priority booking, weekly exclusive drops, virtual pack presence, member-only insights and early access to new forges. Cancel anytime.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first: $10 minimum to dog welfare each month. Built for the ones who feel the pull. Access opens immediately on hold.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-packcircle") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-packcircle", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Join PackCircle</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for circle access" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Claim PackCircle</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">🌀</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">PackCircle is open</h3>
                <p className="text-gray-700 mb-4">{name}, your first exclusive drop and priority path arrive within the hour. The circle holds you.</p>
                <Link to="/" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Back to Empire →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}

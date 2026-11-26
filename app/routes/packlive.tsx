import type { Route } from "./+types/packlive";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "PackLive | Virtual Live Presence with the Pack | Therapy Sausages" },
    {
      name: "description",
      content:
        "PackLive: weekly and monthly live virtual presence sessions with the Therapy Sausages dachshund pack. From $49/month. Real-time nervous-system safety. Giving-first. From true to tremendous.",
    },
  ];
}

export default function PackLive() {
  const [done, setDone] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tier, setTier] = useState("weekly");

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
          <p className="opacity-90 mb-3">Brand new online element — 27 November 2026</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">PackLive</h1>
          <p className="text-lg opacity-95">
            Live virtual presence with the pack, in real time. Weekly guided sessions, monthly deep immersions and on-demand replays. No travel. Real dachshund calm delivered through your screen. $12 of every month supports dog welfare and free places.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Weekly Presence · $49/month</p>
              <p className="text-sm text-gray-700">One live 45-min session per week + replay library. Cancel anytime.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Deep Immersion · $97/month</p>
              <p className="text-sm text-gray-700">Weekly live + monthly 90-min deep session + priority Q&A with the pack.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first. Perfect for NDIS participants, remote clients and anyone who needs the pack when travel is not possible. Access opens on hold.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-packlive") || "[]");
              held.push({ name, email, tier, at: new Date().toISOString() });
              localStorage.setItem("st-packlive", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Claim PackLive</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for session links" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <select className="w-full border rounded-xl px-4 py-3" value={tier} onChange={(e) => setTier(e.target.value)}>
                  <option value="weekly">Weekly Presence · $49/month</option>
                  <option value="deep">Deep Immersion · $97/month</option>
                </select>
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Enter PackLive</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">📺</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">PackLive is live for you</h3>
                <p className="text-gray-700 mb-4">{name}, your first session link and calendar arrive within the hour. The pack is waiting.</p>
                <Link to="/" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Back to Empire →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}

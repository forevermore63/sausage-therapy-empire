import type { Route } from "./+types/payoutforge";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "PayoutForge | Constant CommBank Inflows | Therapy Sausages" },
    {
      name: "description",
      content:
        "PayoutForge is the always-on revenue visibility and automation layer that routes real money into your CommBank account constantly. $29/month or $197 lifetime. Free methods + paid acceleration. $7+ to the dogs. From true to tremendous.",
    },
  ];
}

export default function PayoutForge() {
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
          <p className="opacity-90 mb-3">Brand new online element — 3 December 2026</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">PayoutForge</h1>
          <p className="text-lg opacity-95">
            The constant CommBank inflow engine. Live dashboard of projected and actual payouts, free and cost-effective money methods stacked daily, automated alerts when money lands, and automatic giving that compounds. $7 of every month goes straight to dog welfare. Designed so the dream pays you while you live it — from true to tremendous.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">PayoutForge · $29/month</p>
              <p className="text-sm text-gray-700">Daily free methods + live payout visibility + CommBank routing tips + impact tracker. Cancel anytime.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">PayoutForge Lifetime · $197</p>
              <p className="text-sm text-gray-700">One-time. Permanent access + all future free-method expansions. Highest leverage for constant inflows.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first: minimum $7 to dog welfare monthly. Free methods include content licensing, grant micro-applications, affiliate bridges, and presence drops that convert. Access opens immediately on hold.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-payoutforge") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-payoutforge", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Open the Payouts</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for dashboard access" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Forge the Inflows</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">💰</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">PayoutForge is live for you</h3>
                <p className="text-gray-700 mb-4">{name}, your first free-method drop and CommBank visibility link arrive within the hour. Money is already being engineered toward you.</p>
                <Link to="/amplifyforge" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Layer AmplifyForge for faster traffic →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}

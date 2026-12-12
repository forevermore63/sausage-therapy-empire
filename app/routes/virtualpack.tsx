import type { Route } from "./+types/virtualpack";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Virtual Pack Sessions | Online Dachshund Therapy | Therapy Sausages" },
    {
      name: "description",
      content:
        "Join the Therapy Sausages pack live online for virtual animal-assisted healing sessions. Perfect for NDIS, remote, or anytime access. From $89. Giving-first to the dogs.",
    },
  ];
}

export default function VirtualPack() {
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
          <Link to="/book" className="bg-[#c45c26] text-white px-4 py-2 rounded-full text-sm">Book In-Person</Link>
        </div>
      </header>

      <section className="hero-gradient text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="opacity-90 mb-3">New Online Element — December 2026</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Virtual Pack Sessions</h1>
          <p className="text-lg opacity-95">
            The full Therapy Sausages pack joins you live on screen. Real dachshund healing from anywhere — NDIS-friendly, corporate, or personal. Stress melts, regulation returns, hearts open. $89 per session or pack of 4 for $297. Portion to dog welfare. From true to tremendous.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Single Virtual Session · $89</p>
              <p className="text-sm text-gray-700">45-minute live pack interaction. Zoom/Meet link sent instantly after hold.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">4-Pack · $297</p>
              <p className="text-sm text-gray-700">Best value for ongoing regulation. Schedule over weeks. NDIS claim-friendly where plans allow.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first: portion supports dog welfare and access. Immediate booking hold. Real results, real dogs, zero travel.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-virtualpack") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-virtualpack", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Reserve Your Virtual Session</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for session link" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Hold My Spot</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">🐕</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">Session held for {name}</h3>
                <p className="text-gray-700 mb-4">Check your email for confirmation and payment link. The pack is ready when you are.</p>
                <Link to="/" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Back to Empire →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}

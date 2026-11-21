import type { Route } from "./+types/therapyforge";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "TherapyForge | Animal-Assisted Therapy Training | Therapy Sausages" },
    {
      name: "description",
      content:
        "TherapyForge is the professional training and certification path for animal-assisted therapy with dachshunds. High-value systems for therapists, NDIS providers and facilitators. $97/month or $997 lifetime. Giving-first.",
    },
  ];
}

export default function TherapyForge() {
  const [done, setDone] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tier, setTier] = useState("monthly");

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
          <p className="opacity-90 mb-3">Brand new online element — 22 November 2026</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">TherapyForge</h1>
          <p className="text-lg opacity-95">
            The professional path for animal-assisted therapy. Practical systems drawn from real Sausage Therapy work with the pack — for therapists, NDIS providers, facilitators and anyone building ethical dog-supported healing. Modules, worksheets, live-cohort options and certification pathway. Giving-first so more people can access the work.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">TherapyForge Monthly · $97/month</p>
              <p className="text-sm text-gray-700">Ongoing modules, updates and community. $24 to dog welfare.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">TherapyForge Lifetime · $997</p>
              <p className="text-sm text-gray-700">Full path + all future updates. $250 to dog welfare.</p>
            </div>
            <p className="text-sm text-gray-700">Designed for practitioners who want real, ethical systems rather than theory. Access opens on hold.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-therapyforge") || "[]");
              held.push({ name, email, tier, at: new Date().toISOString() });
              localStorage.setItem("st-therapyforge", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Enter TherapyForge</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for forge access" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <select className="w-full border rounded-xl px-4 py-3" value={tier} onChange={(e) => setTier(e.target.value)}>
                  <option value="monthly">Monthly $97</option>
                  <option value="lifetime">Lifetime $997</option>
                </select>
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Claim TherapyForge</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">🔥</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">TherapyForge is open</h3>
                <p className="text-gray-700 mb-4">{name}, your first module and systems pack arrive within the hour. The work multiplies.</p>
                <Link to="/" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Back to Empire →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}

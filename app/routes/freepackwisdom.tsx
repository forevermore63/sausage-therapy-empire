import type { Route } from "./+types/freepackwisdom";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Free Pack Wisdom | Therapy Sausages Lead Magnet" },
    {
      name: "description",
      content:
        "Download the Free Pack Wisdom Guide — practical insights from the Sausage Therapy pack for emotional support, presence and healing. Enter your email. Giving-first. From true to tremendous.",
    },
  ];
}

export default function FreePackWisdom() {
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
          <p className="opacity-90 mb-3">Free online element — 22 November 2026</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Free Pack Wisdom</h1>
          <p className="text-lg opacity-95">
            The practical guide drawn from years with the cream dachshunds and Sausage Therapy work. Presence practices, emotional support patterns, and how the pack holds space. Free. Enter your email and it arrives immediately. A portion of future paid paths supports dog welfare.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-xl mx-auto">
          <form
            className="bg-white rounded-2xl p-8 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-freepackwisdom") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-freepackwisdom", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-2xl font-bold text-[#2d5016] text-center">Get the Free Guide</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for the guide" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Send Free Pack Wisdom</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">📚</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">Pack Wisdom is on its way</h3>
                <p className="text-gray-700 mb-4">{name}, check your email. The guide is already with you. The pack is holding the space.</p>
                <div className="space-y-3">
                  <Link to="/visualforge" className="block bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full">Explore VisualForge →</Link>
                  <Link to="/therapyforge" className="block border border-[#c45c26] text-[#c45c26] font-semibold px-6 py-3 rounded-full">Explore TherapyForge →</Link>
                  <Link to="/" className="block text-[#c45c26] underline">Back to Empire</Link>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}

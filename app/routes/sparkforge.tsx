import type { Route } from "./+types/sparkforge";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "SparkForge | Daily Presence Spark | Therapy Sausages" },
    {
      name: "description",
      content:
        "SparkForge: free daily 7-minute presence sparks that convert into real healing, memberships and sponsorship. Streak engine for the nervous system. Giving-first. From true to tremendous.",
    },
  ];
}

export default function SparkForge() {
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
          <p className="opacity-90 mb-3">Brand new online element — 26 November 2026</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">SparkForge</h1>
          <p className="text-lg opacity-95">
            Free daily 7-minute presence sparks. No performance. Just the quiet quality of attention the pack gives. Build the streak. When you are ready, the spark becomes a session, a membership or a sponsorship that funds free places.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Today’s Spark</p>
              <p className="text-sm text-gray-700">Minute 1: Arrive. Feet on floor. Minute 2–3: Longer exhale. Minute 4–5: Hand on ribs or sternum. Minute 6: One true sentence. Minute 7: One real next step.</p>
            </div>
            <p className="text-sm text-gray-700">The spark is free on purpose. The paid layers (PackCircle, WisdomForge, sessions) exist so the pack and free places can keep existing. Join the streak list to receive the next drops.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-sparkforge") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-sparkforge", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Join the Spark Streak</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for daily sparks" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Start Sparking</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">✨</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">Spark is lit</h3>
                <p className="text-gray-700 mb-4">{name}, your first daily presence spark arrives within the hour. The streak begins now.</p>
                <Link to="/" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Back to Empire →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}

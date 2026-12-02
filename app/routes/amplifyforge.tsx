import type { Route } from "./+types/amplifyforge";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "AmplifyForge | Self-Promoting Empire Engine | Therapy Sausages" },
    {
      name: "description",
      content:
        "AmplifyForge is the self-promoting content and traffic engine that scales Therapy Sausages websites, apps and offers automatically. Free amplification paths + paid boost. $19/month or $147 lifetime. $5+ to the dogs. From true to tremendous.",
    },
  ];
}

export default function AmplifyForge() {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">AmplifyForge</h1>
          <p className="text-lg opacity-95">
            The self-promoting engine. Automated content drops, social amplification templates, website traffic multipliers, and referral loops that bring more hearts to the pack while you sleep. Free daily actions + paid accelerator. $5 of every month funds dog care and free therapy places. The dream grows louder and larger — from true to tremendous.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">AmplifyForge · $19/month</p>
              <p className="text-sm text-gray-700">Daily free promo actions + content templates + traffic dashboard. Cancel anytime.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">AmplifyForge Lifetime · $147</p>
              <p className="text-sm text-gray-700">Permanent access + all future amplification systems. Highest leverage for visibility.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first: $5 minimum to dog welfare. Free methods include UGC loops, shareable pack drops, SEO micro-content, and cross-promotion between empire sites. Access opens immediately on hold.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-amplifyforge") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-amplifyforge", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Amplify the Dream</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for amplification access" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Start Amplifying</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">📢</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">AmplifyForge is live for you</h3>
                <p className="text-gray-700 mb-4">{name}, your first free amplification template and traffic tracker arrive within the hour. The empire is already getting louder.</p>
                <Link to="/payoutforge" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Layer PayoutForge for constant money →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}

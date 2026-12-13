import type { Route } from "./ +types/stocksurge";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Stock Surge | Dachshund Visual Monetization | Therapy Sausages" },
    {
      name: "description",
      content:
        "Turn the Therapy Sausages pack and Forevermore Farm into constant CommBank inflows with free stock photography and video licensing. Guides, pipelines and dashboards. $19/month or $147 lifetime. Giving-first.",
    },
  ];
}

export default function StockSurge() {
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
          <p className="opacity-90 mb-3">New Online Element — Visual Wealth Surge</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Stock Surge</h1>
          <p className="text-lg opacity-95">
            The pack and the farm already create gold. Stock Surge turns every photo and video of the dachshunds, therapy sessions and Forevermore life into passive licensing income that lands in CommBank. Free and low-cost pipelines to top stock platforms. $19/month or $147 lifetime. $5+ to the dogs.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Monthly Surge · $19</p>
              <p className="text-sm text-gray-700">Live pipeline dashboard + weekly new uploads and keyword updates. Cancel anytime.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Lifetime · $147</p>
              <p className="text-sm text-gray-700">All current and future stock systems. Compound forever while the dogs live.</p>
            </div>
            <p className="text-sm text-gray-700">Exact methods we use: bulk tagging, platform selection, metadata that sells, and tracking which frames actually pay. Real deposits, zero hustle after setup.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-stocksurge") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-stocksurge", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Activate Stock Surge</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Start the Surge</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">📸</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">Stock Surge live for {name}</h3>
                <p className="text-gray-700 mb-4">Your first pipeline pack is ready. Frames begin earning into CommBank.</p>
                <Link to="/" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Back to Empire →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}

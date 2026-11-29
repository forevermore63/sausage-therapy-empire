import type { Route } from "./+types/home";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Therapy Sausages • Healing Hearts with Every Wag | Empire Platform" },
    {
      name: "description",
      content:
        "Real dachshund therapy • Gold Coast, Noosa & Forevermore Farm. From true to tremendous: TreasuryForge, SovereignForge, ResonanceForge and the full live empire. NDIS-friendly. Giving-first.",
    },
  ];
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 bg-[#fdf6e3]/95 backdrop-blur border-b border-[#c45c26]/20">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-[#c45c26]">
            <span className="text-2xl">🐾</span> Therapy Sausages
          </Link>
          <Link to="/book" className="bg-[#c45c26] text-white px-4 py-2 rounded-full text-sm">Book</Link>
        </div>
      </header>

      <section className="hero-gradient text-white py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Healing Hearts<br />with Every Wag</h1>
          <p className="text-xl opacity-95 mb-6">Led by Emily Blue Richards.<br />From true to tremendous: TreasuryForge, SovereignForge, ResonanceForge and the full live empire.<br />NDIS-friendly. Giving-first.</p>
          <div className="flex flex-wrap justify-center gap-4 text-lg font-semibold">
            <div>247+ Hearts Healed</div>
            <div>$18.4k Given Back to Dogs</div>
            <div>62 NDIS Sessions</div>
            <div>∞ Wags Delivered</div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-[#fdf6e3]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-[#2d5016] mb-10">Brand New — 30 November 2026 True to Tremendous</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow border border-[#c45c26]/10 text-center card-hover">
              <p className="text-4xl mb-3">💰</p>
              <h3 className="text-2xl font-bold text-[#c45c26]">TreasuryForge</h3>
              <p className="text-sm text-gray-700 my-2">Live perpetual revenue & CommBank payout dashboard. $47/month or $397 lifetime. $12+ to the dogs.</p>
              <Link to="/treasuryforge" className="inline-block bg-[#c45c26] text-white px-5 py-2 rounded-full text-sm font-semibold">Enter TreasuryForge →</Link>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow border border-[#c45c26]/10 text-center card-hover">
              <p className="text-4xl mb-3">👑</p>
              <h3 className="text-2xl font-bold text-[#c45c26]">SovereignForge</h3>
              <p className="text-sm text-gray-700 my-2">High-ticket 12-month empire operator pathway. From $2,997. $600+ to the dogs.</p>
              <Link to="/sovereignforge" className="inline-block bg-[#c45c26] text-white px-5 py-2 rounded-full text-sm font-semibold">Enter SovereignForge →</Link>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white rounded-2xl p-6 shadow border border-[#c45c26]/10 text-center card-hover">
              <p className="text-4xl mb-3">🎵</p>
              <h3 className="text-2xl font-bold text-[#c45c26]">ResonanceForge</h3>
              <p className="text-sm text-gray-700 my-2">Pack presence audio library. Lifetime from $147.</p>
              <Link to="/resonanceforge" className="inline-block bg-[#c45c26] text-white px-5 py-2 rounded-full text-sm font-semibold">Enter ResonanceForge →</Link>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow border border-[#c45c26]/10 text-center card-hover">
              <p className="text-4xl mb-3">🌍</p>
              <h3 className="text-2xl font-bold text-[#c45c26]">OrbitForge</h3>
              <p className="text-sm text-gray-700 my-2">Compounding presence membership. From $97/month.</p>
              <Link to="/orbitforge" className="inline-block bg-[#c45c26] text-white px-5 py-2 rounded-full text-sm font-semibold">Enter OrbitForge →</Link>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow border border-[#c45c26]/10 text-center card-hover">
              <p className="text-4xl mb-3">🔍</p>
              <h3 className="text-2xl font-bold text-[#c45c26]">DetectionForge</h3>
              <p className="text-sm text-gray-700 my-2">Mould & detection awareness academy. Lifetime from $297.</p>
              <Link to="/detectionforge" className="inline-block bg-[#c45c26] text-white px-5 py-2 rounded-full text-sm font-semibold">Enter DetectionForge →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 text-center">
        <Link to="/wisdomforge" className="text-[#c45c26] underline mx-3">WisdomForge</Link>
        <Link to="/ledgerforge" className="text-[#c45c26] underline mx-3">LedgerForge</Link>
        <Link to="/sparkforge" className="text-[#c45c26] underline mx-3">SparkForge</Link>
        <Link to="/packcircle" className="text-[#c45c26] underline mx-3">PackCircle</Link>
        <Link to="/retreatforge" className="text-[#c45c26] underline mx-3">RetreatForge</Link>
        <Link to="/merchforge" className="text-[#c45c26] underline mx-3">MerchForge</Link>
        <Link to="/book" className="text-[#c45c26] underline mx-3">Book a Session</Link>
        <Link to="/farm" className="text-[#c45c26] underline mx-3">Forevermore Farm</Link>
      </section>
    </div>
  );
}

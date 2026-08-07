import React from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-gray-800 font-sans selection:bg-[#556B42] selection:text-white">
      {/* ================= HEADER / NAVBAR ================= */}
      <header className="sticky top-0 z-50 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-[#EBE4D8] px-8 lg:px-16 h-24 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20 5C20 5 12 15 12 22C12 26.4183 15.5817 30 20 30C24.4183 30 28 26.4183 28 22C28 15 20 5 20 5Z"
              stroke="#B8945A"
              strokeWidth="1.5"
            />
            <path
              d="M12 22C12 22 5 20 5 15C5 10 12 10 12 10C12 10 12 15 12 22Z"
              stroke="#B8945A"
              strokeWidth="1.5"
            />
            <path
              d="M28 22C28 22 35 20 35 15C35 10 28 10 28 10C28 10 28 15 28 22Z"
              stroke="#B8945A"
              strokeWidth="1.5"
            />
          </svg>
          <div>
            <h1 className="text-2xl font-serif tracking-widest text-black">
              AURA
            </h1>
            <p className="text-[10px] uppercase tracking-wider text-gray-500 font-medium">
              AI Interior & Vastu Planner
            </p>
          </div>
        </div>

        {/* Navigation Links (Removed Pricing) */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a
            href="#home"
            className="text-[#556B42] font-semibold border-b-2 border-[#556B42] pb-1"
          >
            Home
          </a>
          <a href="#features" className="hover:text-[#556B42] transition">
            Features
          </a>
          <a href="#gallery" className="hover:text-[#556B42] transition">
            Design Gallery
          </a>
          <a href="#vastu" className="hover:text-[#556B42] transition">
            Vastu Wisdom
          </a>
          <a href="#about" className="hover:text-[#556B42] transition">
            About Us
          </a>
        </nav>

        {/* Action Button */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/login")}
            className="flex items-center gap-2 bg-[#556B42] hover:bg-[#4A5D34] text-white px-6 py-3 rounded-full text-sm font-medium transition shadow-lg shadow-[#556B42]/20"
          >
            <Sparkles size={16} /> Start Designing
          </button>
        </div>
      </header>

      {/* ================= HERO SECTION ================= */}
      <section className="relative px-8 lg:px-16 pt-12 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-8 z-10">
            <h1 className="text-5xl lg:text-7xl font-serif text-gray-900 leading-[1.1]">
              Design Beautiful Homes. <br />
              <span className="text-[#556B42] italic">Live Harmoniously.</span>
            </h1>

            <p className="text-lg text-gray-600 max-w-xl font-light leading-relaxed">
              AI Powered Interior Intelligence with Ancient Vastu Wisdom to
              balance aesthetics, energy, and comfort in your living spaces.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => navigate("/login")}
                className="flex items-center gap-3 bg-[#556B42] hover:bg-[#4A5D34] text-white px-8 py-4 rounded-xl text-base font-medium transition shadow-xl shadow-[#556B42]/20"
              >
                Start Designing <ArrowRight size={18} />
              </button>

              <button
                onClick={() => navigate("/login")}
                className="flex items-center gap-2 border border-[#D9D0BE] hover:border-[#556B42] text-gray-700 px-8 py-4 rounded-xl text-base font-medium transition bg-white/50 backdrop-blur-sm"
              >
                Explore Inspiration
              </button>
            </div>
          </div>

          {/* Right Hero Interior Imagery & Vastu Arch Frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto rounded-t-full overflow-hidden border-8 border-white shadow-2xl bg-amber-50 h-[500px] flex items-end justify-center">
              {/* Room Background Setup */}
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80"
                alt="Interior Living Room"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Floating Vastu / Aesthetic Niche Overlay card */}
              <div className="relative z-10 mb-8 bg-white/90 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/40 shadow-lg text-center">
                <p className="text-xs text-[#556B42] font-semibold tracking-wider uppercase">
                  Vastu Aligned Space
                </p>
                <p className="text-sm font-serif text-gray-900 mt-0.5">
                  North-East Energy Flow Optimized
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER CTA / REDIRECT BAR ================= */}
      <footer className="bg-white border-t border-[#EBE4D8] py-12 px-8 lg:px-16 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl font-serif text-gray-900">
            Ready to transform your living space?
          </h2>
          <p className="text-gray-500 text-sm">
            Join AURA today and start your AI interior design journey instantly.
          </p>
          <div className="pt-4 flex justify-center gap-4">
            <button
              onClick={() => navigate("/login")}
              className="bg-[#556B42] hover:bg-[#4A5D34] text-white px-8 py-3.5 rounded-xl font-medium transition shadow-md"
            >
              Get Started Now
            </button>
          </div>
          <p className="text-xs text-gray-400 pt-8">
            &copy; 2026 AURA Inc. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

import Link from "next/link";
import { useState, useEffect } from "react";

const rotating = [
  "Joint Pain Relief",
  "Non-Surgical Healing",
  "Root Cause Treatment",
  "Lasting Vitality",
];

export default function Hero() {
  const [idx, setIdx] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setInterval(() => {
      setShow(false);
      setTimeout(() => {
        setIdx((i) => (i + 1) % rotating.length);
        setShow(true);
      }, 350);
    }, 3000);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="home"
      className="relative hero-gradient min-h-screen flex items-center overflow-hidden"
    >
      {/* Background image overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=1600&q=80&auto=format&fit=crop"
          alt="Senior patient receiving caring Ayurvedic consultation"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 hero-gradient opacity-95" />
      </div>

      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-3xl translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl -translate-x-1/3" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#E8C046 1px,transparent 1px),linear-gradient(90deg,#E8C046 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 border border-gold-500/40 text-gold-400 text-xs font-bold px-4 py-2 rounded-full mb-8 uppercase tracking-widest bg-gold-500/5">
              <span className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-pulse" />
              Ayurveda Franchise · Warje, Pune
            </div>

            <h1 className="font-playfair text-5xl sm:text-6xl lg:text-7xl text-white font-bold leading-tight mb-2">
              Find Lasting
            </h1>
            <h1 className="font-playfair text-5xl sm:text-6xl lg:text-7xl text-gold-400 font-bold leading-tight mb-4">
              Relief From
            </h1>
            {/* Rotating word */}
            <div className="h-16 sm:h-20 flex items-center mb-6">
              <h1
                className={`font-playfair text-4xl sm:text-5xl lg:text-6xl text-white font-bold leading-tight transition-all duration-350 ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}`}
              >
                {rotating[idx]} 🌿
              </h1>
            </div>

            <p className="text-navy-100 text-lg leading-relaxed mb-4 max-w-xl">
              The <strong className="text-gold-400">non-surgical way.</strong>{" "}
              For 13+ years, we&apos;ve helped over 10 lakh people across
              Maharashtra rediscover pain-free living — uniting modern research
              with the deep wisdom of Ayurveda.
            </p>
            <p className="text-navy-200 text-sm leading-relaxed mb-10 max-w-lg">
              At our Warje, Pune clinic, 5,000+ patients find relief each month
              through personalized SRDP treatments that cleanse, strengthen, and
              regenerate from within.
            </p>

            {/* Key pills */}
            <div className="flex flex-wrap gap-2 mb-10">
              {[
                "✅ No Surgery",
                "✅ No Side Effects",
                "✅ Root Cause Focus",
                "✅ 98% Satisfaction",
              ].map((p) => (
                <span
                  key={p}
                  className="text-xs bg-white/10 border border-white/20 text-white font-medium px-3 py-1.5 rounded-full"
                >
                  {p}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="#contact"
                className="gold-gradient text-navy-900 font-black px-8 py-4 rounded-xl transition-all hover:scale-105 hover:shadow-xl hover:shadow-gold-500/30 text-sm tracking-wide"
              >
                📅 Book Free Consultation
              </Link>
              <Link
                href="#srdp"
                className="border border-white/25 hover:border-gold-500/50 text-white hover:text-gold-400 font-semibold px-8 py-4 rounded-xl transition-all text-sm"
              >
                Our SRDP Method →
              </Link>
            </div>
          </div>

          {/* Right — photo + floating info card */}
          <div className="hidden lg:block relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/40">
              <img
                src="https://img.freepik.com/premium-photo/doctor-with-stethoscope-holding-disabled-senior-woman-radiography-wheelchair-while-talking-with-her-hospital-waiting-area-patient-asking-about-his-appoitment-clinic-reception_482257-6230.jpg"
                alt="Ayurvedic herbal therapy and natural treatment"
                className="w-full h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/10 to-transparent" />

              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <div className="text-gold-400 font-bold text-xs uppercase tracking-widest mb-2">
                  Natural Healing
                </div>
                <h3 className="text-white font-playfair font-bold text-2xl mb-2">
                  Pure Ayurvedic Therapies
                </h3>
                <p className="text-navy-100 text-sm">
                  In-house dispensary · 100% natural · Zero side effects
                </p>
              </div>
            </div>

            {/* Floating stat cards */}
            <div className="absolute -top-6 -left-6 bg-white rounded-2xl p-4 shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="text-3xl">⭐</div>
                <div>
                  <div className="text-navy-800 font-black text-lg">
                    4.9 / 5
                  </div>
                  <div className="text-gray-400 text-xs">Patient Rating</div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 gold-gradient rounded-2xl p-4 shadow-2xl shadow-gold-500/30">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-green-700 rounded-full animate-pulse" />
                <span className="text-navy-900 text-xs font-black">
                  CLINIC OPEN
                </span>
              </div>
              <div className="text-navy-800 text-xs mt-1">
                Walk-ins welcome today
              </div>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-16 pt-10 border-t border-white/10">
          {[
            ["10+", "Lakh", "Happy Patients"],
            ["13+", "Years", "Experience"],
            ["85+", "", "Therapists"],
            ["98%", "", "Satisfaction Rate"],
          ].map(([big, sup, label]) => (
            <div key={label} className="text-center">
              <div className="text-gold-400 font-black text-3xl sm:text-4xl leading-none">
                {big}
                <span className="text-lg">{sup}</span>
              </div>
              <div className="text-navy-200 text-xs sm:text-sm mt-1.5">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 60L1440 60L1440 30C1200 60 960 0 720 0C480 0 240 60 0 30L0 60Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}

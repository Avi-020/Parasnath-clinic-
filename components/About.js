export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section label */}
        <div className="text-center mb-16">
          <span className="text-gold-500 font-bold text-xs uppercase tracking-[0.3em] mb-3 block">About Us</span>
          <h2 className="font-playfair text-4xl sm:text-5xl text-navy-800 font-bold mb-4">
            About <span className="text-gold-500">Parasnath Clinic</span>
          </h2>
          <div className="w-16 h-1 gold-gradient mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — quote + highlights */}
          <div>
            {/* Pull quote */}
            <div className="relative bg-navy-900 rounded-3xl p-8 mb-8 shadow-xl">
              <div className="text-gold-400 text-6xl font-playfair leading-none absolute top-4 left-6 opacity-40">"</div>
              <p className="text-navy-100 text-lg leading-relaxed relative z-10 pt-4 font-playfair italic">
                Imagine freedom from joint pain, rediscovered naturally. For 13 years, we&apos;ve helped over 10 lakh people in Maharashtra do just that — by uniting modern research with the deep wisdom of Ayurveda.
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center text-lg">🌿</div>
                <div>
                  <div className="text-white font-bold text-sm">Parasnath Clinic</div>
                  <div className="text-gold-400 text-xs">Warje, Pune · Est. 2011</div>
                </div>
              </div>
            </div>

            <p className="text-gray-500 text-lg leading-relaxed mb-6">
              At our Warje clinic, we specialize in customized treatments that cleanse and rejuvenate your body from within — targeting the true source of your discomfort to restore lasting vitality.
            </p>

            <div className="flex flex-col gap-4">
              {[
                ['🚫', 'No Surgery, Just Science & Tradition', 'Safe, proven Ayurvedic protocols backed by modern orthopedic research.'],
                ['🎯', 'Care Built Around You',              'Every treatment plan is unique to your body constitution and condition.'],
                ['🧠', 'Healing the Whole Person',          'We treat the root cause — not just the symptom.'],
              ].map(([icon, title, desc]) => (
                <div key={title} className="flex gap-4 p-4 bg-navy-50/50 border border-navy-100/50 rounded-xl">
                  <span className="text-2xl flex-shrink-0">{icon}</span>
                  <div>
                    <div className="font-bold text-navy-800 text-sm">{title}</div>
                    <div className="text-gray-500 text-xs mt-0.5 leading-relaxed">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — image + cards */}
          <div>
            {/* Clinic photo */}
            <div className="relative rounded-2xl overflow-hidden mb-4 shadow-lg h-56">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80&auto=format&fit=crop"
                alt="Parasnath Clinic Warje reception and waiting area"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <div className="font-bold text-sm">Our Clinic Reception</div>
                <div className="text-gold-400 text-xs">Warje, Pune</div>
              </div>
            </div>

            {/* Two pillars */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              {[
                { icon: '🕉️', title: 'Holistic Approach', desc: 'Ayurveda considers the whole person — body, mind, and spirit — in diagnosis and treatment.' },
                { icon: '🛡️', title: 'Focus on Prevention', desc: 'Guidance on diet, lifestyle and maintenance to prevent disease and sustain health.' },
              ].map(item => (
                <div key={item.title} className="bg-navy-900 rounded-2xl p-6 text-white">
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <h3 className="font-bold text-gold-400 text-sm mb-2">{item.title}</h3>
                  <p className="text-navy-200 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              {[
                ['10+', 'Lakh Patients'],
                ['13+', 'Years Experience'],
                ['85+', 'Therapists'],
              ].map(([n, l]) => (
                <div key={l} className="gold-gradient rounded-2xl p-5 text-center shadow-lg shadow-gold-500/20">
                  <div className="text-navy-900 font-black text-2xl">{n}</div>
                  <div className="text-navy-800 text-xs font-semibold mt-0.5">{l}</div>
                </div>
              ))}
            </div>

            {/* Franchise note */}
            <div className="border-2 border-gold-400/40 bg-gold-500/5 rounded-2xl p-5 flex items-start gap-4">
              <span className="text-3xl">🏢</span>
              <div>
                <div className="font-black text-navy-800 text-sm mb-1">Parasnath Speciality Clinics Network</div>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Our Warje, Pune branch is part of India&apos;s top Ayurveda network for non-surgical treatment and bone wellness — trusted across Maharashtra, Gujarat & Uttar Pradesh.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

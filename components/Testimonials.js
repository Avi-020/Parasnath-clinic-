const reviews = [
  {
    name: 'Ramesh Patil',
    from: 'Warje, Pune',
    avatar: '👨',
    condition: 'Knee Pain (Arthritis)',
    stars: 5,
    text: 'After years of knee pain and being told surgery was the only option, Parasnath Clinic Warje changed everything. Within 3 months of SRDP treatment I am walking pain-free. Truly life-changing.',
  },
  {
    name: 'Sunita Deshmukh',
    from: 'Kothrud, Pune',
    avatar: '👩',
    condition: 'Frozen Shoulder',
    stars: 5,
    text: 'I could barely raise my arm. The doctors here did a full root cause analysis and gave me a personalized plan. My shoulder mobility is completely restored without any surgery or steroids.',
  },
  {
    name: 'Suresh Mahajan',
    from: 'Sinhagad Road, Pune',
    avatar: '🧓',
    condition: 'Sciatica & Spine',
    stars: 5,
    text: 'I had severe sciatica for 2 years. Parasnath Clinic\'s SRDP method addressed the root cause — disc pressure and inflammation. I am back to my normal life. The medicines are 100% natural and pure.',
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="text-gold-500 font-bold text-xs uppercase tracking-[0.3em] mb-3 block">Patient Stories</span>
          <h2 className="font-playfair text-4xl sm:text-5xl text-navy-800 font-bold mb-4">
            Real People,<br /><span className="text-gold-500">Real Relief</span>
          </h2>
          <div className="w-16 h-1 gold-gradient mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {reviews.map(r => (
            <div key={r.name}
              className="bg-navy-50/40 border border-navy-100/60 hover:border-gold-400/40 rounded-3xl p-8 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-gold-500/10">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: r.stars }).map((_, i) => (
                  <span key={i} className="text-gold-400">★</span>
                ))}
              </div>

              {/* Condition tag */}
              <div className="inline-block bg-gold-500/10 text-gold-600 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                🌿 {r.condition}
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-6 italic font-playfair">
                &ldquo;{r.text}&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-5 border-t border-gray-100">
                <div className="text-3xl">{r.avatar}</div>
                <div>
                  <div className="font-black text-navy-800 text-sm">{r.name}</div>
                  <div className="text-gray-400 text-xs">{r.from}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            ['10+', 'Lakh', 'Patients Treated', '🧑‍🤝‍🧑'],
            ['98%', '', 'Satisfaction Rate', '⭐'],
            ['13+', 'Yrs', 'Clinical Experience', '🏥'],
            ['0', '', 'Surgical Procedures', '✅'],
          ].map(([big, sup, label, icon]) => (
            <div key={label} className="navy-gradient rounded-2xl p-6 text-center">
              <div className="text-2xl mb-2">{icon}</div>
              <div className="text-gold-400 font-black text-2xl mb-1">
                {big}<span className="text-base">{sup}</span>
              </div>
              <div className="text-navy-200 text-xs leading-tight">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

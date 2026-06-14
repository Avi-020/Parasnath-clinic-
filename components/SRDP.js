const steps = [
  {
    num: '01',
    icon: '🔵',
    title: 'Purify & Detoxify',
    color: 'border-blue-400',
    accent: 'text-blue-500',
    bg: 'bg-blue-50',
    desc: 'Therapies to eliminate accumulated toxins (Ama), reduce systemic inflammation, and prepare the body for deep healing. This foundational step ensures treatments penetrate effectively.',
  },
  {
    num: '02',
    icon: '🟡',
    title: 'Strengthen & Support',
    color: 'border-gold-400',
    accent: 'text-gold-500',
    bg: 'bg-yellow-50',
    desc: 'Targeted therapies to fortify joint tissues, strengthen surrounding muscles, and reinforce musculoskeletal structure — building a resilient foundation for recovery.',
  },
  {
    num: '03',
    icon: '🟢',
    title: 'Correct & Resolve',
    color: 'border-green-400',
    accent: 'text-green-600',
    bg: 'bg-green-50',
    desc: 'Advanced, personalized herbal formulations combining Ayurvedic wisdom with modern science to correct metabolism, balance the immune system, and eliminate the root cause of pain.',
  },
  {
    num: '04',
    icon: '⭐',
    title: 'Regenerate & Restore',
    color: 'border-orange-400',
    accent: 'text-orange-500',
    bg: 'bg-orange-50',
    desc: 'Specialized therapies and Rasayana medications to promote tissue regeneration, restore cartilage health, improve joint lubrication, and achieve full, lasting vitality.',
  },
]

export default function SRDP() {
  return (
    <section id="srdp" className="py-24 bg-navy-900 relative overflow-hidden">

      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gold-500/5 rounded-full blur-2xl -translate-x-1/2 translate-y-1/2" />
        <div className="absolute inset-0 opacity-[0.025]"
          style={{ backgroundImage: 'radial-gradient(circle, #E8C046 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center mb-6">
          <span className="text-gold-400 font-bold text-xs uppercase tracking-[0.3em] mb-3 block">Our Proprietary Method</span>
          <h2 className="font-playfair text-4xl sm:text-5xl text-white font-bold mb-4">
            The <span className="text-gold-400">SRDP Method</span>
          </h2>
          <div className="w-16 h-1 gold-gradient mx-auto rounded-full mb-6" />
          <p className="text-navy-200 text-lg max-w-3xl mx-auto leading-relaxed">
            Our <strong className="text-gold-400">Scientific Reversal and Detox Process (SRDP)</strong> is a masterpiece of natural therapy — a proven 4-stage protocol that goes beyond symptom relief to deliver complete, lasting healing.
          </p>
        </div>

        {/* Beyond standard label */}
        <div className="flex justify-center mb-14">
          <div className="bg-gold-500/10 border border-gold-500/30 rounded-full px-6 py-2 text-gold-400 text-sm font-semibold">
            ✦ Beyond the Standard Ayurvedic Clinic — The SRDP Revolution ✦
          </div>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {steps.map((s, i) => (
            <div key={s.title}
              className={`relative bg-white/5 border ${s.color} border-opacity-30 hover:border-opacity-80 rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-gold-500/10 group`}>
              {/* Step number */}
              <div className={`absolute top-5 right-5 text-xs font-black ${s.accent} opacity-30 group-hover:opacity-70 transition-opacity text-2xl`}>
                {s.num}
              </div>

              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className={`font-black text-lg text-white mb-3 group-hover:${s.accent} transition-colors`}>{s.title}</h3>
              <p className="text-navy-200 text-sm leading-relaxed">{s.desc}</p>

              {/* Connector arrow (not last) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-gold-500/40 text-xl z-10">›</div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="bg-white/5 border border-gold-500/20 rounded-3xl p-8 text-center">
          <h3 className="font-playfair text-2xl text-white font-bold mb-2">
            Advanced, Non-Surgical Healing for Joints & Pain
          </h3>
          <p className="text-navy-200 mb-6 max-w-xl mx-auto text-sm">
            Your personalized path to recovery, combining detoxification, strengthening, and regeneration.
          </p>
          <a href="#contact"
            className="inline-block gold-gradient text-navy-900 font-black px-10 py-4 rounded-xl hover:scale-105 transition-all hover:shadow-xl hover:shadow-gold-500/30 text-sm tracking-wide">
            📅 Book an Appointment
          </a>
        </div>
      </div>
    </section>
  )
}

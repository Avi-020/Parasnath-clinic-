const reasons = [
  {
    icon: '🔬',
    title: 'Modern Science Meets Ayurveda',
    desc: 'Our advanced SRDP uniquely bridges Ayurvedic wisdom with modern orthopedic science — targeting pain at its origin, not just masking symptoms.',
  },
  {
    icon: '👨‍⚕️',
    title: 'World-Renowned Doctors',
    desc: 'Expert guidance from clinicians with 13+ years of specialization in non-surgical orthopedic and joint care using Ayurvedic protocols.',
  },
  {
    icon: '🌿',
    title: 'In-House Pure Medicines',
    desc: 'Our treatments are empowered by pure, potent medicines from our own in-house dispensary — ensuring quality, authenticity, and efficacy you can trust.',
  },
  {
    icon: '🎯',
    title: 'Truly Personalized Care',
    desc: 'Every treatment plan begins with a Root Cause Analysis of your unique body constitution (Prakriti), ensuring care aligned perfectly with your needs.',
  },
  {
    icon: '✅',
    title: '98% Patient Satisfaction',
    desc: 'Our track record speaks for itself — 10 lakh+ patients across Maharashtra have experienced lasting relief through our proven protocols.',
  },
  {
    icon: '🤝',
    title: 'Holistic Wellness Partner',
    desc: 'We are more than a clinic — a long-term partner dedicated to restoring your mobility, vitality, and quality of life through natural, side-effect-free care.',
  },
]

export default function WhyUs() {
  return (
    <section id="whyus" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="text-gold-500 font-bold text-xs uppercase tracking-[0.3em] mb-3 block">Why Choose Us</span>
          <h2 className="font-playfair text-4xl sm:text-5xl text-navy-800 font-bold mb-4">
            The Proven, Non-Surgical Path<br />
            to <span className="text-gold-500">Orthopedic Wellness</span>
          </h2>
          <div className="w-16 h-1 gold-gradient mx-auto rounded-full mb-6" />
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            At Parasnath Clinic Warje, we provide a specialized alternative for orthopedic and chronic joint conditions — backed by science, rooted in tradition.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {reasons.map((r) => (
            <div key={r.title}
              className="group relative bg-navy-50/40 hover:bg-navy-900 border border-navy-100/60 hover:border-gold-500/30 rounded-3xl p-8 transition-all duration-400 hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy-900/20">
              <div className="w-14 h-14 navy-gradient rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:gold-gradient transition-all shadow-md">
                {r.icon}
              </div>
              <h3 className="font-black text-navy-800 group-hover:text-gold-400 text-lg mb-3 transition-colors">{r.title}</h3>
              <p className="text-gray-500 group-hover:text-navy-200 text-sm leading-relaxed transition-colors">{r.desc}</p>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div className="navy-gradient rounded-3xl p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            ['10+', 'Lakh', 'Happy Patients'],
            ['13+', 'Years', 'Experience'],
            ['85+', '', 'Therapists'],
            ['98%', '', 'Satisfaction Rate'],
          ].map(([big, sup, label]) => (
            <div key={label}>
              <div className="text-gold-400 font-black text-3xl mb-1">
                {big}<span className="text-xl">{sup}</span>
              </div>
              <div className="text-navy-200 text-sm">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

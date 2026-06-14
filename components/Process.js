const steps = [
  {
    num: '01',
    icon: '📅',
    title: 'Make Appointment',
    desc: 'Book your consultation in advance by choosing your preferred service and date. Our team will confirm your slot within 2 hours.',
  },
  {
    num: '02',
    icon: '👨‍⚕️',
    title: 'Consultation',
    desc: 'A thorough consultation with our Ayurveda specialist, including Root Cause Analysis of your body constitution (Prakriti) and detailed medical history review.',
  },
  {
    num: '03',
    icon: '📋',
    title: 'Treatment Planning',
    desc: 'Our practitioner creates a fully personalized SRDP treatment plan — tailored to your condition, body type, and health goals for targeted, lasting results.',
  },
  {
    num: '04',
    icon: '🌟',
    title: 'Treatment & Maintenance',
    desc: 'Begin your healing journey with regular visits. Progress is continuously assessed and treatment is adjusted to ensure optimal recovery and long-term vitality.',
  },
]

export default function Process() {
  return (
    <section id="process" className="py-24 bg-cream relative overflow-hidden">

      {/* Decorative */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-navy-600/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="text-center mb-16">
          <span className="text-gold-500 font-bold text-xs uppercase tracking-[0.3em] mb-3 block">How It Works</span>
          <h2 className="font-playfair text-4xl sm:text-5xl text-navy-800 font-bold mb-4">
            A Healing Journey,<br /><span className="text-gold-500">Uniquely Yours</span>
          </h2>
          <div className="w-16 h-1 gold-gradient mx-auto rounded-full mb-6" />
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            At Parasnath Clinic, your path to wellness begins with you. We practice a truly personalized approach — because no two individuals are the same.
          </p>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((s, i) => (
            <div key={s.title} className="relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-full w-full h-px border-t-2 border-dashed border-gold-400/30 z-0" style={{ width: 'calc(100% - 80px)', left: '80px' }} />
              )}

              <div className="bg-white border border-gray-100 hover:border-gold-400/40 rounded-3xl p-7 shadow-sm hover:shadow-xl hover:shadow-gold-500/10 transition-all duration-300 hover:-translate-y-1 relative z-10">
                {/* Step circle */}
                <div className="w-16 h-16 navy-gradient rounded-2xl flex items-center justify-center text-2xl mb-5 shadow-lg shadow-navy-900/20">
                  {s.icon}
                </div>

                {/* Number */}
                <div className="absolute top-5 right-5 text-gold-400/20 font-black text-4xl leading-none">{s.num}</div>

                <h3 className="font-black text-navy-800 text-lg mb-3">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="navy-gradient rounded-3xl p-10 text-center shadow-2xl">
          <div className="text-5xl mb-4">🌿</div>
          <h3 className="font-playfair text-3xl text-white font-bold mb-3">
            Parasnath Speciality Clinics
          </h3>
          <p className="text-navy-200 mb-2 max-w-xl mx-auto">
            The top Ayurveda Centre in India for non-surgical treatment and bone wellness.
          </p>
          <p className="text-gold-400 font-semibold text-sm mb-8">
            Mumbai · Pune · Maharashtra · Gujarat · Uttar Pradesh
          </p>
          <a href="#contact"
            className="inline-block gold-gradient text-navy-900 font-black px-10 py-4 rounded-xl hover:scale-105 transition-all hover:shadow-xl hover:shadow-gold-500/30 text-sm tracking-wide">
            📅 Take the First Step Towards Pain-Free Living
          </a>
        </div>
      </div>
    </section>
  )
}

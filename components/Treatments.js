const treatments = [
  {
    icon: '🎾',
    name: 'Tennis Elbow',
    desc: 'We go beyond temporary relief to treat the root cause of repetitive strain. Our therapies reduce inflammation, strengthen forearm muscles, and promote tendon healing — restoring grip strength and function naturally.',
  },
  {
    icon: '🦾',
    name: 'Frozen Shoulder',
    desc: 'Our phased approach gently releases stiffness, reduces pain, and restores full range of motion. Treatment focuses on reducing inflammation, loosening the joint capsule, and strengthening shoulder muscles.',
  },
  {
    icon: '🩸',
    name: 'Gout',
    desc: 'We address the metabolic root of gout by purifying the blood, balancing uric acid levels, and supporting kidney function through customized herbal formulations and anti-inflammatory detox therapies.',
  },
  {
    icon: '🦴',
    name: 'Spine Disorders',
    desc: 'From disc issues to nerve pain (Sciatica, Arthritis), our holistic protocols combine targeted detox, spinal strengthening, nerve-calming treatments, and posture correction to relieve pressure and restore spinal health.',
  },
  {
    icon: '🦵',
    name: 'Knee Pain',
    desc: 'Whether from arthritis, injury, or wear-and-tear, we focus on reducing swelling, strengthening supporting muscles, improving joint lubrication, and regenerating cartilage for pain-free movement.',
  },
  {
    icon: '🔥',
    name: 'Rheumatism & Arthritis',
    desc: 'Our treatment aims to calm systemic inflammation, correct immune response, and protect joints from degeneration using potent anti-inflammatory herbs, detoxification, and rejuvenation therapies.',
  },
  {
    icon: '🤲',
    name: 'Carpal Tunnel Syndrome',
    desc: 'We relieve nerve compression through specialized treatments that reduce swelling in the wrist, improve nerve function, and strengthen surrounding tissues — all without surgery.',
  },
  {
    icon: '💪',
    name: 'Muscle & Ligament Issues',
    desc: 'Targeted Ayurvedic therapies to heal strained muscles and ligaments, restore flexibility, and prevent recurring injuries through deep tissue rejuvenation and strengthening protocols.',
  },
]

export default function Treatments() {
  return (
    <section id="treatments" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="text-gold-500 font-bold text-xs uppercase tracking-[0.3em] mb-3 block">Specialized Care</span>
          <h2 className="font-playfair text-4xl sm:text-5xl text-navy-800 font-bold mb-4">
            Our <span className="text-gold-500">Treatments</span>
          </h2>
          <div className="w-16 h-1 gold-gradient mx-auto rounded-full mb-6" />
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            At Parasnath Clinic Warje, we don&apos;t just treat pain — we heal its specific cause using our advanced SRDP protocol, tailored to your unique condition.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {treatments.map((t) => (
            <div key={t.name}
              className="group bg-white hover:bg-navy-900 border border-gray-100 hover:border-gold-500/30 rounded-3xl p-7 transition-all duration-400 hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy-900/20 cursor-pointer">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{t.icon}</div>
              <h3 className="font-black text-navy-800 group-hover:text-gold-400 text-lg mb-3 transition-colors">{t.name}</h3>
              <p className="text-gray-500 group-hover:text-navy-200 text-sm leading-relaxed transition-colors">{t.desc}</p>

              <div className="mt-5 pt-5 border-t border-gray-100 group-hover:border-white/10 transition-colors">
                <span className="text-xs font-bold text-navy-600 group-hover:text-gold-400 transition-colors flex items-center gap-1">
                  Learn More <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-navy-900 text-white rounded-full px-6 py-3 text-sm font-medium">
            <span className="text-gold-400">🌿</span>
            All treatments are 100% natural · No surgery · No side effects
          </div>
        </div>
      </div>
    </section>
  )
}

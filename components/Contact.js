import { useState } from 'react'

const conditions = [
  'Knee Pain', 'Frozen Shoulder', 'Tennis Elbow', 'Spine / Sciatica',
  'Rheumatism / Arthritis', 'Gout', 'Carpal Tunnel', 'Other',
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', condition: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 5000)
    setForm({ name: '', phone: '', condition: '', message: '' })
  }

  return (
    <section id="contact" className="py-24 bg-navy-900 relative overflow-hidden">

      {/* BG decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-[0.025]"
          style={{ backgroundImage: 'radial-gradient(circle, #E8C046 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="text-center mb-16">
          <span className="text-gold-400 font-bold text-xs uppercase tracking-[0.3em] mb-3 block">Get In Touch</span>
          <h2 className="font-playfair text-4xl sm:text-5xl text-white font-bold mb-4">
            Take the First Step Towards<br />
            <span className="text-gold-400">Pain-Free Living</span>
          </h2>
          <div className="w-16 h-1 gold-gradient mx-auto rounded-full mb-6" />
          <p className="text-navy-200 text-lg max-w-xl mx-auto">
            Are you ready to leave discomfort behind? Contact us today to schedule your free consultation and begin your journey to lasting relief.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Left — info */}
          <div>
            <div className="space-y-5 mb-10">
              {[
                ['📞', 'Phone / WhatsApp', '+91-9082400043', 'Call or WhatsApp for appointments'],
                ['📍', 'Clinic Address',   'Warje, Pune, Maharashtra', 'Near Warje Bridge, Pune'],
                ['🕐', 'Clinic Timings',  'Monday – Saturday', '9:00 AM – 7:00 PM'],
                ['🌿', 'Part of Network', 'Parasnath Speciality Clinics', 'Maharashtra · Gujarat · Uttar Pradesh'],
              ].map(([icon, label, val, sub]) => (
                <div key={label} className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-2xl p-5">
                  <div className="w-11 h-11 gold-gradient rounded-xl flex items-center justify-center text-xl flex-shrink-0 shadow-md">
                    {icon}
                  </div>
                  <div>
                    <div className="text-gold-400 text-xs font-bold uppercase tracking-wider mb-0.5">{label}</div>
                    <div className="text-white font-bold text-sm">{val}</div>
                    <div className="text-navy-300 text-xs mt-0.5">{sub}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Commitment block */}
            <div className="bg-white/5 border border-gold-500/20 rounded-2xl p-6">
              <h3 className="font-playfair text-white font-bold text-xl mb-4">Our Promise to You</h3>
              <div className="space-y-3">
                {[
                  'Free first consultation — no obligation',
                  'Personalized treatment plan, not generic protocols',
                  'Pure, in-house Ayurvedic medicines',
                  '100% natural · Zero surgery · Zero side effects',
                ].map(p => (
                  <div key={p} className="flex items-start gap-2 text-sm text-navy-200">
                    <span className="text-gold-400 mt-0.5">✦</span> {p}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="bg-white rounded-3xl p-8 shadow-2xl shadow-black/30">
            <h3 className="font-playfair text-navy-800 font-bold text-2xl mb-2">Book an Appointment</h3>
            <p className="text-gray-400 text-sm mb-7">Fill the form below — we&apos;ll call you within 2 hours to confirm.</p>

            {sent ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                <div className="text-5xl mb-3">🙏</div>
                <div className="text-green-700 font-black text-lg mb-1">Appointment Request Sent!</div>
                <div className="text-gray-500 text-sm">Our team will call you within 2 hours to confirm your slot.</div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {[
                  { key: 'name',  label: 'Full Name',     type: 'text', placeholder: 'Your full name' },
                  { key: 'phone', label: 'Phone Number',  type: 'tel',  placeholder: '+91 98765 43210' },
                ].map(f => (
                  <div key={f.key}>
                    <label className="block text-navy-700 text-xs font-bold uppercase tracking-wider mb-2">{f.label}</label>
                    <input
                      type={f.type}
                      placeholder={f.placeholder}
                      value={form[f.key]}
                      onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                      required
                      className="w-full border border-gray-200 focus:border-navy-600 bg-gray-50 focus:bg-white text-gray-800 placeholder-gray-400 rounded-xl px-4 py-3 text-sm transition-colors"
                    />
                  </div>
                ))}

                {/* Condition dropdown */}
                <div>
                  <label className="block text-navy-700 text-xs font-bold uppercase tracking-wider mb-2">Your Condition</label>
                  <select
                    value={form.condition}
                    onChange={e => setForm(p => ({ ...p, condition: e.target.value }))}
                    required
                    className="w-full border border-gray-200 focus:border-navy-600 bg-gray-50 text-gray-800 rounded-xl px-4 py-3 text-sm transition-colors">
                    <option value="">Select your condition</option>
                    {conditions.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-navy-700 text-xs font-bold uppercase tracking-wider mb-2">Message (optional)</label>
                  <textarea
                    rows={3}
                    placeholder="Briefly describe your symptoms or any questions..."
                    value={form.message}
                    onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                    className="w-full border border-gray-200 focus:border-navy-600 bg-gray-50 focus:bg-white text-gray-800 placeholder-gray-400 rounded-xl px-4 py-3 text-sm transition-colors resize-none"
                  />
                </div>

                <button type="submit"
                  className="w-full gold-gradient text-navy-900 font-black py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-gold-500/30 hover:scale-[1.01] text-sm tracking-wide">
                  📅 Book Free Consultation
                </button>
                <p className="text-center text-gray-400 text-xs">
                  Your information is confidential and never shared.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-navy-900 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 gold-gradient rounded-xl flex items-center justify-center text-2xl shadow-lg">🌿</div>
              <div>
                <div className="text-white font-black text-lg leading-none">Parasnath Clinic</div>
                <div className="text-gold-400 text-[10px] font-semibold tracking-widest uppercase">Warje, Pune</div>
              </div>
            </div>
            <p className="text-navy-300 text-sm leading-relaxed mb-5 max-w-xs">
              Pune&apos;s trusted Ayurvedic joint care clinic. Non-surgical relief for orthopedic conditions using our proven SRDP method.
            </p>
            <div className="space-y-1.5 text-xs text-navy-400">
              <div>📍 Warje, Pune, Maharashtra</div>
              <div>📞 +91-9082400043</div>
              <div>🕐 Mon–Sat: 9 AM – 7 PM</div>
            </div>
          </div>

          {[
            ['Quick Links', [
              ['Home', '#home'],
              ['About Us', '#about'],
              ['SRDP Method', '#srdp'],
              ['Treatments', '#treatments'],
              ['Why Choose Us', '#whyus'],
              ['Our Process', '#process'],
            ]],
            ['Treatments', [
              ['Knee Pain', '#treatments'],
              ['Frozen Shoulder', '#treatments'],
              ['Spine & Sciatica', '#treatments'],
              ['Tennis Elbow', '#treatments'],
              ['Gout', '#treatments'],
              ['Carpal Tunnel', '#treatments'],
            ]],
            ['Support', [
              ['Book Appointment', '#contact'],
              ['Contact Us', '#contact'],
              ['Privacy Policy', '#'],
              ['Terms of Use', '#'],
            ]],
          ].map(([heading, items]) => (
            <div key={heading}>
              <div className="text-white font-bold text-sm mb-5">{heading}</div>
              <ul className="space-y-2.5">
                {items.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="text-navy-300 hover:text-gold-400 text-sm transition-colors">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Network banner */}
        <div className="bg-white/5 border border-gold-500/20 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          <div>
            <div className="text-white font-black text-sm mb-0.5">Part of Parasnath Speciality Clinics Network</div>
            <div className="text-navy-300 text-xs">Mumbai · Pune · Maharashtra · Gujarat · Uttar Pradesh</div>
          </div>
          <div className="text-gold-400 text-xs font-semibold bg-gold-500/10 border border-gold-500/20 px-4 py-2 rounded-full whitespace-nowrap">
            🏆 India&apos;s Top Ayurveda Centre
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-navy-400 text-xs">© 2024 Parasnath Clinic, Warje Pune. All rights reserved.</p>
          <p className="text-navy-500 text-xs">Franchise of Parasnath Speciality Clinics Pvt. Ltd.</p>
        </div>
      </div>
    </footer>
  )
}

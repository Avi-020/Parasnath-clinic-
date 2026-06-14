const doctors = [
  {
    name:       'Dr. Rajesh Pawar',
    title:      'Chief Ayurveda Physician',
    photo:      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80&auto=format&fit=crop',
    degrees:    ['BAMS (Mumbai University)', 'MD (Ayurveda) — Pune University', 'Fellowship in Panchakarma'],
    experience: '18 Years',
    speciality: 'Orthopedic & Joint Disorders, SRDP Protocol',
    regNo:      'MAH-AYU-2006-04821',
    languages:  ['Marathi', 'Hindi', 'English'],
    achievements: [
      'Trained 50+ Ayurvedic practitioners in SRDP method',
      'Published research on non-surgical knee care',
      'Treated 40,000+ joint pain patients',
    ],
  },
  {
    name:       'Dr. Priya Kulkarni',
    title:      'Senior Ayurveda Consultant',
    photo:      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80&auto=format&fit=crop',
    degrees:    ['BAMS (Pune University)', 'PG Diploma in Panchakarma', 'Certification in Marma Therapy'],
    experience: '12 Years',
    speciality: 'Rheumatoid Arthritis, Spine Disorders, Women\'s Health',
    regNo:      'MAH-AYU-2012-07634',
    languages:  ['Marathi', 'Hindi', 'English'],
    achievements: [
      'Expert in Kativasti & Greevavasti therapies',
      'Specialized in chronic pain management',
      'Certified Marma Chikitsa practitioner',
    ],
  },
  {
    name:       'Dr. Amit Deshmukh',
    title:      'Panchakarma Specialist',
    photo:      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80&auto=format&fit=crop',
    degrees:    ['BAMS (Nashik University)', 'MD (Kayachikitsa)', 'Advanced Diploma in Detox Therapy'],
    experience: '10 Years',
    speciality: 'Detoxification, Panchakarma, Metabolic Disorders (Gout)',
    regNo:      'MAH-AYU-2014-09215',
    languages:  ['Marathi', 'Hindi'],
    achievements: [
      'Expert in Virechana & Basti Panchakarma',
      'Managed 10,000+ detox treatment sessions',
      'Specialized in Gout & uric acid management',
    ],
  },
]

export default function Doctors() {
  return (
    <section id="doctors" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gold-500 font-bold text-xs uppercase tracking-[0.3em] mb-3 block">Our Expert Team</span>
          <h2 className="font-playfair text-4xl sm:text-5xl text-navy-800 font-bold mb-4">
            Meet Our <span className="text-gold-500">Qualified Doctors</span>
          </h2>
          <div className="w-16 h-1 gold-gradient mx-auto rounded-full mb-6" />
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Our team of certified Ayurveda specialists brings decades of experience, advanced qualifications, and genuine dedication to your healing.
          </p>
        </div>

        {/* Doctor cards */}
        <div className="grid lg:grid-cols-3 gap-7 mb-14">
          {doctors.map((doc, i) => (
            <div key={doc.name}
              className={`rounded-3xl overflow-hidden border transition-all hover:-translate-y-1 hover:shadow-2xl ${
                i === 0
                  ? 'border-gold-400/50 shadow-lg shadow-gold-500/10'
                  : 'border-gray-100 shadow-sm hover:border-gold-400/30 hover:shadow-gold-500/10'
              }`}>

              {/* Photo header */}
              <div className="navy-gradient p-6 text-center relative">
                {i === 0 && (
                  <div className="absolute top-4 right-4 gold-gradient text-navy-900 text-[10px] font-black px-2.5 py-1 rounded-full z-10">
                    ⭐ Chief Physician
                  </div>
                )}
                <div className="w-28 h-28 rounded-full overflow-hidden mx-auto mb-3 border-4 border-gold-400/40 shadow-xl">
                  <img src={doc.photo} alt={doc.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-white font-black text-xl mb-1">{doc.name}</h3>
                <p className="text-gold-400 text-sm font-semibold mb-3">{doc.title}</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {doc.languages.map(l => (
                    <span key={l} className="text-xs bg-white/10 text-white px-2.5 py-1 rounded-full">{l}</span>
                  ))}
                </div>
              </div>

              {/* Details */}
              <div className="p-6">

                {/* Experience + Speciality */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="bg-gold-500/8 border border-gold-400/20 rounded-xl p-3 text-center">
                    <div className="text-gold-600 font-black text-xl">{doc.experience}</div>
                    <div className="text-gray-400 text-xs font-medium">Experience</div>
                  </div>
                  <div className="bg-navy-50 rounded-xl p-3 text-center">
                    <div className="text-navy-700 font-black text-sm leading-tight">{doc.speciality.split(',')[0]}</div>
                    <div className="text-gray-400 text-xs font-medium mt-0.5">Speciality</div>
                  </div>
                </div>

                {/* Degrees */}
                <div className="mb-5">
                  <div className="text-navy-700 font-black text-xs uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    🎓 Qualifications
                  </div>
                  <div className="space-y-2">
                    {doc.degrees.map(d => (
                      <div key={d} className="flex items-start gap-2 text-xs text-gray-600 bg-gray-50 rounded-lg px-3 py-2">
                        <span className="text-gold-500 mt-0.5 flex-shrink-0">✦</span> {d}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Registration */}
                <div className="mb-5 flex items-center gap-2 bg-green-50 border border-green-100 rounded-xl px-4 py-2.5">
                  <span className="text-green-500 text-sm">✅</span>
                  <div>
                    <div className="text-green-700 font-bold text-xs">Registered Practitioner</div>
                    <div className="text-green-600 text-[11px] font-mono">{doc.regNo}</div>
                  </div>
                </div>

                {/* Achievements */}
                <div>
                  <div className="text-navy-700 font-black text-xs uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    🏆 Key Achievements
                  </div>
                  <ul className="space-y-1.5">
                    {doc.achievements.map(a => (
                      <li key={a} className="text-xs text-gray-500 flex items-start gap-2">
                        <span className="text-gold-400 mt-0.5">→</span> {a}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Book with this doctor */}
                <a href="#contact"
                  className="mt-5 block text-center border-2 border-navy-700 hover:navy-gradient text-navy-700 hover:text-white font-bold py-3 rounded-xl text-sm transition-all">
                  📅 Book with {doc.name.split(' ')[1]}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom trust strip */}
        <div className="navy-gradient rounded-3xl p-7 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            <div className="text-gold-400 font-black text-xl mb-1">All Doctors Verified & Registered</div>
            <p className="text-navy-200 text-sm">Every practitioner at Parasnath Clinic Warje is BAMS/MD certified and registered with the Maharashtra Ayurveda Council.</p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            {['🏛️ MAH Council', '🌿 CCIM', '🎓 BAMS / MD'].map(b => (
              <div key={b} className="bg-white/10 border border-gold-500/20 rounded-xl px-3 py-2 text-center">
                <div className="text-white text-xs font-semibold whitespace-nowrap">{b}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

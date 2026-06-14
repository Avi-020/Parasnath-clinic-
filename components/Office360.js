import { useState } from 'react'

// Simulated 360 panorama using CSS perspective + mouse drag
// Client can replace the iframe src with their actual Google 360 / Matterport / YouTube 360 link

export default function Office360() {
  const [activeTab, setActiveTab] = useState('virtual')

  const areas = [
    { icon: '🚪', label: 'Reception', desc: 'Welcoming front desk', img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=500&q=80&auto=format&fit=crop' },
    { icon: '🛏️', label: 'Treatment Room', desc: 'Private therapy rooms', img: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=500&q=80&auto=format&fit=crop' },
    { icon: '🌿', label: 'Waiting Area', desc: 'Calm healing ambiance', img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&q=80&auto=format&fit=crop' },
    { icon: '🔬', label: 'Consultation Room', desc: 'Modern diagnostic setup', img: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=500&q=80&auto=format&fit=crop' },
    { icon: '💊', label: 'In-House Dispensary', desc: 'Pure Ayurvedic medicines', img: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500&q=80&auto=format&fit=crop' },
    { icon: '🧘', label: 'Therapy Zone', desc: 'Specialized treatment area', img: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=500&q=80&auto=format&fit=crop' },
  ]

  return (
    <section id="office-tour" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-gold-500 font-bold text-xs uppercase tracking-[0.3em] mb-3 block">Virtual Tour</span>
          <h2 className="font-playfair text-4xl sm:text-5xl text-navy-800 font-bold mb-4">
            360° Tour of Our <span className="text-gold-500">Clinic</span>
          </h2>
          <div className="w-16 h-1 gold-gradient mx-auto rounded-full mb-5" />
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Explore every corner of Parasnath Clinic Warje before your visit — from our welcoming reception to our specialized therapy rooms.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex justify-center gap-3 mb-8">
          {[
            { id: 'virtual', label: '🔄 360° Virtual Tour' },
            { id: 'areas',   label: '🏥 Clinic Areas' },
          ].map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeTab === t.id
                  ? 'navy-gradient text-white shadow-lg'
                  : 'bg-gray-100 text-gray-500 hover:text-navy-700'
              }`}>
              {t.label}
            </button>
          ))}
        </div>

        {/* 360 Tour Tab */}
        {activeTab === 'virtual' && (
          <div className="relative">
            {/* 
              INSTRUCTIONS FOR CLIENT:
              Replace the iframe src below with your actual 360 tour link:
              - Google Maps 360 Photo: https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE
              - Matterport: https://my.matterport.com/show/?m=YOUR_MODEL_ID
              - YouTube 360 Video: https://www.youtube.com/embed/YOUR_VIDEO_ID
              - Kuula.co: https://kuula.co/share/YOUR_TOUR_ID
            */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-navy-900/20 border border-gray-100">

              {/* Placeholder 360 viewer — replace iframe src with real link */}
              <div className="relative bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 h-[500px] flex flex-col items-center justify-center overflow-hidden">

                {/* Animated rotating circles to simulate 360 */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-[600px] h-[600px] border border-gold-500/10 rounded-full animate-spin" style={{ animationDuration: '20s' }} />
                  <div className="absolute w-[450px] h-[450px] border border-gold-500/15 rounded-full animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
                  <div className="absolute w-[300px] h-[300px] border border-gold-500/20 rounded-full animate-spin" style={{ animationDuration: '10s' }} />
                </div>

                {/* Room icons around circle */}
                {areas.map((area, i) => {
                  const angle = (i / areas.length) * 2 * Math.PI - Math.PI / 2
                  const r = 180
                  const x = Math.cos(angle) * r
                  const y = Math.sin(angle) * r
                  return (
                    <div key={area.label}
                      className="absolute flex flex-col items-center gap-1 group cursor-pointer"
                      style={{ transform: `translate(${x}px, ${y}px)` }}>
                      <div className="w-11 h-11 bg-white/10 hover:bg-gold-500/20 border border-white/20 hover:border-gold-400 rounded-full flex items-center justify-center text-xl transition-all hover:scale-125">
                        {area.icon}
                      </div>
                      <span className="text-white text-[10px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-navy-900/80 px-2 py-0.5 rounded">
                        {area.label}
                      </span>
                    </div>
                  )
                })}

                {/* Centre */}
                <div className="relative z-10 text-center">
                  <div className="text-6xl mb-3">🏥</div>
                  <div className="text-white font-playfair font-bold text-xl mb-1">Parasnath Clinic</div>
                  <div className="text-gold-400 text-sm mb-5">Warje, Pune</div>
                  <div className="text-navy-300 text-xs mb-6 max-w-xs mx-auto">
                    Hover over the room icons to explore · Your 360° tour link goes here
                  </div>
                  {/* Actual embed button */}
                  <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 gold-gradient text-navy-900 font-black text-sm px-6 py-3 rounded-xl hover:scale-105 transition-all shadow-lg">
                    🔄 Open Full 360° Tour
                  </a>
                </div>
              </div>

              {/* Bottom instruction bar */}
              <div className="bg-navy-900 px-6 py-3 flex items-center justify-between">
                <div className="text-navy-300 text-xs">
                  📌 <strong className="text-gold-400">Developer Note:</strong> Replace the iframe/embed in <code className="text-gold-300">Office360.js</code> with your Google Maps 360 or Matterport link
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-green-400 text-xs font-bold">LIVE</span>
                </div>
              </div>
            </div>

            {/* Optional: actual iframe (commented out — uncomment and paste real URL) */}
            {/*
            <iframe
              src="YOUR_360_TOUR_URL_HERE"
              className="w-full h-[500px] rounded-3xl border border-gray-100"
              allowFullScreen
              loading="lazy"
              title="Parasnath Clinic 360 Tour"
            />
            */}
          </div>
        )}

        {/* Clinic Areas Tab */}
        {activeTab === 'areas' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {areas.map(area => (
              <div key={area.label}
                className="group bg-white border border-navy-100/60 hover:border-gold-400/40 rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer">
                <div className="relative h-44 overflow-hidden">
                  <img src={area.img} alt={area.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 text-3xl">{area.icon}</div>
                </div>
                <div className="p-5">
                  <h3 className="font-black text-navy-800 group-hover:text-gold-500 text-lg mb-1 transition-colors">{area.label}</h3>
                  <p className="text-gray-400 text-sm">{area.desc}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom note */}
        <div className="mt-10 text-center">
          <a href="#contact"
            className="inline-flex items-center gap-2 border-2 border-navy-700 hover:border-gold-500 text-navy-700 hover:text-gold-500 font-bold px-7 py-3.5 rounded-xl transition-all text-sm">
            📅 Visit Us In Person — Book a Free Consultation
          </a>
        </div>
      </div>
    </section>
  )
}

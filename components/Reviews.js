import { useState } from 'react'

// VIDEO REVIEWS — replace YouTube embed IDs with real patient video testimonial IDs
const videoReviews = [
  {
    id:        'v1',
    name:      'Ramesh Patil',
    location:  'Warje, Pune',
    condition: 'Knee Pain (Arthritis)',
    photo:     'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=200&q=80&auto=format&fit=crop',
    stars:     5,
    thumb:     null,               // set to image URL if you have a thumbnail
    youtubeId: 'dQw4w9WgXcQ',     // 🔁 REPLACE with real YouTube video ID
    quote:     'Completely pain-free in 3 months — no surgery needed!',
  },
  {
    id:        'v2',
    name:      'Sunita Deshmukh',
    location:  'Kothrud, Pune',
    condition: 'Frozen Shoulder',
    photo:     'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=200&q=80&auto=format&fit=crop',
    stars:     5,
    thumb:     null,
    youtubeId: 'dQw4w9WgXcQ',     // 🔁 REPLACE with real YouTube video ID
    quote:     'Full shoulder mobility restored — 100% naturally!',
  },
  {
    id:        'v3',
    name:      'Suresh Mahajan',
    location:  'Sinhagad Road, Pune',
    condition: 'Sciatica & Spine',
    photo:     'https://images.unsplash.com/photo-1581065178026-390bc4e78dad?w=200&q=80&auto=format&fit=crop',
    stars:     5,
    thumb:     null,
    youtubeId: 'dQw4w9WgXcQ',     // 🔁 REPLACE with real YouTube video ID
    quote:     'Back to normal life after 2 years of sciatica pain!',
  },
]

// PHOTO REVIEWS — replace src with real patient photo URLs
const photoReviews = [
  {
    name:      'Anjali More',
    location:  'Warje, Pune',
    condition: 'Tennis Elbow',
    photo:     'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80&auto=format&fit=crop',
    treatmentPhoto: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80&auto=format&fit=crop',
    stars:     5,
    text:      'After just 6 weeks of SRDP treatment at Parasnath Clinic Warje, my grip strength is completely back. I can hold a pen and cook again without any pain. The doctors genuinely care.',
  },
  {
    name:      'Pramod Shinde',
    location:  'Dhayari, Pune',
    condition: 'Knee Arthritis',
    photo:     'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=200&q=80&auto=format&fit=crop',
    treatmentPhoto: 'https://images.unsplash.com/photo-1611072965169-8b8eaa7c0e0d?w=600&q=80&auto=format&fit=crop',
    stars:     5,
    text:      'I was limping for 3 years. Tried everything — painkillers, injections, nothing worked. Parasnath Clinic\'s Ayurvedic treatment healed the root cause. Now I walk 2 km daily!',
  },
  {
    name:      'Kavita Joshi',
    location:  'Warje, Pune',
    condition: 'Rheumatoid Arthritis',
    photo:     'https://images.unsplash.com/photo-1611432579402-7037e3e2c1e4?w=200&q=80&auto=format&fit=crop',
    treatmentPhoto: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80&auto=format&fit=crop',
    stars:     5,
    text:      'Pure medicines, genuine care, and a treatment plan made just for me. My inflammation levels have dropped drastically. Highly recommend to anyone suffering from arthritis.',
  },
  {
    name:      'Nilesh Kulkarni',
    location:  'Bavdhan, Pune',
    condition: 'Frozen Shoulder',
    photo:     'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80&auto=format&fit=crop',
    treatmentPhoto: 'https://images.unsplash.com/photo-1519824145371-296894a0daa9?w=600&q=80&auto=format&fit=crop',
    stars:     5,
    text:      'Could not raise my arm above shoulder level for 8 months. After 2 months at Parasnath Warje, I have complete 360° range of motion. Life changing!',
  },
]

export default function Reviews() {
  const [activeTab, setActiveTab]   = useState('video')
  const [playingId, setPlayingId]   = useState(null)

  return (
    <section id="reviews" className="py-24 bg-cream relative overflow-hidden">

      {/* BG */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-navy-600/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-gold-500 font-bold text-xs uppercase tracking-[0.3em] mb-3 block">Patient Reviews</span>
          <h2 className="font-playfair text-4xl sm:text-5xl text-navy-800 font-bold mb-4">
            Real Patients,<br /><span className="text-gold-500">Real Transformations</span>
          </h2>
          <div className="w-16 h-1 gold-gradient mx-auto rounded-full mb-6" />
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Watch and read what our patients from Warje and across Pune say about their healing journey at Parasnath Clinic.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-3 mb-10">
          {[
            { id: 'video', label: '🎥 Video Reviews' },
            { id: 'photo', label: '📸 Photo Reviews' },
          ].map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              className={`px-7 py-3 rounded-xl text-sm font-bold transition-all ${
                activeTab === t.id
                  ? 'navy-gradient text-white shadow-lg shadow-navy-900/20'
                  : 'bg-white border border-gray-200 text-gray-500 hover:text-navy-700 hover:border-navy-200'
              }`}>
              {t.label}
            </button>
          ))}
        </div>

        {/* VIDEO REVIEWS */}
        {activeTab === 'video' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {videoReviews.map(v => (
              <div key={v.id} className="bg-white border border-gray-100 hover:border-gold-400/40 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-gold-500/10 transition-all group">

                {/* Video thumbnail / player */}
                <div className="relative bg-navy-900 aspect-video overflow-hidden">
                  {playingId === v.id ? (
                    <iframe
                      className="w-full h-full"
                      src={`https://www.youtube.com/embed/${v.youtubeId}?autoplay=1`}
                      title={`${v.name} review`}
                      allow="autoplay; encrypted-media"
                      allowFullScreen
                    />
                  ) : (
                    <div
                      className="w-full h-full flex flex-col items-center justify-center cursor-pointer relative"
                      onClick={() => setPlayingId(v.id)}>
                      {/* YT thumbnail */}
                      <img
                        src={`https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg`}
                        alt={v.name}
                        className="absolute inset-0 w-full h-full object-cover opacity-60"
                        onError={e => { e.target.style.display = 'none' }}
                      />
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/30 to-transparent" />

                      {/* Play button */}
                      <div className="relative z-10 w-16 h-16 bg-gold-500 hover:bg-gold-400 rounded-full flex items-center justify-center shadow-2xl shadow-gold-500/40 group-hover:scale-110 transition-transform">
                        <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-navy-900 border-b-[10px] border-b-transparent ml-1" />
                      </div>

                      {/* Condition tag */}
                      <div className="absolute bottom-3 left-3 bg-gold-500/90 text-navy-900 text-xs font-bold px-3 py-1 rounded-full">
                        🌿 {v.condition}
                      </div>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-5">
                  <div className="flex gap-1 mb-2">
                    {Array.from({ length: v.stars }).map((_, i) => <span key={i} className="text-gold-400 text-sm">★</span>)}
                  </div>
                  <p className="text-navy-700 font-playfair italic text-sm mb-4">&ldquo;{v.quote}&rdquo;</p>
                  <div className="flex items-center gap-2.5 pt-3 border-t border-gray-100">
                    <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                      <img src={v.photo} alt={v.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="font-black text-navy-800 text-sm">{v.name}</div>
                      <div className="text-gray-400 text-xs">{v.location}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PHOTO REVIEWS */}
        {activeTab === 'photo' && (
          <div className="grid sm:grid-cols-2 gap-6">
            {photoReviews.map(r => (
              <div key={r.name} className="bg-white border border-gray-100 hover:border-gold-400/40 rounded-3xl p-7 shadow-sm hover:shadow-xl hover:shadow-gold-500/10 transition-all">

                {/* Treatment photo */}
                <div className="rounded-2xl overflow-hidden mb-5 h-44">
                  <img
                    src={r.treatmentPhoto}
                    alt={`${r.condition} treatment at Parasnath Clinic`}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Stars + Condition */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex gap-1">
                    {Array.from({ length: r.stars }).map((_, i) => <span key={i} className="text-gold-400 text-sm">★</span>)}
                  </div>
                  <span className="text-xs bg-gold-500/10 text-gold-600 font-semibold px-3 py-1 rounded-full">🌿 {r.condition}</span>
                </div>

                <p className="text-gray-600 font-playfair italic text-sm leading-relaxed mb-5">&ldquo;{r.text}&rdquo;</p>

                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                    <img src={r.photo} alt={r.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="font-black text-navy-800 text-sm">{r.name}</div>
                    <div className="text-gray-400 text-xs">{r.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 text-sm mb-4">Join thousands of patients who found lasting relief at Parasnath Clinic Warje</p>
          <a href="#contact"
            className="inline-block gold-gradient text-navy-900 font-black px-10 py-4 rounded-xl hover:scale-105 transition-all hover:shadow-xl hover:shadow-gold-500/30 text-sm">
            📅 Start Your Healing Journey
          </a>
        </div>
      </div>
    </section>
  )
}

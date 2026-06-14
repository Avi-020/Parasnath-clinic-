import { useState } from 'react'

// 🔁 Change this to the clinic's actual WhatsApp number (with country code, no +)
const WHATSAPP_NUMBER = '919082400043'
const WHATSAPP_MESSAGE = 'Hello! I would like to book a free consultation at Parasnath Clinic Warje, Pune. Please share available appointment slots.'

export default function WhatsAppButton() {
  const [hovered, setHovered] = useState(false)

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

  return (
    <>
      {/* Floating WhatsApp button */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 group"
        aria-label="Chat on WhatsApp"
      >
        {/* Tooltip bubble */}
        <div className={`transition-all duration-300 ${hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'}`}>
          <div className="bg-white text-navy-800 text-sm font-semibold px-4 py-2.5 rounded-2xl shadow-xl border border-gray-100 whitespace-nowrap">
            💬 Chat with us on WhatsApp
            <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-0 h-0
              border-t-[6px] border-t-transparent
              border-l-[6px] border-l-white
              border-b-[6px] border-b-transparent" />
          </div>
        </div>

        {/* Main button */}
        <div className="relative w-16 h-16 flex-shrink-0">
          {/* Pulse rings */}
          <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-20" />
          <div className="absolute inset-1 bg-green-400 rounded-full animate-ping opacity-10" style={{ animationDelay: '0.3s' }} />

          {/* Button */}
          <div className="relative w-16 h-16 bg-[#25D366] hover:bg-[#20BA5C] rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 hover:shadow-green-500/60 hover:scale-110 transition-all duration-300 cursor-pointer">
            {/* WhatsApp SVG icon */}
            <svg viewBox="0 0 32 32" className="w-9 h-9 fill-white" xmlns="http://www.w3.org/2000/svg">
              <path d="M16.004 0C7.165 0 0 7.162 0 15.997c0 2.822.741 5.469 2.034 7.774L0 32l8.466-2.014A15.93 15.93 0 0 0 16.004 32C24.839 32 32 24.838 32 16.003 32 7.162 24.839 0 16.004 0zm0 29.297a13.245 13.245 0 0 1-6.748-1.843l-.484-.287-5.023 1.196 1.22-4.895-.317-.502A13.212 13.212 0 0 1 2.703 16c0-7.346 5.98-13.32 13.301-13.32 7.322 0 13.293 5.974 13.293 13.32 0 7.35-5.971 13.297-13.293 13.297zm7.28-9.97c-.399-.2-2.357-1.163-2.72-1.295-.365-.133-.63-.2-.896.2-.266.4-1.027 1.295-1.26 1.562-.232.266-.464.299-.863.1-.4-.2-1.687-.622-3.213-1.981-1.187-1.059-1.988-2.367-2.22-2.767-.232-.4-.025-.617.175-.816.18-.179.4-.465.599-.698.2-.232.266-.4.399-.665.133-.266.067-.499-.033-.698-.1-.2-.896-2.16-1.228-2.956-.323-.776-.65-.672-.896-.683l-.764-.013c-.266 0-.698.1-1.063.499-.366.4-1.394 1.362-1.394 3.322 0 1.96 1.427 3.854 1.626 4.12.2.266 2.809 4.287 6.808 6.015.951.411 1.693.657 2.272.84.954.303 1.824.26 2.511.158.766-.114 2.357-.963 2.69-1.894.332-.93.332-1.728.232-1.894-.1-.166-.365-.266-.764-.465z"/>
            </svg>
          </div>
        </div>
      </a>

      {/* Mobile bottom bar (shows on small screens only) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-[#25D366] text-white">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 py-3.5 font-bold text-sm">
          <svg viewBox="0 0 32 32" className="w-5 h-5 fill-white" xmlns="http://www.w3.org/2000/svg">
            <path d="M16.004 0C7.165 0 0 7.162 0 15.997c0 2.822.741 5.469 2.034 7.774L0 32l8.466-2.014A15.93 15.93 0 0 0 16.004 32C24.839 32 32 24.838 32 16.003 32 7.162 24.839 0 16.004 0zm0 29.297a13.245 13.245 0 0 1-6.748-1.843l-.484-.287-5.023 1.196 1.22-4.895-.317-.502A13.212 13.212 0 0 1 2.703 16c0-7.346 5.98-13.32 13.301-13.32 7.322 0 13.293 5.974 13.293 13.32 0 7.35-5.971 13.297-13.293 13.297zm7.28-9.97c-.399-.2-2.357-1.163-2.72-1.295-.365-.133-.63-.2-.896.2-.266.4-1.027 1.295-1.26 1.562-.232.266-.464.299-.863.1-.4-.2-1.687-.622-3.213-1.981-1.187-1.059-1.988-2.367-2.22-2.767-.232-.4-.025-.617.175-.816.18-.179.4-.465.599-.698.2-.232.266-.4.399-.665.133-.266.067-.499-.033-.698-.1-.2-.896-2.16-1.228-2.956-.323-.776-.65-.672-.896-.683l-.764-.013c-.266 0-.698.1-1.063.499-.366.4-1.394 1.362-1.394 3.322 0 1.96 1.427 3.854 1.626 4.12.2.266 2.809 4.287 6.808 6.015.951.411 1.693.657 2.272.84.954.303 1.824.26 2.511.158.766-.114 2.357-.963 2.69-1.894.332-.93.332-1.728.232-1.894-.1-.166-.365-.266-.764-.465z"/>
          </svg>
          Chat with Us on WhatsApp
        </a>
      </div>
    </>
  )
}

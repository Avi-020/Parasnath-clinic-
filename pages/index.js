import Head from 'next/head'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import SRDP from '../components/SRDP'
import Treatments from '../components/Treatments'
import Doctors from '../components/Doctors'
import WhyUs from '../components/WhyUs'
import Process from '../components/Process'
import Reviews from '../components/Reviews'
import Office360 from '../components/Office360'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'

export default function Home() {
  return (
    <>
      <Head>
        <title>Parasnath Clinic Warje Pune — Ayurvedic Joint Pain & Orthopedic Care</title>
        <meta name="description" content="Parasnath Clinic Warje, Pune — Non-surgical Ayurvedic treatment for knee pain, spine disorders, frozen shoulder, arthritis and more. Book your free consultation today." />
        <meta name="keywords" content="ayurvedic clinic pune, joint pain treatment warje, knee pain ayurveda, non surgical orthopedic pune, parasnath clinic warje" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Parasnath Clinic Warje Pune — Ayurvedic Joint Care" />
        <meta property="og:description" content="Find lasting relief from joint pain the non-surgical way. SRDP method. 10 lakh+ patients treated. Book free consultation." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />
      <main>
        <Hero />
        <About />
        <SRDP />
        <Treatments />
        <Doctors />
        <WhyUs />
        <Process />
        <Reviews />
        <Office360 />
        <Testimonials />
        <Contact />
      </main>
      <Footer />

      {/* Floating WhatsApp button — always visible */}
      <WhatsAppButton />
    </>
  )
}

import Header from './components/Header';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Story from './components/Story';
import ConsultationForm from './components/ConsultationForm';
import Footer from './components/Footer';
import { Phone, ArrowUp, Compass, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div id="zein-home-app" className="relative min-h-screen bg-[#f9f7f2] text-charcoal-900 selection:bg-gold-500 selection:text-white overflow-x-hidden antialiased">
      
      {/* 1. Global Navigation Bar */}
      <Header />

      {/* 2. Hero Interactive Stage */}
      <Hero />

      {/* Intro Highlight ribbon */}
      <div id="intro_ribbon" className="bg-gradient-to-l from-gold-500 to-gold-600 text-white py-3">
        <div className="max-w-7xl mx-auto px-4 overflow-hidden whitespace-nowrap text-center">
          <div className="inline-flex gap-8 items-center text-xs sm:text-sm font-bold tracking-wider animate-marquee">
            <span className="flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              ضمان ذهبي 5 سنوات على جودة تفصيل الستائر وتثبيت الأقراط والألوان
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:flex items-center gap-1">
              <Compass className="w-4 h-4 text-amber-200" />
              أقمشة حريرية وكتانية مستوردة حصرية من كبرى دور النسيج الإسبانية والإيطالية
            </span>
          </div>
        </div>
      </div>

      {/* 3. The Core Interactive Image Portfolio/Gallery */}
      <Gallery />

      {/* 4. Luxury Narrative & Testimonials Block */}
      <Story />

      {/* 5. Booking and Home Consultation Request Form */}
      <ConsultationForm />

      {/* 6. Comprehensive Footing Details & Live Showroom Feed */}
      <Footer />

      {/* Floating Action Bars */}
      <div className="fixed bottom-6 left-6 z-40 flex flex-col gap-3">
        
        {/* WhatsApp Hotdialer */}
        <a
          href="https://wa.me/966500000000?text=مرحباً زين هوم للمفروشات، أود التنسيق لمعاينة عينات الأقمشة الفاخرة."
          target="_blank"
          style={{ width: "52px", height: "52px" }}
          rel="noreferrer"
          className="flex items-center justify-center bg-[#25D366] hover:bg-[#1eba54] text-white rounded-full shadow-2xl transition-all hover:scale-110 active:scale-95"
          title="تواصل مباشر عبر الواتساب"
        >
          <Phone className="w-6 h-6 animate-pulse" />
        </a>

        {/* Scroll To Top button */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            style={{ width: "52px", height: "52px" }}
            className="flex items-center justify-center bg-white hover:bg-gold-50 text-gold-600 rounded-full shadow-lg border border-gold-200 transition-all hover:scale-110 active:scale-95 cursor-pointer"
            title="الرجوع للأعلى"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

      </div>

    </div>
  );
}

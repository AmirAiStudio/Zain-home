import { useState, useEffect } from 'react';
import { Menu, X, Phone, Compass, Sparkles, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToSec = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      id="header_main"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gold-100 py-3'
          : 'bg-gradient-to-b from-black/50 to-transparent py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Action Button: Consultation Request */}
          <div className="hidden md:flex items-center gap-4">
            <button
              id="scrol_to_consult"
              onClick={() => handleScrollToSec('consultation-form')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer shadow-md transform hover:-translate-y-0.5 ${
                isScrolled
                  ? 'bg-gold-600 hover:bg-gold-700 text-white'
                  : 'bg-white text-charcoal-900 hover:bg-gold-50 shadow-black/10'
              }`}
            >
              <Sparkles className="w-4 h-4 ml-1 text-amber-300" />
              <span>احجز استشارة مجانية</span>
            </button>
            
            <a
              href="tel:+96650000000"
              className={`flex items-center gap-1.5 text-xs font-semibold ${
                isScrolled ? 'text-charcoal-600 hover:text-gold-600' : 'text-gold-200 hover:text-white'
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="font-mono">966500000000+</span>
            </a>
          </div>

          {/* Desktop Navigation Menu */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => handleScrollToSec('hero-section')}
              className={`text-sm font-medium transition-colors cursor-pointer ${
                isScrolled ? 'text-charcoal-700 hover:text-gold-600' : 'text-white/90 hover:text-gold-200'
              }`}
            >
              الرئيسية
            </button>
            <button
              onClick={() => handleScrollToSec('features-section')}
              className={`text-sm font-medium transition-colors cursor-pointer ${
                isScrolled ? 'text-charcoal-700 hover:text-gold-600' : 'text-white/90 hover:text-gold-200'
              }`}
            >
              لماذا نحن؟
            </button>
            <button
              onClick={() => handleScrollToSec('gallery-section')}
              className={`flex items-center gap-1 text-sm font-semibold transition-colors cursor-pointer ${
                isScrolled ? 'text-gold-600 hover:text-gold-700 font-bold' : 'text-gold-200 hover:text-white'
              }`}
            >
              <ImageIcon className="w-4 h-4 text-gold-400" />
              معرض الموديلات
            </button>
            <button
              onClick={() => handleScrollToSec('story-section')}
              className={`text-sm font-medium transition-colors cursor-pointer ${
                isScrolled ? 'text-charcoal-700 hover:text-gold-600' : 'text-white/90 hover:text-gold-200'
              }`}
            >
              قصتنا
            </button>
            <button
              onClick={() => handleScrollToSec('testimonials-section')}
              className={`text-sm font-medium transition-colors cursor-pointer ${
                isScrolled ? 'text-charcoal-700 hover:text-gold-600' : 'text-white/90 hover:text-gold-200'
              }`}
            >
              آراء عملائنا
            </button>
          </nav>

          {/* Luxury Logo Branding */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => handleScrollToSec('hero-section')}>
            <div className="w-10 h-10 bg-charcoal-800 flex items-center justify-center text-white font-serif text-lg font-black rounded-xs shadow-md border border-gold-400/50">
              Z
            </div>
            <div className="flex flex-col text-right">
              <span className={`text-xl font-serif font-black tracking-tight ${isScrolled ? 'text-charcoal-800' : 'text-white'}`}>
                زين هوم
              </span>
              <span className={`text-[9px] tracking-widest font-bold uppercase ${isScrolled ? 'text-gold-500' : 'text-gold-300'}`}>
                ZEIN HOME • مفروشات فاخرة
              </span>
            </div>
          </div>

          {/* Mobile Menu Icon */}
          <div className="flex md:hidden items-center gap-3">
            <a
              href="tel:+96650000000"
              className={`p-2 rounded-full ${isScrolled ? 'text-charcoal-600 bg-charcoal-100' : 'text-white bg-white/10'}`}
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              id="hamburger_menu"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                isScrolled ? 'text-charcoal-900 bg-charcoal-100' : 'text-white bg-white/10'
              }`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white text-charcoal-900 border-b border-gold-100 shadow-xl overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-4">
              <button
                onClick={() => handleScrollToSec('hero-section')}
                className="block w-full text-right px-4 py-2.5 text-base font-semibold hover:bg-gold-50 hover:text-gold-600 rounded-lg transition-colors"
              >
                الرئيسية
              </button>
              <button
                onClick={() => handleScrollToSec('features-section')}
                className="block w-full text-right px-4 py-2.5 text-base font-medium hover:bg-gold-50 hover:text-gold-600 rounded-lg transition-colors"
              >
                من نحن وتفوقنا
              </button>
              <button
                onClick={() => handleScrollToSec('gallery-section')}
                className="w-full text-right px-4 py-2.5 text-base font-extrabold text-gold-600 bg-gold-50/50 flex items-center justify-between rounded-lg"
              >
                <span>معرض الموديلات الفاخرة</span>
                <ImageIcon className="w-5 h-5 text-gold-500" />
              </button>
              <button
                onClick={() => handleScrollToSec('story-section')}
                className="block w-full text-right px-4 py-2.5 text-base font-medium hover:bg-gold-50 hover:text-gold-600 rounded-lg transition-colors"
              >
                قصتنا وفلسفتنا
              </button>
              <button
                onClick={() => handleScrollToSec('testimonials-section')}
                className="block w-full text-right px-4 py-2.5 text-base font-medium hover:bg-gold-50 hover:text-gold-600 rounded-lg transition-colors"
              >
                آراء عملائنا
              </button>
              <div className="pt-4 border-t border-gray-100">
                <button
                  onClick={() => handleScrollToSec('consultation-form')}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gold-600 text-white font-bold text-center shadow-lg hover:bg-gold-700 transition-colors"
                >
                  <Sparkles className="w-5 h-5 ml-1 text-amber-200" />
                  احجز استشارتك المجانية الآن
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import { ArrowLeft, Sparkles, Image as ImageIcon, Ruler } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  const handleScrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero-section"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background image holding referrerPolicy="no-referrer" per guidelines */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_furnishings_1781291528431.jpg"
          alt="زين هوم للمفروشات الراقية"
          className="w-full h-full object-cover scale-102 filter brightness-[0.4]"
          referrerPolicy="no-referrer"
        />
        {/* Aesthetic radial gradient to dark overlay for perfect text contrast */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-charcoal-950/40 to-charcoal-950/80" />
      </div>

      {/* Hero content container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white py-12 lg:py-24">
        
        {/* Floating Tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 bg-gold-500/20 backdrop-blur-md border border-gold-400/40 px-4 py-1.5 rounded-full text-gold-200 text-xs sm:text-sm font-semibold mb-6 shadow-lg"
        >
          <Sparkles className="w-4 h-4 text-gold-300" />
          <span>أفخر الأقمشة، المفروشات والستائر المفصلة يدوياً</span>
        </motion.div>

        {/* Catchy arabic main titles */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif leading-tight lg:leading-normal max-w-5xl mx-auto mb-6 font-bold"
        >
          ننسجُ جمالَ بيتكِ بتفاصيل <span className="text-gold-400 relative inline-block font-light italic">تنبضُ بالفخامة<span className="absolute bottom-0 right-0 left-0 h-1 bg-gold-400/40 rounded-full"></span></span>
        </motion.h1>

        {/* Explanatory subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base sm:text-lg md:text-xl text-neutral-200 max-w-2xl mx-auto mb-10 leading-relaxed font-light"
        >
          في <strong className="font-semibold text-gold-200">زين هوم</strong>، نهتم بالمعايير الفنية والجمالية لمعرض منتجاتنا الفاخرة. اكتشف التشكيلة الحصرية من الستائر المنسوجة يدوياً، وصالونات المخمل الأنيقة، وطواقم السرير الملكية.
        </motion.p>

        {/* Embedded CTAs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto mb-16"
        >
          <button
            onClick={() => handleScrollToId('gallery-section')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-l from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-gold-900/30 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            <ImageIcon className="w-5 h-5 ml-1" />
            <span>تصفح معرض المنتجات</span>
          </button>
          
          <button
            onClick={() => handleScrollToId('consultation-form')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md font-semibold px-8 py-4 rounded-xl transition-all duration-300 cursor-pointer"
          >
            <Ruler className="w-5 h-5 ml-1 text-gold-300" />
            <span>طلب زيارة رفع المقاسات</span>
            <ArrowLeft className="w-4 h-4 mr-0.5" />
          </button>
        </motion.div>

        {/* Trust Indicators block with bento feel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8 border-t border-white/10"
        >
          <div className="flex flex-col items-center justify-center p-3 bg-white/5 backdrop-blur-xs rounded-2xl border border-white/5">
            <span className="text-2xl sm:text-3xl font-extrabold text-gold-300 font-mono">100%</span>
            <span className="text-xs sm:text-sm text-neutral-300 mt-1">حرير أوروجوياني وإسباني</span>
          </div>
          <div className="flex flex-col items-center justify-center p-3 bg-white/5 backdrop-blur-xs rounded-2xl border border-white/5">
            <span className="text-2xl sm:text-3xl font-extrabold text-gold-300 font-mono">250+</span>
            <span className="text-xs sm:text-sm text-neutral-300 mt-1">فيلات تم فرشها بالكامل</span>
          </div>
          <div className="flex flex-col items-center justify-center p-3 bg-white/5 backdrop-blur-xs rounded-2xl border border-white/5">
            <span className="text-2xl sm:text-3xl font-extrabold text-gold-300 font-mono">5 سنوات</span>
            <span className="text-xs sm:text-sm text-neutral-300 mt-1">ضمان جودة الألوان والخياطة</span>
          </div>
          <div className="flex flex-col items-center justify-center p-3 bg-white/5 backdrop-blur-xs rounded-2xl border border-white/5">
            <span className="text-2xl sm:text-3xl font-extrabold text-gold-300 font-mono">مبهر</span>
            <span className="text-xs sm:text-sm text-neutral-300 mt-1">معرض الصور حقيقي ومصور</span>
          </div>
        </motion.div>

      </div>

      {/* Bottom wave decoration or neat absolute line */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#f9f7f2] to-transparent z-10" />
    </section>
  );
}

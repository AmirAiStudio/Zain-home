import { Award, Heart, CheckCircle, ShieldCheck, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { STORIES, TESTIMONIALS, FEATURES } from '../data';

export default function Story() {
  
  // Quick helper to render custom icons
  const getFeatureIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Award className="w-6 h-6 text-gold-500 animate-pulse" />;
      case 'Scissors':
        return <Heart className="w-6 h-6 text-gold-500" />;
      case 'Ruler':
        return <ShieldCheck className="w-6 h-6 text-gold-500" />;
      default:
        return <CheckCircle className="w-6 h-6 text-gold-500" />;
    }
  };

  return (
    <section id="story-section" className="py-24 bg-white relative overflow-hidden">
      
      {/* Decorative ambient lines */}
      <div className="absolute top-[30%] right-[-10%] w-[45rem] h-[45rem] bg-gold-200/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Core Narrative Board */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          
          {/* Left Block: Aesthetic image montage with custom borders */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden aspect-4/3 shadow-2xl border-2 border-gold-100">
              <img
                src="/src/assets/images/textiles_details_1781291593447.jpg"
                alt="قصة زين هوم للمفروشات والمنسوجات"
                className="w-full h-full object-cover filter brightness-[0.9]"
                referrerPolicy="no-referrer"
              />
              {/* Overlay with brand value banner */}
              <div className="absolute bottom-4 right-4 left-4 bg-charcoal-900/90 backdrop-blur-md p-4 rounded-2xl border border-gold-300/20 text-right text-white">
                <span className="text-[10px] text-gold-300 font-extrabold uppercase tracking-widest block mb-0.5">شعار الصنّاع</span>
                <span className="text-sm font-bold text-gray-100">"تفاصيل بسيطة تصنع فارقاً أبدياً في جوهر بيتك"</span>
              </div>
            </div>
            
            {/* Absolute accent card */}
            <div className="absolute -top-6 -left-4 hidden sm:block bg-gold-50 px-6 py-5 rounded-2xl border border-gold-200 shadow-xl max-w-[220px]">
              <span className="text-3xl font-extrabold text-gold-600 block">15+</span>
              <span className="text-xs text-charcoal-700 font-bold mt-1 block">عاماً من الخبرة والتميز الإقليمي</span>
            </div>
          </div>

          {/* Right Block: Narrative text */}
          <div className="lg:col-span-6 text-right">
            <span className="text-xs font-extrabold text-gold-600 tracking-wider uppercase block mb-3">
              فلسفة الفخامة والأصالة
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-800 mb-6 leading-tight">
              كيف ننسج مفهوم الراحة المترفة في صالات ومشاغل زين هوم؟
            </h2>
            
            <p className="text-base text-charcoal-600 leading-relaxed font-light mb-8 italic">
              "{STORIES.quote}"
            </p>

            <p className="text-sm sm:text-base text-charcoal-500 leading-relaxed mb-8">
              {STORIES.history}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-gold-50/30 p-6 rounded-2xl border border-gold-100/30">
              {STORIES.highlights.map((hlt, idx) => (
                <div key={idx} className="text-right">
                  <h4 className="text-sm font-bold text-charcoal-900 flex items-center gap-1.5 justify-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500 inline-block shrink-0" />
                    <span>{hlt.title}</span>
                  </h4>
                  <p className="text-xs text-charcoal-500 mt-1.5 leading-relaxed">
                    {hlt.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>

        {/* Brand Promises Features Section */}
        <div id="features-section" className="pt-12 pb-20 border-t border-gold-100">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-800">
              لماذا يختار النخبة مفروشات زين هوم؟
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-500 mt-2 font-light">
              نلتزم بثلاث ركائز جوهرية جعلت من اسمنا مرادفاً للأناقة الثابتة في قطاع المفروشات.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((feat) => (
              <div
                key={feat.id}
                className="bg-[#f9f7f2] p-8 rounded-3xl border border-gold-100/50 hover:border-gold-300 hover:bg-white transition-all duration-300 shadow-xs hover:shadow-lg text-right flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 bg-white w-fit rounded-2xl shadow-sm border border-gold-100 mb-6">
                    {getFeatureIcon(feat.iconName)}
                  </div>
                  <h4 className="text-lg font-bold text-charcoal-950 mb-3">{feat.title}</h4>
                  <p className="text-xs sm:text-sm text-charcoal-500 leading-relaxed font-light">{feat.description}</p>
                </div>
                
                <div className="mt-6 pt-4 border-t border-gold-100/40">
                  <span className="text-[10px] text-gold-600 font-bold uppercase tracking-wider">ضمان الرضاء الكامل مئة بالمئة</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Social Proof & Testimonials Section */}
        <div id="testimonials-section" className="pt-16 border-t border-gold-100">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-gold-600 tracking-wider block mb-2">ثقة متوارثة</span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-800">
              ماذا يقول عملاؤنا عن الأثاث والأقمشة؟
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-500 mt-2 font-light">
              نسعد بمشاركة تعليقات وتقييمات حقيقية من عملائنا ومصممي الديكور الذين فرشوا منازلهم برفقتنا.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((testi) => (
              <div
                key={testi.id}
                className="bg-white p-8 rounded-2xl border border-neutral-100 shadow-xs relative flex flex-col justify-between"
              >
                <div className="mb-6">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testi.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  
                  {/* Testimonial Quote */}
                  <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-light text-right">
                    "{testi.comment}"
                  </p>
                </div>

                {/* Testimonial Author */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-50 text-right">
                  <div>
                    <h5 className="text-xs font-bold text-charcoal-950">{testi.name}</h5>
                    <span className="text-[10px] text-charcoal-400 mt-0.5 block">{testi.role}</span>
                  </div>
                  <div className="bg-gold-50 text-gold-600 px-2 py-1 rounded text-[10px] font-bold">
                    مشترٍ مؤكد
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

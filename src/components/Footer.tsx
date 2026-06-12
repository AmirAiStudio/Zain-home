import { Compass, Phone, Mail, MapPin, Instagram, Heart, Image as ImageIcon, ExternalLink, Calendar, ShieldCheck } from 'lucide-react';
import { INSTAGRAM_FEED } from '../data';

export default function Footer() {
  const handleScrollToSec = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer id="footer-main" className="bg-charcoal-950 text-neutral-300 pt-16 pb-8 border-t border-gold-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-white/5">
          
          {/* Brand block (Col 4) */}
          <div className="lg:col-span-4 text-right">
            <div className="flex items-center gap-2.5 justify-start mb-4">
              <div className="w-9 h-9 bg-charcoal-800 flex items-center justify-center text-white font-serif text-base font-black rounded-xs shadow-md border border-gold-400/50">
                Z
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-serif font-black text-white tracking-wide">
                  زين هوم للمفروشات
                </span>
                <span className="text-[8px] text-gold-400 uppercase tracking-widest font-bold">
                  ZEIN HOME • PREMIUM FURNISHINGS
                </span>
              </div>
            </div>
            
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed mb-6">
              متخصصون في تفصيل الستائر الفاخرة، وتصنيع غطاء الأَسرة الملكية، وإمداد الفيلات والقصور بأفخر أقمشة الصالونات المستوردة مباشرة من إسبانيا وإيطاليا.
            </p>

            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-2.5 justify-start">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0" />
                <span>الرياض - حي النرجس • ينبع - طريق الأمير مقرن</span>
              </div>
              <div className="flex items-center gap-2.5 justify-start">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="font-mono">966500000000+</span>
              </div>
              <div className="flex items-center gap-2.5 justify-start">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="font-mono text-neutral-400">info@zeinhome.sa</span>
              </div>
            </div>
          </div>

          {/* Nav quick links (Col 2) */}
          <div className="lg:col-span-2 text-right">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-r-2 border-gold-500 pr-2 mb-4">
              خريطة المعرض
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => handleScrollToSec('hero-section')}
                  className="hover:text-gold-300 transition-colors cursor-pointer"
                >
                  صالة الاستقبال
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollToSec('features-section')}
                  className="hover:text-gold-300 transition-colors cursor-pointer"
                >
                  معايير الجودة والحياكة
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollToSec('gallery-section')}
                  className="text-gold-300 font-bold hover:text-white transition-colors cursor-pointer flex items-center gap-1"
                >
                  <ImageIcon className="w-3.5 h-3.5 text-gold-400" />
                  <span>الكتالوج المصور (تفاعلي)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollToSec('story-section')}
                  className="hover:text-gold-300 transition-colors cursor-pointer"
                >
                  القصة والمشاغل
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollToSec('consultation-form')}
                  className="hover:text-gold-300 transition-colors cursor-pointer"
                >
                  احجز رفع مقاسات مجاني
                </button>
              </li>
            </ul>
          </div>

          {/* Instagram Feed / Catalog showcase (Col 6) - Matches user requirement of highlighting the photo gallery */}
          <div className="lg:col-span-6 text-right">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-r-2 border-gold-500 pr-2 mb-4 flex items-center gap-1.5 justify-start">
              <Instagram className="w-4 h-4 text-gold-400" />
              <span>مقتطفات حية من معرض إنستغرام (@ZeinHome)</span>
            </h4>
            
            <p className="text-[11px] text-neutral-400 mb-4 leading-relaxed">
              شاهد التفاصيل اليومية من مشاغلنا والتشطيبات الحقيقية لتصاميم عملائنا المنشورة فورياً.
            </p>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {INSTAGRAM_FEED.map((img) => (
                <div
                  key={img.id}
                  className="group relative aspect-square rounded-lg overflow-hidden bg-charcoal-900 border border-white/5 shadow-inner"
                >
                  <img
                    src={img.image}
                    alt={img.category}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-115"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle hover overlay holding likes */}
                  <div className="absolute inset-0 bg-charcoal-950/80 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center text-center p-1">
                    <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 mb-0.5" />
                    <span className="text-[9px] font-mono font-bold text-white">{img.likes}</span>
                    <span className="text-[8px] text-gold-300 mt-1 line-clamp-1">{img.category}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-end gap-1 text-[10px] text-gold-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>جميع الصور حقيقية 100٪ ومصورة من مشاريعنا المنفذة</span>
            </div>

          </div>

        </div>

        {/* Bottom credits & license */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-neutral-500">
          
          <div className="text-right mb-4 md:mb-0">
            <p>© {new Date().getFullYear()} زين هوم للمفروشات والمنسوجات الراقية. جميع الحقوق محفوظة.</p>
            <p className="text-[10px] text-neutral-600 mt-1">تطبق الشروط والأحكام الخاصة برفع المقاسات المجاني بمناطق التغطية المعتمدة.</p>
          </div>

          <div className="flex items-center gap-4">
            <a href="#header_main" className="hover:text-gold-400 transition-colors">أعلى الصفحة</a>
            <span className="text-neutral-700">|</span>
            <div className="flex items-center gap-1.5 text-[11px]">
              <span>صنع بحب من قبل</span>
              <strong className="font-extrabold text-gold-400">زين هوم ديزاين</strong>
              <ExternalLink className="w-3 h-3 text-neutral-600" />
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
}

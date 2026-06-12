import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';
import { Eye, ChevronLeft, ChevronRight, X, Sparkles, AlertCircle, ShoppingBag, Send } from 'lucide-react';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Filter gallery items
  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const categories = [
    { id: 'all', name: 'الكل' },
    { id: 'bedding', name: 'مفارش أسرة' },
    { id: 'custom_sofas', name: 'صالونات ومجالس' },
    { id: 'curtains', name: 'ستائر وديكورات' },
    { id: 'accessories', name: 'إكسسوارات وخداديات' },
  ];

  // Next-Previous Navigation in Lightbox
  const handleNextPrev = (direction: 'next' | 'prev') => {
    if (!selectedItem) return;
    const itemsInCurrentTab = filteredItems;
    const currentIndex = itemsInCurrentTab.findIndex((item) => item.id === selectedItem.id);
    if (currentIndex === -1) return;

    let targetIndex = 0;
    if (direction === 'next') {
      targetIndex = (currentIndex + 1) % itemsInCurrentTab.length;
    } else {
      targetIndex = (currentIndex - 1 + itemsInCurrentTab.length) % itemsInCurrentTab.length;
    }
    setSelectedItem(itemsInCurrentTab[targetIndex]);
  };

  const triggerBookProduct = (productTitle: string) => {
    // Scroll to the consultation form
    const formElement = document.getElementById('consultation-form');
    const productInput = document.getElementById('requested_product_field') as HTMLInputElement;
    if (productInput) {
      productInput.value = `الحصول على استشارة تفصيلية ومقاسات لمنتج: ${productTitle}`;
      // dispatch native event to let react state catch it if bound
      productInput.dispatchEvent(new Event('input', { bubbles: true }));
    }

    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Set interactive success toast
    setSuccessToast(`تم حجز اهتمام بـ "${productTitle}". يرجى إتمام مراجعة الاسم ورقم الجوال بالاستمارة أدناه!`);
    setTimeout(() => {
      setSuccessToast(null);
    }, 7000);

    setSelectedItem(null);
  };

  return (
    <section id="gallery-section" className="py-20 bg-[#f9f7f2] relative overflow-hidden">
      
      {/* Aesthetic ambient lighting overlays */}
      <div className="absolute top-[10%] left-[-10%] w-[35rem] h-[35rem] bg-gold-100/20 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[40rem] h-[40rem] bg-gold-200/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-gold-100/50 text-gold-800 px-4 py-1 rounded-full text-xs font-semibold mb-3 border border-gold-200/50">
            <Sparkles className="w-3.5 h-3.5 text-gold-600" />
            <span>كتالوج المنتجات التفاعلي</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-800 tracking-tight leading-tight">
            معرض الحرفية والتميز السكني
          </h2>
          <p className="mt-3 text-base text-charcoal-500 leading-relaxed font-light">
            اضغط على أي صورة لتصفح التفاصيل الدقيقة وحياكة الأقمشة ومواصفاتها، وانتقل بسلاسة بين القطع الحصرية المصممة لبيت العمر.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-gold-600 text-white shadow-md shadow-gold-600/20 transform scale-[1.02]'
                  : 'bg-white hover:bg-gold-50 text-charcoal-700 hover:text-gold-800 border border-charcoal-200/40'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Dynamic Gallery Grid Grid list */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl border border-gold-100/50 transition-all duration-300"
              >
                
                {/* Photo container holding referrerPolicy as per standard constraint */}
                <div className="relative aspect-4/3 overflow-hidden bg-charcoal-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 filter brightness-[0.95] group-hover:brightness-[0.85]"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Floating category badge */}
                  <div className="absolute top-4 right-4 bg-charcoal-950/80 backdrop-blur-md text-gold-300 text-xs font-semibold px-3.5 py-1.5 rounded-full border border-gold-400/20">
                    {item.categoryAr}
                  </div>

                  {/* Dark Elegant Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <button
                      onClick={() => setSelectedItem(item)}
                      className="inline-flex items-center justify-center gap-2 bg-white text-charcoal-950 px-5 py-3 rounded-xl font-bold hover:bg-gold-100 transition-all duration-200 transform translate-y-4 group-hover:translate-y-0 shadow-lg cursor-pointer text-sm"
                    >
                      <Eye className="w-4 h-4 ml-1 text-gold-600" />
                      <span>معاينة تفاصيل المنسوجات</span>
                    </button>
                  </div>
                </div>

                {/* Info summary Card banner */}
                <div className="p-6 text-right">
                  <h3 className="text-xl font-bold text-charcoal-900 group-hover:text-gold-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-charcoal-500 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                  
                  <div className="mt-4 pt-4 border-t border-gold-50 flex items-center justify-between">
                    <span className="text-xs text-gold-600 font-bold bg-gold-50/50 px-2.5 py-1 rounded">
                      تفصيل وتعديل مقاسات متاح
                    </span>
                    <button
                      onClick={() => setSelectedItem(item)}
                      className="text-xs font-semibold text-charcoal-700 hover:text-gold-600 flex items-center gap-1 cursor-pointer"
                    >
                      <span>تصفح الكتالوج التقني</span>
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Fallback empty view */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-charcoal-200/60 max-w-lg mx-auto">
            <AlertCircle className="w-12 h-12 text-gold-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-charcoal-800">قريباً في المعرض</h3>
            <p className="text-sm text-charcoal-500 mt-1">تجري حياكة وتصوير موديلات جديدة الآن، تفضل بحجز موعد لمعاينة الأقمشة الحية.</p>
          </div>
        )}

      </div>

      {/* Advanced Lightbox Modal & Fabric Details Lookup */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
            {/* Backdrop cover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-charcoal-950/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <div className="min-h-screen px-4 py-8 flex items-center justify-center relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 30 }}
                transition={{ type: 'spring', damping: 25, stiffness: 180 }}
                className="bg-white rounded-3xl w-full max-w-5xl shadow-2xl overflow-hidden border border-gold-200/30 relative z-10"
              >
                
                {/* Close Button top-left absolute */}
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 left-4 z-25 bg-black/40 hover:bg-black/60 text-white p-2.5 rounded-full transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                  
                  {/* Right side: Splendid Photo Gallery and Flipper */}
                  <div className="lg:col-span-6 relative bg-charcoal-950 flex flex-col justify-between p-4 min-h-[350px] lg:min-h-[500px]">
                    
                    {/* Background canvas of matching visual */}
                    <div className="absolute inset-0 z-0 opacity-40">
                      <img
                        src={selectedItem.image}
                        alt="bg Blur"
                        className="w-full h-full object-cover blur-md"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Actual Showcase Photo */}
                    <div className="relative z-10 my-auto flex items-center justify-center">
                      <img
                        src={selectedItem.image}
                        alt={selectedItem.title}
                        className="max-h-[380px] lg:max-h-[440px] w-auto object-contain rounded-2xl shadow-xl border-4 border-white/20"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Flipper Controls for Catalog flow */}
                    <div className="relative z-10 flex items-center justify-between mt-auto pt-4 border-t border-white/10">
                      
                      <button
                        onClick={() => handleNextPrev('prev')}
                        className="flex items-center gap-1.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 active:bg-white/30 px-3 py-2 rounded-lg transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                        <span>السابق</span>
                      </button>

                      <span className="text-xs text-gold-200 font-mono tracking-wider font-semibold">
                        المنسوجات الحصرية وعينات الألياف
                      </span>

                      <button
                        onClick={() => handleNextPrev('next')}
                        className="flex items-center gap-1.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 active:bg-white/30 px-3 py-2 rounded-lg transition-colors cursor-pointer"
                      >
                        <span>التالي</span>
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                    </div>
                  </div>

                  {/* Left side: Luxury Specifications & Context Details */}
                  <div className="lg:col-span-6 p-6 sm:p-8 text-right flex flex-col justify-between max-h-[85vh] lg:max-h-[600px] overflow-y-auto">
                    <div>
                      <div className="flex items-center gap-1.5 text-gold-600 font-bold text-xs mb-2">
                        <Sparkles className="w-4 h-4 ml-0.5" />
                        <span>{selectedItem.categoryAr} — مجموعة زين نوبل</span>
                      </div>
                      
                      <h3 className="text-2xl font-extrabold text-charcoal-950 mb-3">
                        {selectedItem.title}
                      </h3>

                      <p className="text-sm text-charcoal-600 leading-relaxed mb-6">
                        {selectedItem.description}
                      </p>

                      {/* Fabric highlights */}
                      <div className="mb-6">
                        <h4 className="text-xs font-bold text-charcoal-900 uppercase tracking-widest border-b border-gold-100 pb-2 mb-3">
                          أبرز ميزات القطعة والتشطيبات الفنية:
                        </h4>
                        <ul className="space-y-2">
                          {selectedItem.details.map((detail, idx) => (
                            <li key={idx} className="flex items-start text-xs text-charcoal-600">
                              <span className="w-1.5 h-1.5 rounded-full bg-gold-500 mt-1.5 ml-2 shrink-0" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technical Specs panel */}
                      <div className="mb-6 bg-gold-50/50 p-4 rounded-xl border border-gold-100/40">
                        <h4 className="text-xs font-extrabold text-gold-800 mb-2">الكتالوج والمواصفات الفنية</h4>
                        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                          {selectedItem.specs.map((spec, sIdx) => (
                            <div key={sIdx} className="border-b border-gold-100/20 pb-1.5">
                              <span className="block text-[10px] text-charcoal-400 font-medium">{spec.label}</span>
                              <span className="text-xs font-bold text-charcoal-800">{spec.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Book Interest actions */}
                    <div className="pt-4 border-t border-gray-100">
                      <div className="flex flex-col sm:flex-row gap-3">
                        <button
                          onClick={() => triggerBookProduct(selectedItem.title)}
                          className="flex-1 bg-gold-600 hover:bg-gold-700 text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm text-center flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
                        >
                          <ShoppingBag className="w-4 h-4 ml-1" />
                          <span>احجز معاينة لهذه الأقمشة بالمقاسات</span>
                        </button>
                        
                        <button
                          onClick={() => {
                            setSelectedItem(null);
                            const contactForm = document.getElementById('consultation-form');
                            if (contactForm) contactForm.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="border border-charcoal-200 hover:bg-charcoal-50 text-charcoal-800 font-semibold py-3 px-4 rounded-xl text-xs text-center transition-colors cursor-pointer"
                        >
                          تواصل سريع
                        </button>
                      </div>
                      <p className="text-[10px] text-center text-charcoal-400 mt-2.5">
                        * تفضل بزيارتنا في صالة عرض ينبع/الرياض، أو احجز زيارة رفع مقاسات مجانية بالموقع.
                      </p>
                    </div>

                  </div>

                </div>

              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Dynamic Toast feedback */}
      <AnimatePresence>
        {successToast && (
          <motion.div
            initial={{ opacity: 0, x: 50, y: 50 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="fixed bottom-6 right-6 z-55 bg-charcoal-900 text-white px-6 py-4 rounded-2xl shadow-2xl border-l-4 border-gold-400 max-w-md text-right flex items-start gap-3"
          >
            <div className="bg-gold-500 text-white p-1.5 rounded-full shrink-0">
              <Send className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-gold-300">تم تسجيل المنتج بنجاح!</p>
              <p className="text-xs mt-1 text-gray-200 leading-relaxed font-light">{successToast}</p>
            </div>
            <button onClick={() => setSuccessToast(null)} className="text-gray-400 hover:text-white shrink-0 mr-auto text-xs font-semibold">
              إغلاق
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, User, Phone, MapPin, ClipboardList, CheckCircle2, ChevronRight, Info } from 'lucide-react';

export default function ConsultationForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    city: 'الرياض',
    serviceType: 'تفصيل ستائر متكاملة',
    fabricType: 'لست متأكداً - أحتاج مساعدة الخبير',
    customProduct: '',
    notes: '',
    preferredDate: '',
    agreedToTerms: true,
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [refNumber, setRefNumber] = useState('');

  // Pre-fill helper listener to capture catalog event triggers
  useEffect(() => {
    const handleCaptureProductEvent = () => {
      const targetInput = document.getElementById('requested_product_field') as HTMLInputElement;
      if (targetInput && targetInput.value) {
        setFormData((prev) => ({
          ...prev,
          customProduct: targetInput.value,
        }));
      }
    };

    // Use a small interval to poll the micro dom input transfer value safely
    const interval = setInterval(handleCaptureProductEvent, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) {
      errors.fullName = 'يرجى كتابة الاسم الثلاثي بالكامل لتسجيل الاستمارة';
    } else if (formData.fullName.trim().length < 5) {
      errors.fullName = 'الاسم يجب أن يكون ثلاثياً واضحاً لضمان الاستشارة';
    }

    if (!formData.phone.trim()) {
      errors.phone = 'رقم الجوال مطلوب للتواصل معك';
    } else {
      const saudiPhoneRegex = /^(05|5)\d{8}$/;
      if (!saudiPhoneRegex.test(formData.phone.trim())) {
        errors.phone = 'يرجى كتابة رقم جوال سعودي صحيح (مثال: 05XXXXXXXX)';
      }
    }

    if (!formData.preferredDate) {
      errors.preferredDate = 'يرجى اختيار تاريخ مناسب للزيارة أو المكالمة';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate luxury API call safely
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Generate typical reference code
      setRefNumber(`ZEIN-${Math.floor(100000 + Math.random() * 900000)}`);
    }, 1800);
  };

  const resetForm = () => {
    setFormData({
      fullName: '',
      phone: '',
      city: 'الرياض',
      serviceType: 'تفصيل ستائر متكاملة',
      fabricType: 'لست متأكداً - أحتاج مساعدة الخبير',
      customProduct: '',
      notes: '',
      preferredDate: '',
      agreedToTerms: true,
    });
    // also clear global input holding
    const targetInput = document.getElementById('requested_product_field') as HTMLInputElement;
    if (targetInput) targetInput.value = '';

    setIsSubmitted(false);
    setFormErrors({});
  };

  return (
    <section id="consultation-form" className="py-24 bg-gradient-to-br from-charcoal-900 via-charcoal-950 to-black text-white relative overflow-hidden">
      
      {/* Absolute elegant gold background circular flares */}
      <div className="absolute top-[-20%] right-[-10%] w-[35rem] h-[35rem] bg-gold-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-30%] left-[-10%] w-[40rem] h-[40rem] bg-gold-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Board */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 bg-gold-400/10 text-gold-300 px-4 py-1.5 rounded-full text-xs font-semibold mb-3 border border-gold-400/20">
            <Calendar className="w-3.5 h-3.5" />
            <span>الحرفية المخصصة في خدمة بيتك</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            اطلب استشارة مجانية ورفعاً للمقاسات
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto font-light leading-relaxed">
            سواء كنت ترغب في مراجعة الأنسجة، أو أخذ مقاسات النوافذ الكبرى، مهندسونا مستعدون لزيارتك بالمنزل مجاناً مصحوبين بالعينات الواقعية لجميع الأقمشة والكتلوجات.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="form-container"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white/5 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl"
            >
              
              {/* Invisible hidden bridge input to receive catalog data transfers */}
              <input
                type="hidden"
                id="requested_product_field"
                defaultValue=""
              />

              <form onSubmit={handleFormSubmit} className="space-y-6">
                
                {/* Captured custom product notice banner if present */}
                {formData.customProduct && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-gold-500/10 border border-gold-400/40 p-4 rounded-xl text-xs sm:text-sm text-gold-200 flex items-start gap-2.5 text-right"
                  >
                    <Info className="w-5 h-5 text-gold-300 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-white">منتج محدد للمعينة الحية:</p>
                      <p className="mt-1 font-mono text-neutral-100">{formData.customProduct}</p>
                      <button
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, customProduct: '' }))}
                        className="text-[10px] underline text-gold-400 hover:text-gold-200 font-semibold mt-2 block cursor-pointer"
                      >
                        إلغاء التحديد لمشروع تفصيل عام
                      </button>
                    </div>
                  </motion.div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Full Name input */}
                  <div className="text-right">
                    <label className="block text-xs font-bold text-neutral-300 mb-2 flex items-center gap-1.5 justify-start">
                      <User className="w-3.5 h-3.5 text-gold-400" />
                      <span>الاسم بالكامل (ثلاثي) *</span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="مثال: أحمد عبد الله الرويلي"
                        className={`w-full px-4 py-3.5 rounded-xl bg-charcoal-900/50 border text-white text-sm focus:outline-hidden focus:ring-2 focus:ring-gold-500 text-right ${
                          formErrors.fullName ? 'border-red-400' : 'border-white/15 hover:border-white/30'
                        }`}
                      />
                    </div>
                    {formErrors.fullName && (
                      <p className="text-red-400 text-xs mt-1.5 font-semibold">{formErrors.fullName}</p>
                    )}
                  </div>

                  {/* Saudi Phone Number input */}
                  <div className="text-right">
                    <label className="block text-xs font-bold text-neutral-300 mb-2 flex items-center gap-1.5 justify-start">
                      <Phone className="w-3.5 h-3.5 text-gold-400" />
                      <span>رقم الجوال النشط (واتساب) *</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="05xxxxxxxx"
                      maxLength={10}
                      className={`w-full px-4 py-3.5 rounded-xl bg-charcoal-900/50 border text-white text-sm focus:outline-hidden focus:ring-2 focus:ring-gold-500 text-left font-mono ${
                        formErrors.phone ? 'border-red-400' : 'border-white/15 hover:border-white/30'
                      }`}
                    />
                    {formErrors.phone && (
                      <p className="text-red-400 text-xs mt-1.5 font-semibold">{formErrors.phone}</p>
                    )}
                  </div>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* City selector */}
                  <div className="text-right">
                    <label className="block text-xs font-bold text-neutral-300 mb-2 flex items-center gap-1.5 justify-start">
                      <MapPin className="w-3.5 h-3.5 text-gold-400" />
                      <span>المنطقة / المدينة *</span>
                    </label>
                    <select
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-charcoal-950 border border-white/15 text-white text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-gold-500 text-right"
                    >
                      <option value="الرياض">الرياض (مقر المشاغل والفرع)</option>
                      <option value="جدة">جدة والمنطقة الغربية</option>
                      <option value="المنطقة الشرقية">المنطقة الشرقية (الدمام/الخبر)</option>
                      <option value="ينبع">ينبع (تغطية خاصة)</option>
                      <option value="المدينة المنورة">المدينة المنورة</option>
                      <option value="مكة المكرمة">مكة المكرمة</option>
                      <option value="أخرى">أخرى (اتصال هاتفي فقط)</option>
                    </select>
                  </div>

                  {/* Service type selector */}
                  <div className="text-right">
                    <label className="block text-xs font-bold text-neutral-300 mb-2 flex items-center gap-1.5 justify-start">
                      <ClipboardList className="w-3.5 h-3.5 text-gold-400" />
                      <span>الخدمة المطلوبة *</span>
                    </label>
                    <select
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-charcoal-950 border border-white/15 text-white text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-gold-500 text-right"
                    >
                      <option value="تفصيل ستائر متكاملة">تفصيل ستائر فاخرة وصالونات</option>
                      <option value="اختيار وشراء مفارش سرير">طلب أطقم مفارش كينج مخصصة</option>
                      <option value="تنجيد كنب وصالونات">تنجيد وصياغة أقمشة صالونات</option>
                      <option value="استشارة تنسيق كاملة">استشارة ألوان متكاملة للمنزل</option>
                    </select>
                  </div>

                  {/* Fabrics collection preference */}
                  <div className="text-right">
                    <label className="block text-xs font-bold text-neutral-300 mb-2 flex items-center gap-1.5 justify-start">
                      <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                      <span>نوع الأقمشة المفضل</span>
                    </label>
                    <select
                      name="fabricType"
                      value={formData.fabricType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-charcoal-950 border border-white/15 text-white text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-gold-500 text-right"
                    >
                      <option value="لست متأكداً - أحتاج مساعدة الخبير">أحتاج مساعدة المهندس</option>
                      <option value="حرير طبيعي إيطالي">حرير طبيعي راقي</option>
                      <option value="كتان بلجيكي معالج">كتان بلجيكي ناعم</option>
                      <option value="قطيفة رويال مخملية">قطيفة مخملية ضد الماء</option>
                      <option value="جاكار نوبيل وشانيل">جاكار منقوش</option>
                    </select>
                  </div>

                </div>

                {/* Nice Visit date time */}
                <div className="text-right">
                  <label className="block text-xs font-bold text-neutral-300 mb-2 flex items-center gap-1.5 justify-start">
                    <Calendar className="w-3.5 h-3.5 text-gold-400" />
                    <span>التاريخ المقترح للزيارة المنزلية / مكالمة التنسيق *</span>
                  </label>
                  <input
                    type="date"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3.5 rounded-xl bg-charcoal-900/50 border text-white text-sm focus:outline-hidden focus:ring-2 focus:ring-gold-500 text-right ${
                      formErrors.preferredDate ? 'border-red-400' : 'border-white/15'
                    }`}
                  />
                  {formErrors.preferredDate && (
                    <p className="text-red-400 text-xs mt-1.5 font-semibold">{formErrors.preferredDate}</p>
                  )}
                </div>

                {/* Custom Notes */}
                <div className="text-right">
                  <label className="block text-xs font-bold text-neutral-300 mb-2">ملاحظات خاصة بمساحة بيتك (طول النوافذ، الموديلات المفضلة)</label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="كتب لنا تفاصيل الغرف، أو أطوال النوافذ لتسهيل إحضار العينات المناسبة لشركتك..."
                    className="w-full px-4 py-3 rounded-xl bg-charcoal-900/50 border border-white/10 text-white text-sm focus:outline-hidden focus:ring-2 focus:ring-gold-500 text-right"
                  />
                </div>

                {/* Privacy agreement checkbox */}
                <div className="flex items-center gap-2 text-right">
                  <input
                    type="checkbox"
                    id="agreedToTerms"
                    checked={formData.agreedToTerms}
                    onChange={(e) => setFormData((prev) => ({ ...prev, agreedToTerms: e.target.checked }))}
                    className="w-4 h-4 rounded text-gold-600 focus:ring-gold-500 border-white/20 bg-charcoal-900"
                  />
                  <label htmlFor="agreedToTerms" className="text-xs text-neutral-300">
                    أوافق على قيام فريق المبيعات والرفع الهندسي بالتواصل معي عبر الجوال المسجل لترتيب موعد الزيارة المجانية.
                  </label>
                </div>

                {/* Submitting Buttons controller */}
                <div className="pt-4 border-t border-white/10 flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto bg-gradient-to-l from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 disabled:from-neutral-600 disabled:to-neutral-500 text-white font-bold px-10 py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-gold-500/10 hover:shadow-gold-500/25 transition-all text-sm sm:text-base cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>جاري تسجيل طلبك الفاخر...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5 ml-1 text-amber-200" />
                        <span>إرسال وتأكيد الطلب مجاناً</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success-receipt"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white text-charcoal-900 rounded-3xl p-6 sm:p-10 shadow-3xl text-center border-2 border-gold-300 max-w-2xl mx-auto"
            >
              
              <div className="w-20 h-20 bg-gold-100 text-gold-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-charcoal-950">
                تهانينا، تم تأكيد موعدك بنجاح!
              </h3>
              
              <p className="mt-3 text-sm text-charcoal-500 leading-relaxed max-w-lg mx-auto">
                تم استلام طلب الاستشارة وتأكيد حجز الزيارة المجانية لرفع المقاسات لصالح <strong className="font-semibold text-charcoal-900">{formData.fullName}</strong>. تم تكليف مستشار التنسيق بالتواصل معكم خلال ساعة.
              </p>

              {/* Receipt Specs Box */}
              <div className="my-8 p-6 bg-[#faf9f6] rounded-2xl border border-gold-100 text-right space-y-3.5">
                
                <div className="flex items-center justify-between border-b border-gold-100/50 pb-2.5">
                  <span className="text-xs text-charcoal-400 font-bold">الرقم المرجعي للطلب:</span>
                  <span className="text-sm font-extrabold text-gold-700 font-mono tracking-wider">{refNumber}</span>
                </div>

                <div className="flex items-center justify-between border-b border-gold-100/50 pb-2.5">
                  <span className="text-xs text-charcoal-400">المدينة المحددة:</span>
                  <span className="text-xs sm:text-sm font-bold text-charcoal-800">{formData.city}</span>
                </div>

                <div className="flex items-center justify-between border-b border-gold-100/50 pb-2.5">
                  <span className="text-xs text-charcoal-400">الخدمة المستهدفة:</span>
                  <span className="text-xs sm:text-sm font-bold text-charcoal-800">{formData.serviceType}</span>
                </div>

                {formData.customProduct && (
                  <div className="flex items-center justify-between border-b border-gold-100/50 pb-2.5">
                    <span className="text-xs text-charcoal-400">المنتج المستعلم عنه:</span>
                    <span className="text-xs font-semibold text-gold-600 font-mono">{formData.customProduct}</span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="text-xs text-charcoal-400">تاريخ الزيارة/الاتصال المقترح:</span>
                  <span className="text-xs sm:text-sm font-bold text-charcoal-800 font-mono">{formData.preferredDate}</span>
                </div>

              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={`https://wa.me/966500000000?text=مرحباً زين هوم، أود تأكيد طلبي بالرمز ${refNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold py-3 px-6 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md"
                >
                  <span>تأكيد عاجل عبر واتساب مبيعات</span>
                </a>
                
                <button
                  onClick={resetForm}
                  className="bg-charcoal-100 hover:bg-charcoal-200 text-charcoal-800 font-semibold py-3 px-6 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>تقديم طلب جديد</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

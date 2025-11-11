import { useState } from 'react';
import { motion } from 'framer-motion'
import {
  PageAnimation,
  StaggerContainer,
  StaggerItem,
  fadeInUp,
  fadeInScale,
  cardHover,
  buttonHover,
  AnimatedCard,
  LoadingSpinner,
} from '../../animations';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('idle');

    // Simulate API call
    await new Promise((res) => setTimeout(res, 1800));

    setIsSubmitting(false);
    setStatus('success');
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });

    setTimeout(() => setStatus('idle'), 5000);
  };

  const contactInfo = [
    {
      title: 'الهاتف',
      main: '+20 106 091 7992',
      sub: 'متاح من 9 صباحاً إلى 6 مساءً',
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 5h2l.4 2M6 11a9 9 0 019 9m-9-9a9 9 0 019-9m-9 9h12"
        />
      ),
    },
    {
      title: 'البريد الإلكتروني',
      main: 'info@protacta.com',
      sub: 'رد سريع خلال 24 ساعة',
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      ),
    },
    {
      title: 'العنوان',
      main: 'المحمودية، البحيرة، مصر',
      sub: 'شارع الثورة، المحمودية 22718',
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      ),
    },
    {
      title: 'ساعات العمل',
      main: 'الأحد - الخميس',
      sub: '9:00 ص - 6:00 م',
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      ),
    },
  ];

  const subjects = [
    'استفسار عن المنتجات',
    'الدعم الفني',
    'الشكاوى والاقتراحات',
    'الشراكة والتعاون',
    'أسئلة عامة',
  ];

  return (
    <PageAnimation className="min-h-screen bg-bg-primary py-16">
      <div className="container mx-auto px-4 max-w-7xl">

        {/* ==== Premium Hero Header ==== */}
        <motion.header
          className="text-center mb-16"
          variants={fadeInUp}
          initial="initial"
          animate="animate"
        >
          <motion.div
            className="inline-flex items-center gap-3 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="w-2 h-12 bg-gradient-to-b from-accent-gold to-accent-gold-dark rounded-full"></div>
            <div className="w-1 h-8 bg-accent-silver rounded-full"></div>
            <div className="w-2 h-12 bg-gradient-to-b from-accent-gold to-accent-gold-dark rounded-full"></div>
          </motion.div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-text-primary mb-6 relative">
            <span>
              تواصل معنا
            </span>
            <motion.div
              className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-accent-gold via-accent-emerald to-accent-sapphire rounded-full"
              initial={{ width: 0 }}
              animate={{ width: 96 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
          </h1>
          
          <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            نحن هنا لمساعدتك! تواصل مع فريق الدعم لدينا لأي استفسارات أو أسئلة
          </p>
        </motion.header>

        {/* ==== Main Grid Layout ==== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">

          {/* ==== Premium Contact Info Sidebar ==== */}
          <aside className="lg:col-span-1">
            <StaggerContainer className="space-y-6">
              {contactInfo.map((item, idx) => (
                <StaggerItem key={idx}>
                  <motion.div
                    className="group relative"
                    whileHover="hover"
                    initial="initial"
                    animate="animate"
                  >
                    {/* Background Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-accent-emerald/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100" />
                    
                    <AnimatedCard
                      className="relative bg-bg-card backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-border-glass
                                 group-hover:shadow-xl group-hover:shadow-primary-500/10 transition-all duration-500
                                 group-hover:border-primary-500/30 group-hover:scale-[1.02]"
                      variants={cardHover}
                    >
                      <div className="flex items-start gap-4">
                        {/* Premium Icon Container */}
                        <motion.div
                          className="relative bg-gradient-to-br from-primary-500 to-primary-700 p-3 rounded-xl text-white shadow-lg"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-xl" />
                          <svg className="w-6 h-6 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {item.icon}
                          </svg>
                        </motion.div>

                        <div className="flex-1">
                          <h3 className="font-semibold text-text-primary text-lg mb-2">
                            {item.title}
                          </h3>
                          <p className="text-primary-600 dark:text-primary-400 font-medium text-base mb-2">
                            {item.main}
                          </p>
                          <p className="text-text-muted text-sm">{item.sub}</p>
                        </div>
                      </div>
                    </AnimatedCard>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            {/* ==== Interactive Map Card ==== */}
            <motion.div
              variants={fadeInScale}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-50px" }}
              className="mt-8 group"
            >
              <div className="relative bg-bg-card backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-border-glass
                            group-hover:shadow-xl transition-all duration-500 overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-emerald/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <h3 className="font-semibold text-text-primary text-lg mb-4 relative z-10">
                  موقعنا على الخريطة
                </h3>
                <div className="bg-gradient-to-br from-secondary-50 to-secondary-100 dark:from-secondary-800 dark:to-secondary-900 
                              rounded-xl h-48 flex flex-col items-center justify-center gap-4 relative overflow-hidden">
                  
                  {/* Animated Map Dots */}
                  <div className="absolute inset-0">
                    {[...Array(15)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-primary-500/30 rounded-full"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                          scale: [0, 1, 0],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 2 + Math.random() * 2,
                          repeat: Infinity,
                          delay: Math.random() * 2,
                        }}
                      />
                    ))}
                  </div>

                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="relative">
                      <div className="absolute inset-0 bg-accent-gold rounded-full blur-md opacity-50" />
                      <svg className="w-12 h-12 text-primary-600 dark:text-primary-400 relative z-10" 
                           fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                  </motion.div>
                  
                  <p className="text-text-secondary text-sm relative z-10">خريطة تفاعلية قريباً</p>
                  
                  {/* Interactive Pulse Effect */}
                  <motion.div
                    className="absolute inset-0 border-2 border-primary-500/20 rounded-xl"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                </div>
              </div>
            </motion.div>
          </aside>

          {/* ==== Premium Contact Form ==== */}
          <section className="lg:col-span-2">
            <motion.div
              variants={fadeInScale}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-50px" }}
              className="relative"
            >
              {/* Form Background Effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-accent-emerald/5 to-accent-sapphire/5 rounded-2xl blur-3xl" />
              
              <div className="relative bg-bg-card backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-border-glass
                            hover:shadow-glow transition-all duration-500">

                {/* Success Toast */}
                {status === 'success' && (
                  <motion.div
                    initial={{ x: 300, opacity: 0, scale: 0.8 }}
                    animate={{ x: 0, opacity: 1, scale: 1 }}
                    exit={{ x: 300, opacity: 0, scale: 0.8 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="mb-6 bg-gradient-to-r from-success-50 to-success-100 dark:from-success-900/20 dark:to-success-800/20 
                               border border-success-200 dark:border-success-700 rounded-2xl p-4 flex items-center gap-3 shadow-lg"
                  >
                    <div className="bg-success-500 p-2 rounded-full">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-success-800 dark:text-success-200 font-semibold">
                        تم إرسال الرسالة بنجاح!
                      </p>
                      <p className="text-success-600 dark:text-success-400 text-sm">
                        سنقوم بالرد عليك في أقرب وقت ممكن
                      </p>
                    </div>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">

                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div variants={fadeInUp} initial="initial" animate="animate" transition={{ delay: 0.1 }}>
                      <label className="block text-sm font-semibold text-text-primary mb-3 flex items-center gap-2">
                        <span className="w-2 h-2 bg-accent-gold rounded-full"></span>
                        الاسم الكامل *
                      </label>
                      <div className="relative group">
                        <input
                          type="text"
                          name="name"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="أدخل اسمك الكامل"
                          className="w-full pl-12 pr-4 py-4 rounded-xl border border-border-primary
                                     bg-bg-primary/50 text-text-primary placeholder-text-muted
                                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                                     transition-all duration-300 backdrop-blur-sm group-hover:border-primary-500/50
                                     shadow-sm group-hover:shadow-md"
                        />
                        <motion.div
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-hover:text-primary-500 transition-colors"
                          whileHover={{ scale: 1.1 }}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </motion.div>
                      </div>
                    </motion.div>

                    <motion.div variants={fadeInUp} initial="initial" animate="animate" transition={{ delay: 0.15 }}>
                      <label className="block text-sm font-semibold text-text-primary mb-3 flex items-center gap-2">
                        <span className="w-2 h-2 bg-accent-emerald rounded-full"></span>
                        البريد الإلكتروني *
                      </label>
                      <div className="relative group">
                        <input
                          type="email"
                          name="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="example@domain.com"
                          className="w-full pl-12 pr-4 py-4 rounded-xl border border-border-primary
                                     bg-bg-primary/50 text-text-primary placeholder-text-muted
                                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                                     transition-all duration-300 backdrop-blur-sm group-hover:border-primary-500/50
                                     shadow-sm group-hover:shadow-md"
                        />
                        <motion.div
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-hover:text-primary-500 transition-colors"
                          whileHover={{ scale: 1.1 }}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </motion.div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Phone & Subject Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div variants={fadeInUp} initial="initial" animate="animate" transition={{ delay: 0.2 }}>
                      <label className="block text-sm font-semibold text-text-primary mb-3 flex items-center gap-2">
                        <span className="w-2 h-2 bg-accent-sapphire rounded-full"></span>
                        رقم الهاتف
                      </label>
                      <div className="relative group">
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+20 123 456 7890"
                          className="w-full pl-12 pr-4 py-4 rounded-xl border border-border-primary
                                     bg-bg-primary/50 text-text-primary placeholder-text-muted
                                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                                     transition-all duration-300 backdrop-blur-sm group-hover:border-primary-500/50
                                     shadow-sm group-hover:shadow-md"
                        />
                        <motion.div
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-hover:text-primary-500 transition-colors"
                          whileHover={{ scale: 1.1 }}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h2l.4 2M6 11a9 9 0 019 9m-9-9a9 9 0 019-9m-9 9h12" />
                          </svg>
                        </motion.div>
                      </div>
                    </motion.div>

                    <motion.div variants={fadeInUp} initial="initial" animate="animate" transition={{ delay: 0.25 }}>
                      <label className="block text-sm font-semibold text-text-primary mb-3 flex items-center gap-2">
                        <span className="w-2 h-2 bg-accent-rose-gold rounded-full"></span>
                        موضوع الرسالة *
                      </label>
                      <div className="relative group">
                        <select
                          name="subject"
                          required
                          value={form.subject}
                          onChange={handleChange}
                          className="w-full px-4 py-4 rounded-xl border border-border-primary
                                     bg-bg-primary/50 text-text-primary focus:outline-none
                                     focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                                     transition-all duration-300 backdrop-blur-sm group-hover:border-primary-500/50
                                     shadow-sm group-hover:shadow-md appearance-none"
                        >
                          <option value="">اختر موضوع الرسالة</option>
                          {subjects.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Message Field */}
                  <motion.div variants={fadeInUp} initial="initial" animate="animate" transition={{ delay: 0.3 }}>
                    <label className="block text-sm font-semibold text-text-primary mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 bg-accent-gold rounded-full"></span>
                      الرسالة *
                    </label>
                    <div className="relative group">
                      <textarea
                        name="message"
                        required
                        rows={6}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="اكتب رسالتك هنا... نحن هنا للإستماع إليك"
                        className="w-full pl-12 pr-4 py-4 rounded-xl border border-border-primary
                                   bg-bg-primary/50 text-text-primary placeholder-text-muted
                                   focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                                   transition-all duration-300 backdrop-blur-sm group-hover:border-primary-500/50
                                   shadow-sm group-hover:shadow-md resize-none"
                      />
                      <motion.div
                        className="absolute left-4 top-4 text-text-muted group-hover:text-primary-500 transition-colors"
                        whileHover={{ scale: 1.1 }}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Premium Submit Button */}
                  <motion.div variants={fadeInUp} initial="initial" animate="animate" transition={{ delay: 0.35 }}>
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full relative bg-gradient-to-r from-primary-600 via-primary-500 to-primary-700
                                 hover:from-primary-700 hover:via-primary-600 hover:to-primary-800
                                 disabled:from-secondary-400 disabled:to-secondary-500 disabled:cursor-not-allowed
                                 text-white font-bold py-4 rounded-xl
                                 flex items-center justify-center gap-3
                                 shadow-lg hover:shadow-xl hover:shadow-primary-500/25
                                 transition-all duration-500 text-lg group overflow-hidden"
                      whileHover={!isSubmitting ? { scale: 1.02, y: -2 } : {}}
                      whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                    >
                      {/* Button Shine Effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                                    -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] 
                                    transition-transform duration-1000" />
                      
                      {isSubmitting ? (
                        <>
                          <LoadingSpinner size="small" />
                          <span>جاري الإرسال...</span>
                        </>
                      ) : (
                        <>
                          <motion.svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            whileHover={{ x: 4 }}
                            transition={{ type: "spring", stiffness: 400 }}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                          </motion.svg>
                          <span>إرسال الرسالة</span>
                        </>
                      )}
                    </motion.button>
                    
                    {/* Form Submission Note */}
                    <p className="text-center text-text-muted text-sm mt-4">
                      سيتم الرد على رسالتك خلال 24 ساعة عمل
                    </p>
                  </motion.div>
                </form>
              </div>
            </motion.div>
          </section>
        </div>
      </div>
    </PageAnimation>
  );
}
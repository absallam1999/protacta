import { motion } from 'framer-motion';
import { PageAnimation, fadeInUp, StaggerContainer, StaggerItem } from '../../animations';

const floatingIcons = [
  { 
    d: 'M12 14l9-5-9-5 9 5z', 
    delay: 0, 
    color: 'text-blue-500/5',
    duration: 20,
    xStart: '10%',
    xEnd: '15%'
  },
  { 
    d: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', 
    delay: 1.2, 
    color: 'text-emerald-500/5',
    duration: 22,
    xStart: '80%',
    xEnd: '75%'
  },
  { 
    d: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z', 
    delay: 2.4, 
    color: 'text-blue-600/5',
    duration: 24,
    xStart: '50%',
    xEnd: '55%'
  },
  { 
    d: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z', 
    delay: 0.8, 
    color: 'text-yellow-500/5',
    duration: 18,
    xStart: '30%',
    xEnd: '25%'
  },
  { 
    d: 'M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', 
    delay: 1.8, 
    color: 'text-blue-500/5',
    duration: 26,
    xStart: '70%',
    xEnd: '65%'
  },
];

// Icon replacements for emojis
const iconMap = {
  eye: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z',
  edit: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z',
  trash: 'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16',
  email: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  document: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  search: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
};

export default function PrivacyPage() {
  return (
    <PageAnimation className="min-h-screen bg-white dark:bg-gray-900 relative overflow-hidden">

      {/* Enhanced Floating Background Icons */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {floatingIcons.map((icon, i) => (
          <motion.svg
            key={i}
            className={`absolute w-16 h-16 ${icon.color}`}
            fill="currentColor"
            viewBox="0 0 24 24"
            initial={{ 
              x: icon.xStart, 
              y: '-100px', 
              rotate: 0,
            }}
            animate={{
              y: '120vh',
              x: icon.xEnd,
              rotate: 360,
            }}
            transition={{
              duration: icon.duration,
              repeat: Infinity,
              delay: icon.delay,
              ease: 'linear',
            }}
            style={{ 
              filter: 'blur(0.5px)'
            }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={icon.d} />
          </motion.svg>
        ))}
      </div>

      {/* Premium Hero Section */}
      <section className="relative py-20 md:py-28 z-10 bg-gradient-to-b from-gray-50/50 to-transparent dark:from-gray-800/50">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div 
            variants={fadeInUp} 
            initial="initial" 
            animate="animate" 
            className="text-center mb-16"
          >
            {/* Decorative Elements */}
            <motion.div
              className="flex justify-center gap-3 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-12 bg-gradient-to-b from-yellow-400 to-yellow-600 rounded-full"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                />
              ))}
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6">
              <span className="bg-gradient-to-r from-gray-900 via-blue-600 to-emerald-600 bg-clip-text text-transparent dark:from-white dark:via-blue-400 dark:to-emerald-400">
                سياسة الخصوصية
              </span>
            </h1>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-gray-600 dark:text-gray-300">
              <motion.div 
                className="flex items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>آخر تحديث: نوفمبر 2025</span>
              </motion.div>
              
              <motion.div 
                className="flex items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>بياناتك محمية بنظام أمني متكامل</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Quick Navigation */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {[
              { label: 'البيانات المجمعة', href: '#data-collected' },
              { label: 'كيف نستخدم البيانات', href: '#data-usage' },
              { label: 'حقوقك', href: '#your-rights' },
              { label: 'الأمان', href: '#security' }
            ].map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white px-6 py-3 rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ delay: index * 0.1 }}
              >
                {item.label}
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative z-10 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-gray-200 dark:border-gray-700 shadow-2xl"
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.2 }}
          >
            <StaggerContainer className="space-y-12">
              
              {/* Introduction */}
              <StaggerItem>
                <section id="introduction">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="bg-blue-500/10 p-3 rounded-xl">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">المقدمة</h2>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                        في <strong className="text-blue-600">بروتكتا</strong>، نُولي خصوصيتك أهمية قصوى. هذه السياسة توضح كيف نجمع، نستخدم، نحمي، ونشارك بياناتك الشخصية أثناء استخدامك لموقعنا الإلكتروني <code className="bg-blue-500/10 px-2 py-1 rounded">protacta.com</code> وتطبيقنا.
                      </p>
                    </div>
                  </div>
                </section>
              </StaggerItem>

              {/* Data Collected */}
              <StaggerItem>
                <section id="data-collected">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="bg-emerald-500/10 p-3 rounded-xl">
                      <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">البيانات التي نجمعها</h2>
                      <div className="grid md:grid-cols-2 gap-4">
                        {[
                          { 
                            title: 'بيانات الهوية', 
                            items: ['الاسم الكامل', 'رقم الهاتف', 'البريد الإلكتروني'],
                            icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
                            color: 'blue'
                          },
                          { 
                            title: 'بيانات الشحن', 
                            items: ['العنوان التفصيلي', 'المدينة والمحافظة', 'الرمز البريدي'],
                            icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z',
                            color: 'emerald'
                          },
                          { 
                            title: 'بيانات الدفع', 
                            items: ['معالجة آمنة عبر البوابات', 'لا نحتفظ ببيانات البطاقة'],
                            icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
                            color: 'yellow'
                          },
                          { 
                            title: 'بيانات الاستخدام', 
                            items: ['المنتجات المتصفحة', 'مدة الجلسة', 'تحليلات الاستخدام'],
                            icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
                            color: 'blue'
                          }
                        ].map((category, index) => (
                          <motion.div
                            key={category.title}
                            className="bg-gray-50/50 dark:bg-gray-700/50 p-6 rounded-2xl border border-gray-200 dark:border-gray-600 hover:border-blue-500/30 transition-all duration-300"
                            whileHover={{ scale: 1.02 }}
                          >
                            <div className="flex items-center gap-3 mb-3">
                              <div className={`bg-${category.color}-500/10 p-2 rounded-lg`}>
                                <svg className={`w-5 h-5 text-${category.color}-600`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={category.icon} />
                                </svg>
                              </div>
                              <h3 className="font-bold text-gray-900 dark:text-white">{category.title}</h3>
                            </div>
                            <ul className="space-y-2 text-gray-600 dark:text-gray-300 text-sm">
                              {category.items.map((item, i) => (
                                <li key={i} className="flex items-center gap-2">
                                  <div className="w-1.5 h-1.5 bg-current rounded-full opacity-50"></div>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              </StaggerItem>

              {/* Data Usage */}
              <StaggerItem>
                <section id="data-usage">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="bg-blue-600/10 p-3 rounded-xl">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">كيف نستخدم بياناتك</h2>
                      <div className="grid md:grid-cols-2 gap-6">
                        {[
                          {
                            title: 'معالجة الطلبات',
                            description: 'تأكيد الشراء، الشحن، إرسال الفواتير والتحديثات',
                            icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z',
                            progress: 100
                          },
                          {
                            title: 'تحسين الخدمة',
                            description: 'تحليل السلوك لتقديم منتجات موصى بها وتجربة مخصصة',
                            icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
                            progress: 85
                          },
                          {
                            title: 'التواصل',
                            description: 'إشعارات الشحن، العروض الخاصة، استطلاعات الرأي',
                            icon: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z',
                            progress: 75
                          },
                          {
                            title: 'الأمان والحماية',
                            description: 'منع الاحتيال، حماية الحسابات، الكشف عن الأنشطة المشبوهة',
                            icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
                            progress: 95
                          }
                        ].map((usage, index) => (
                          <motion.div
                            key={usage.title}
                            className="bg-gray-50/30 dark:bg-gray-700/30 p-6 rounded-2xl border border-gray-200 dark:border-gray-600 hover:shadow-lg transition-all duration-300"
                            whileHover={{ y: -5 }}
                          >
                            <div className="flex items-center justify-between mb-3">
                              <h3 className="font-bold text-gray-900 dark:text-white">{usage.title}</h3>
                              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={usage.icon} />
                              </svg>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{usage.description}</p>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                              <motion.div
                                className="bg-gradient-to-r from-blue-500 to-emerald-500 h-2 rounded-full"
                                initial={{ width: 0 }}
                                whileInView={{ width: `${usage.progress}%` }}
                                transition={{ duration: 1, delay: index * 0.1 }}
                                viewport={{ once: true }}
                              />
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              </StaggerItem>

              {/* Your Rights */}
              <StaggerItem>
                <section id="your-rights">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="bg-yellow-500/10 p-3 rounded-xl">
                      <svg className="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">حقوقك</h2>
                      <div className="grid md:grid-cols-2 gap-6">
                        {[
                          { 
                            right: 'الوصول إلى بياناتك الشخصية', 
                            icon: iconMap.eye,
                            color: 'text-blue-600'
                          },
                          { 
                            right: 'تصحيح البيانات غير الدقيقة', 
                            icon: iconMap.edit,
                            color: 'text-emerald-600'
                          },
                          { 
                            right: 'حذف البيانات الشخصية', 
                            icon: iconMap.trash,
                            color: 'text-red-600'
                          },
                          { 
                            right: 'سحب الموافقة على التسويق', 
                            icon: iconMap.email,
                            color: 'text-blue-600'
                          },
                          { 
                            right: 'طلب نسخة من بياناتك', 
                            icon: iconMap.document,
                            color: 'text-yellow-600'
                          },
                          { 
                            right: 'معرفة كيفية استخدام البيانات', 
                            icon: iconMap.search,
                            color: 'text-blue-500'
                          }
                        ].map((item, index) => (
                          <motion.div
                            key={item.right}
                            className="flex items-center gap-4 p-4 bg-gray-50/30 dark:bg-gray-700/30 rounded-xl border border-gray-200 dark:border-gray-600 hover:border-blue-500/30 transition-all duration-300"
                            whileHover={{ x: 5 }}
                          >
                            <svg className={`w-6 h-6 ${item.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                            </svg>
                            <span className="text-gray-900 dark:text-white font-medium">{item.right}</span>
                          </motion.div>
                        ))}
                      </div>
                      <div className="mt-6 p-6 bg-gradient-to-r from-blue-500/10 to-emerald-500/10 rounded-2xl border border-blue-500/20">
                        <p className="text-gray-900 dark:text-white font-medium mb-2">للمطالبة بحقوقك:</p>
                        <a 
                          href="mailto:privacy@protacta.com" 
                          className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-bold text-lg inline-flex items-center gap-2"
                        >
                          privacy@protacta.com
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </section>
              </StaggerItem>

              {/* Security */}
              <StaggerItem>
                <section id="security">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="bg-red-500/10 p-3 rounded-xl">
                      <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">الأمان</h2>
                      <div className="bg-gradient-to-r from-blue-500/5 to-emerald-500/5 p-6 rounded-2xl border border-gray-200 dark:border-gray-600">
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                          نستخدم تشفير <strong className="text-blue-600">SSL/TLS 256-bit</strong>، جدران حماية متقدمة، ومراجعات أمنية دورية. بيانات الدفع تُعالج عبر بوابات معتمدة بشهادة <strong className="text-emerald-600">PCI DSS Level 1</strong> - أعلى معايير أمان صناعة البطاقات.
                        </p>
                      </div>
                    </div>
                  </div>
                </section>
              </StaggerItem>

            </StaggerContainer>

            {/* Footer */}
            <motion.div 
              className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-600 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              viewport={{ once: true }}
            >
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
                بروتكتا © {new Date().getFullYear()} - جميع الحقوق محفوظة
              </p>
              <div className="flex flex-wrap justify-center gap-6 text-sm">
                <a href="/contact" className="text-blue-600 hover:text-blue-700 dark:text-blue-400 transition-colors">تواصل معنا</a>
                <a href="/help" className="text-blue-600 hover:text-blue-700 dark:text-blue-400 transition-colors">مركز المساعدة</a>
                <a href="/terms" className="text-blue-600 hover:text-blue-700 dark:text-blue-400 transition-colors">الشروط والأحكام</a>
                <a href="/cookies" className="text-blue-600 hover:text-blue-700 dark:text-blue-400 transition-colors">سياسة الكوكيز</a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </PageAnimation>
  );
}
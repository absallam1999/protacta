import { motion } from "framer-motion";
import {
  PageAnimation,
  fadeInUp,
  StaggerContainer,
  StaggerItem,
} from "../../animations";

const floatingIcons = [
  {
    d: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707",
    delay: 0,
    color: "text-blue-500/5",
    duration: 20,
    xStart: "10%",
    xEnd: "15%",
  },
  {
    d: "M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07",
    delay: 1.2,
    color: "text-emerald-500/5",
    duration: 22,
    xStart: "80%",
    xEnd: "75%",
  },
  {
    d: "M9.663 17h4.673M12 3v1m8.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
    delay: 2.4,
    color: "text-purple-500/5",
    duration: 24,
    xStart: "50%",
    xEnd: "55%",
  },
  {
    d: "M8 14v5m4-5v5m4-5v5M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z",
    delay: 0.8,
    color: "text-yellow-500/5",
    duration: 18,
    xStart: "30%",
    xEnd: "25%",
  },
  {
    d: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
    delay: 1.8,
    color: "text-red-500/5",
    duration: 26,
    xStart: "70%",
    xEnd: "65%",
  },
];

const iconMap = {
  analytics:
    "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
  settings:
    "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z",
  security:
    "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  personalization:
    "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
  advertising: "M15 13l-3 3m0 0l-3-3m3 3V8m0 13a9 9 0 110-18 9 9 0 010 18z",
  essential:
    "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  functional: "M13 10V3L4 14h7v7l9-11h-7z",
  performance:
    "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
};

export default function CookiesPage() {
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
              y: "-100px",
              rotate: 0,
            }}
            animate={{
              y: "120vh",
              x: icon.xEnd,
              rotate: 360,
            }}
            transition={{
              duration: icon.duration,
              repeat: Infinity,
              delay: icon.delay,
              ease: "linear",
            }}
            style={{
              filter: "blur(0.5px)",
            }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d={icon.d}
            />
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
                  className="w-2 h-12 bg-gradient-to-b from-green-400 to-green-600 rounded-full"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                />
              ))}
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6">
              <span className="bg-gradient-to-r from-gray-900 via-green-600 to-blue-600 bg-clip-text text-transparent dark:from-white dark:via-green-400 dark:to-blue-400">
                سياسة الكوكيز
              </span>
            </h1>

            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-gray-600 dark:text-gray-300">
              <motion.div
                className="flex items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <svg
                  className="w-5 h-5 text-emerald-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>آخر تحديث: نوفمبر 2025</span>
              </motion.div>

              <motion.div
                className="flex items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <svg
                  className="w-5 h-5 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                <span>تحكم في تجربتك مع ملفات تعريف الارتباط</span>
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
              { label: "ما هي الكوكيز", href: "#what-are-cookies" },
              { label: "أنواع الكوكيز", href: "#cookie-types" },
              { label: "كيف نستخدمها", href: "#how-we-use" },
              { label: "إدارة التفضيلات", href: "#manage-preferences" },
              { label: "الخصوصية", href: "#privacy" },
            ].map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white px-6 py-3 rounded-xl hover:bg-green-600 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md"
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
              {/* What are Cookies */}
              <StaggerItem>
                <section id="what-are-cookies">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="bg-green-500/10 p-3 rounded-xl">
                      <svg
                        className="w-6 h-6 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        ما هي ملفات تعريف الارتباط (الكوكيز)؟
                      </h2>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                        ملفات تعريف الارتباط هي ملفات نصية صغيرة تُخزن على جهازك
                        عند زيارة مواقع الويب. تُستخدم هذه الملفات لجعل تجربتك
                        على الإنترنت أفضل من خلال تذكر تفضيلاتك وتحسين أداء
                        الموقع.
                      </p>
                    </div>
                  </div>
                </section>
              </StaggerItem>

              {/* Cookie Types */}
              <StaggerItem>
                <section id="cookie-types">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="bg-blue-500/10 p-3 rounded-xl">
                      <svg
                        className="w-6 h-6 text-blue-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d={iconMap.settings}
                        />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                        أنواع ملفات تعريف الارتباط التي نستخدمها
                      </h2>
                      <div className="grid md:grid-cols-2 gap-6">
                        {[
                          {
                            title: "الكوكيز الأساسية",
                            description:
                              "ضرورية لتشغيل الموقع بشكل صحيح، مثل حفظ تسجيل الدخول وعربة التسوق.",
                            duration: "الجلسة أو سنة",
                            essential: true,
                            icon: iconMap.essential,
                            color: "green",
                          },
                          {
                            title: "كوكيز الأداء",
                            description:
                              "تجمع معلومات حول كيفية استخدام الزوار للموقع لتحسين تجربة التصفح.",
                            duration: "سنتين",
                            essential: false,
                            icon: iconMap.performance,
                            color: "blue",
                          },
                          {
                            title: "كوكيز الوظائف",
                            description:
                              "تذكر تفضيلاتك مثل اللغة والمنطقة لإضفاء طابع شخصي على تجربتك.",
                            duration: "سنة",
                            essential: false,
                            icon: iconMap.functional,
                            color: "purple",
                          },
                          {
                            title: "كوكيز التسويق",
                            description:
                              "تُستخدم لعرض إعلانات ذات صلة باهتماماتك على منصات أخرى.",
                            duration: "90 يوم",
                            essential: false,
                            icon: iconMap.advertising,
                            color: "yellow",
                          },
                        ].map((cookie, index) => (
                          <motion.div
                            key={cookie.title}
                            className="bg-gray-50/30 dark:bg-gray-700/30 p-6 rounded-2xl border border-gray-200 dark:border-gray-600 hover:shadow-lg transition-all duration-300"
                            whileHover={{ y: -5 }}
                          >
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <div
                                  className={`bg-${cookie.color}-500/10 p-2 rounded-lg`}
                                >
                                  <svg
                                    className={`w-5 h-5 text-${cookie.color}-600`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d={cookie.icon}
                                    />
                                  </svg>
                                </div>
                                <h3 className="font-bold text-gray-900 dark:text-white">
                                  {cookie.title}
                                </h3>
                              </div>
                              {cookie.essential && (
                                <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                                  أساسي
                                </span>
                              )}
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
                              {cookie.description}
                            </p>
                            <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                              <span>مدة الصلاحية:</span>
                              <span className="font-medium">
                                {cookie.duration}
                              </span>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              </StaggerItem>

              {/* How We Use Cookies */}
              <StaggerItem>
                <section id="how-we-use">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="bg-purple-500/10 p-3 rounded-xl">
                      <svg
                        className="w-6 h-6 text-purple-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d={iconMap.analytics}
                        />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        كيف نستخدم ملفات تعريف الارتباط
                      </h2>
                      <div className="space-y-6">
                        {[
                          {
                            purpose: "تحسين تجربة المستخدم",
                            examples: [
                              "تذكر تفضيلات اللغة",
                              "حفظ عناصر عربة التسوق",
                              "تذكر بيانات تسجيل الدخول",
                            ],
                            icon: iconMap.personalization,
                            color: "blue",
                          },
                          {
                            purpose: "التحليلات والأبحاث",
                            examples: [
                              "تحليل حركة المرور على الموقع",
                              "قياس فعالية الصفحات",
                              "تحديد مناطق التحسين",
                            ],
                            icon: iconMap.analytics,
                            color: "green",
                          },
                          {
                            purpose: "التسويق والإعلان",
                            examples: [
                              "عرض منتجات ذات صلة",
                              "تخصيص العروض الترويجية",
                              "قياس فعالية الحملات",
                            ],
                            icon: iconMap.advertising,
                            color: "purple",
                          },
                          {
                            purpose: "الأمان والحماية",
                            examples: [
                              "كشف الأنشطة المشبوهة",
                              "منع الاحتيال",
                              "حماية بيانات المستخدمين",
                            ],
                            icon: iconMap.security,
                            color: "red",
                          },
                        ].map((usage, index) => (
                          <motion.div
                            key={usage.purpose}
                            className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-600"
                            whileHover={{ scale: 1.02 }}
                          >
                            <div className="flex items-center gap-3 mb-4">
                              <div
                                className={`bg-${usage.color}-500/10 p-2 rounded-lg`}
                              >
                                <svg
                                  className={`w-5 h-5 text-${usage.color}-600`}
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d={usage.icon}
                                  />
                                </svg>
                              </div>
                              <h3 className="font-bold text-gray-900 dark:text-white text-lg">
                                {usage.purpose}
                              </h3>
                            </div>
                            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                              {usage.examples.map((example, i) => (
                                <li
                                  key={i}
                                  className="flex items-center gap-2 text-sm"
                                >
                                  <div className="w-1.5 h-1.5 bg-current rounded-full opacity-50"></div>
                                  {example}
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

              {/* Manage Preferences */}
              <StaggerItem>
                <section id="manage-preferences">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="bg-yellow-500/10 p-3 rounded-xl">
                      <svg
                        className="w-6 h-6 text-yellow-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d={iconMap.settings}
                        />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                        إدارة تفضيلات ملفات تعريف الارتباط
                      </h2>

                      <div className="grid md:grid-cols-2 gap-6 mb-8">
                        {[
                          {
                            browser: "Google Chrome",
                            steps: [
                              "الإعدادات → الخصوصية والأمان",
                              "ملفات تعريف الارتباط وإعدادات الموقع",
                              "إدارة ملفات تعريف الارتباط",
                            ],
                            icon: "M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
                          },
                          {
                            browser: "Mozilla Firefox",
                            steps: [
                              "الإعدادات → الخصوصية والأمان",
                              "ملفات تعريف الارتباط وبيانات الموقع",
                              "إدارة البيانات",
                            ],
                            icon: "M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z M4 4.5V19a2 2 0 002 2h12a2 2 0 002-2V4.5H4z",
                          },
                          {
                            browser: "Safari",
                            steps: [
                              "التفضيلات → الخصوصية",
                              "إدارة بيانات الموقع",
                              "إزالة أو حظر الكوكيز",
                            ],
                            icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
                          },
                          {
                            browser: "Microsoft Edge",
                            steps: [
                              "الإعدادات → الخصوصية والخدمات",
                              "ملفات تعريف الارتباط",
                              "إدارة ملفات تعريف الارتباط",
                            ],
                            icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
                          },
                        ].map((browser, index) => (
                          <motion.div
                            key={browser.browser}
                            className="bg-gray-50/50 dark:bg-gray-700/50 p-6 rounded-2xl border border-gray-200 dark:border-gray-600"
                            whileHover={{ scale: 1.02 }}
                          >
                            <div className="flex items-center gap-3 mb-4">
                              <svg
                                className="w-6 h-6 text-blue-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d={browser.icon}
                                />
                              </svg>
                              <h3 className="font-bold text-gray-900 dark:text-white">
                                {browser.browser}
                              </h3>
                            </div>
                            <ol className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                              {browser.steps.map((step, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                                    {i + 1}
                                  </span>
                                  {step}
                                </li>
                              ))}
                            </ol>
                          </motion.div>
                        ))}
                      </div>

                      <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 p-6 rounded-2xl border border-green-500/20">
                        <h3 className="font-bold text-gray-900 dark:text-white mb-3 text-xl">
                          أداة إدارة التفضيلات
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                          يمكنك تعديل تفضيلات ملفات تعريف الارتباط في أي وقت
                          باستخدام المتصفح:
                        </p>
                        <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 hover:shadow-lg focus:ring-2 focus:ring-green-500 focus:ring-offset-2">
                          فتح إدارة تفضيلات الكوكيز
                        </button>
                      </div>
                    </div>
                  </div>
                </section>
              </StaggerItem>

              {/* Privacy */}
              <StaggerItem>
                <section id="privacy">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="bg-red-500/10 p-3 rounded-xl">
                      <svg
                        className="w-6 h-6 text-red-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d={iconMap.security}
                        />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        الخصوصية والأمان
                      </h2>
                      <div className="space-y-6">
                        <div className="bg-gradient-to-r from-red-500/5 to-pink-500/5 p-6 rounded-2xl border border-red-500/20">
                          <h3 className="font-bold text-gray-900 dark:text-white mb-3 text-xl">
                            حماية بياناتك
                          </h3>
                          <p className="text-gray-600 dark:text-gray-300">
                            لا تحتوي ملفات تعريف الارتباط على معلومات شخصية يمكن
                            استخدامها لتحديد هويتك. نحن نلتزم بحماية خصوصيتك
                            وفقاً لـ{" "}
                            <a
                              href="/privacy"
                              className="text-blue-600 hover:text-blue-700 dark:text-blue-400 font-medium"
                            >
                              سياسة الخصوصية
                            </a>
                            .
                          </p>
                        </div>

                        <div className="bg-gradient-to-r from-blue-500/5 to-purple-500/5 p-6 rounded-2xl border border-blue-500/20">
                          <h3 className="font-bold text-gray-900 dark:text-white mb-3 text-xl">
                            الالتزام بالقوانين
                          </h3>
                          <p className="text-gray-600 dark:text-gray-300">
                            نلتزم بالقوانين واللوائح المحلية والدولية لحماية
                            البيانات، بما في ذلك اللائحة العامة لحماية البيانات
                            (GDPR) وقوانين الخصوصية في مصر.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </StaggerItem>
            </StaggerContainer>

            {/* Contact Information */}
            <motion.div
              className="mt-12 p-6 bg-gradient-to-r from-blue-500/10 to-green-500/10 border border-blue-500/20 rounded-2xl"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex items-start gap-4">
                <svg
                  className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-lg">
                    أسئلة أو استفسارات؟
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-3">
                    إذا كان لديك أي أسئلة حول سياسة الكوكيز أو تريد المزيد من
                    المعلومات، لا تتردد في التواصل معنا.
                  </p>
                  <a
                    href="mailto:privacy@protacta.com"
                    className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-bold text-lg inline-flex items-center gap-2"
                  >
                    privacy@protacta.com
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>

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
                <a
                  href="/contact"
                  className="text-blue-600 hover:text-blue-700 dark:text-blue-400 transition-colors"
                >
                  تواصل معنا
                </a>
                <a
                  href="/help"
                  className="text-blue-600 hover:text-blue-700 dark:text-blue-400 transition-colors"
                >
                  مركز المساعدة
                </a>
                <a
                  href="/terms"
                  className="text-blue-600 hover:text-blue-700 dark:text-blue-400 transition-colors"
                >
                  الشروط والأحكام
                </a>
                <a
                  href="/privacy"
                  className="text-blue-600 hover:text-blue-700 dark:text-blue-400 transition-colors"
                >
                  سياسة الخصوصية
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </PageAnimation>
  );
}

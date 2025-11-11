import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  FileText,
  Headphones,
  Mail,
  MessageCircle,
  ArrowRight,
  Zap,
  CheckCircle,
  Globe,
  Shield,
  Clock,
  Users,
  Target,
  BarChart3,
  Award,
  Leaf,
  DollarSign,
  Truck,
  Phone,
  Search,
  HelpCircle,
  Settings,
  Download,
  Video,
  Calendar,
  X,
  ChevronDown,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);
  const searchInputRef = useRef(null);

  // Floating orbs
  const FloatingOrbs = () => (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {[
        {
          size: 140,
          x: "10%",
          y: "15%",
          color: "var(--primary-500)",
          delay: 0,
        },
        {
          size: 100,
          x: "85%",
          y: "25%",
          color: "var(--accent-emerald)",
          delay: 0.3,
        },
        { size: 120, x: "70%", y: "60%", color: "var(--info-500)", delay: 0.6 },
        {
          size: 80,
          x: "20%",
          y: "70%",
          color: "var(--warning-500)",
          delay: 0.9,
        },
      ].map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl opacity-15"
          style={{
            width: orb.size,
            height: orb.size,
            background: orb.color,
            left: orb.x,
            top: orb.y,
          }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, delay: orb.delay }}
        />
      ))}
    </div>
  );

  // Stats Section
  const stats = [
    { icon: Users, value: "50000+", label: "عميل سعيد" },
    { icon: Clock, value: "98٪", label: "معدل الرضا" },
    { icon: Award, value: "34/7", label: "دعم فوري" },
    { icon: CheckCircle, value: "2 دقائق", label: "متوسط وقت الرد" },
  ];

  // Help Cards Grid
  const helpCards = [
    {
      icon: BookOpen,
      title: "الدليل الشامل",
      description:
        "دليل شامل يغطي كل ما تحتاجه للبدء في التسوق والاستفادة من خدماتنا",
      features: [
        "دليل الاستخدام الكامل",
        "نصائح وحيل متقدمة",
        "أفضل الممارسات",
        "فيديوهات تعليمية",
      ],
      buttonText: "فتح الدليل",
      buttonIcon: BookOpen,
      color: "blue",
      link: "/guides",
    },
    {
      icon: FileText,
      title: "المستندات والشروط",
      description: "جميع المستندات والشروط والسياسات التي تحتاج لمعرفتها",
      features: [
        "شروط الاستخدام",
        "سياسة الخصوصية",
        "سياسة الإرجاع",
        "شروط الشحن",
      ],
      buttonText: "عرض المستندات",
      buttonIcon: FileText,
      color: "emerald",
      link: "/documents",
    },
    {
      icon: Headphones,
      title: "الدعم الفني",
      description:
        "احصل على مساعدة فورية من فريق الدعم المتخصص على مدار الساعة",
      features: [
        "دردشة مباشرة",
        "دعم عبر الهاتف",
        "البريد الإلكتروني",
        "الفيديو كونفرنس",
      ],
      buttonText: "التواصل الآن",
      buttonIcon: Headphones,
      color: "purple",
      link: "/contact",
    },
    {
      icon: Settings,
      title: "إعدادات الحساب",
      description: "إدارة حسابك، تفضيلاتك، وإعدادات الخصوصية والأمان",
      features: [
        "تحديث الملف الشخصي",
        "إدارة العنوان",
        "تحديث كلمة المرور",
        "إعدادات الإشعارات",
      ],
      buttonText: "إدارة الحساب",
      buttonIcon: Settings,
      color: "yellow",
      link: "/account",
    },
    {
      icon: Truck,
      title: "الشحن والتوصيل",
      description: "تتبع شحناتك، مواعيد التسليم، والسياسات المتعلقة بالتوصيل",
      features: [
        "تتبع الطلبات",
        "مواعيد التسليم",
        "سياسة الشحن",
        "مناطق التغطية",
      ],
      buttonText: "تتبع الطلب",
      buttonIcon: Truck,
      color: "orange",
      link: "/tracking",
    },
    {
      icon: DollarSign,
      title: "المدفوعات والفواتير",
      description: "إدارة مدفوعاتك، الفواتير، واسترداد الأموال بسهولة",
      features: [
        "طرق الدفع",
        "الفواتير والسندات",
        "استرداد الأموال",
        "القسائم والتخفيضات",
      ],
      buttonText: "إدارة المدفوعات",
      buttonIcon: DollarSign,
      color: "green",
      link: "/payments",
    },
  ];

  // FAQ Data for Search
  const allFAQs = [
    {
      question: "كيف يمكنني إنشاء حساب جديد؟",
      answer: 'يمكنك إنشاء حساب جديد بالنقر على "تسجيل" في أعلى الصفحة...',
      category: "الحساب والتسجيل",
    },
    {
      question: "ماذا أفعل إذا نسيت كلمة المرور؟",
      answer: 'انقر على "نسيت كلمة المرور" في صفحة تسجيل الدخول...',
      category: "الحساب والتسجيل",
    },
    {
      question: "كيف أتتبع طلبي؟",
      answer: 'يمكنك تتبع طلبك من خلال "تتبع الطلبات" في حسابك...',
      category: "الطلبات والشحن",
    },
    {
      question: "ما هي مدة التوصيل المتوقعة؟",
      answer: "مدة التوصيل تتراوح بين 1-3 أيام في المدن الرئيسية...",
      category: "الطلبات والشحن",
    },
    {
      question: "ما هي طرق الدفع المتاحة؟",
      answer:
        "نقبل البطاقات الائتمانية، الدفع عند الاستلام، المحافظ الإلكترونية...",
      category: "المدفوعات والأسعار",
    },
    {
      question: "هل الأسعار تشمل الضرائب؟",
      answer: "نعم، جميع الأسعار المعروضة تشمل الضرائب applicable...",
      category: "المدفوعات والأسعار",
    },
  ];

  // Search functionality
  const searchResults = searchQuery
    ? allFAQs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setShowSearchResults(e.target.value.length > 0);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      setShowSearchResults(true);
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    setShowSearchResults(false);
    searchInputRef.current?.focus();
  };

  // FAQ Section
  const faqSections = [
    {
      title: "الحساب والتسجيل",
      icon: Users,
      questions: [
        {
          q: "كيف يمكنني إنشاء حساب جديد؟",
          a: 'يمكنك إنشاء حساب جديد بالنقر على "تسجيل" في أعلى الصفحة وملء المعلومات المطلوبة. سنرسل رمز تحقق إلى بريدك الإلكتروني أو هاتفك.',
        },
        {
          q: "ماذا أفعل إذا نسيت كلمة المرور؟",
          a: 'انقر على "نسيت كلمة المرور" في صفحة تسجيل الدخول واتبع التعليمات لإعادة تعيينها عبر البريد الإلكتروني أو الرسائل النصية.',
        },
        {
          q: "كيف يمكنني تحديث معلومات حسابي؟",
          a: 'اذهب إلى "إعدادات الحساب" من القائمة الرئيسية لتحديث معلوماتك الشخصية، العنوان، وتفضيلات التواصل.',
        },
      ],
    },
    {
      title: "الطلبات والشحن",
      icon: Truck,
      questions: [
        {
          q: "كيف أتتبع طلبي؟",
          a: 'يمكنك تتبع طلبك من خلال "تتبع الطلبات" في حسابك. سنرسل لك أيضًا تحديثات عبر البريد الإلكتروني والرسائل النصية.',
        },
        {
          q: "ما هي مدة التوصيل المتوقعة؟",
          a: "مدة التوصيل تتراوح بين 1-3 أيام في المدن الرئيسية و3-7 أيام للمناطق الأخرى، depending on your location.",
        },
        {
          q: "هل يمكنني تعديل الطلب بعد التأكيد؟",
          a: "نعم، يمكنك تعديل الطلب خلال ساعة من التأكيد. للطلبات المعدلة بعد ذلك، يرجى التواصل مع خدمة العملاء.",
        },
      ],
    },
    {
      title: "المدفوعات والأسعار",
      icon: DollarSign,
      questions: [
        {
          q: "ما هي طرق الدفع المتاحة؟",
          a: "نقبل البطاقات الائتمانية، الدفع عند الاستلام، المحافظ الإلكترونية، والتحويلات البنكية.",
        },
        {
          q: "هل الأسعار تشمل الضرائب؟",
          a: "نعم، جميع الأسعار المعروضة تشمل الضرائب applicable. لا توجد رسوم خفية.",
        },
        {
          q: "كيف يمكنني الاستفادة من العروض والتخفيضات؟",
          a: "يمكنك تطبيق كوبونات الخصم أثناء عملية الدفع. تابع صفحة العروض للحصول على أحدث التخفيضات.",
        },
      ],
    },
  ];

  return (
    <div dir="rtl" className="min-h-screen bg-bg-primary text-text-primary">
      {/* Modern Header with Gradient */}
      <section className="relative overflow-hidden py-16 md:py-24 bg-gradient-to-br from-primary-500 via-primary-600 to-accent-sapphire dark:from-primary-700 dark:via-primary-800 dark:to-primary-900">
        <FloatingOrbs />

        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-24 h-24 bg-white rounded-full"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-white rounded-full"></div>
          <div className="absolute bottom-20 left-20 w-24 h-24 bg-white rounded-full"></div>
          <div className="absolute bottom-40 right-10 w-12 h-12 bg-white rounded-full"></div>
        </div>

        {/* Background animations */}
        <motion.div
          className="absolute top-20 left-10 w-24 h-24 bg-white/10 rounded-full blur-2xl"
          animate={{
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
            transition: { duration: 6, repeat: Infinity },
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-32 h-32 bg-white/10 rounded-full blur-3xl"
          animate={{
            y: [0, 30, 0],
            scale: [1, 1.2, 1],
            transition: { duration: 8, repeat: Infinity },
          }}
        />

        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white px-4 py-2 rounded-full mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <Zap className="w-4 h-4" />
              <span className="font-medium text-sm">مركز المساعدة الشامل</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
            >
              كيف يمكننا{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-accent-silver">
                مساعدتك
              </span>{" "}
              اليوم؟
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-white/90 leading-relaxed mb-8 max-w-3xl mx-auto"
            >
              اكتشف إجابات لجميع استفساراتك، تعلم كيفية الاستفادة القصوى من
              خدماتنا، واحصل على الدعم الفوري عندما تحتاجه
            </motion.p>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="max-w-2xl mx-auto mb-12 relative"
            >
              <form onSubmit={handleSearchSubmit} className="relative">
                <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/70 w-5 h-5" />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="ابحث في الأسئلة الشائعة، الأدلة، أو المواضيع..."
                  className="w-full px-12 py-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent text-base transition-all duration-300"
                  onFocus={() => searchQuery && setShowSearchResults(true)}
                />
              </form>

              {/* Search Results Dropdown */}
              <AnimatePresence>
                {showSearchResults && searchResults.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-bg-card backdrop-blur-lg border border-border-primary rounded-2xl shadow-2xl z-50 max-h-96 overflow-y-auto"
                  >
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm text-text-tertiary">
                          {searchResults.length} نتيجة وجدت
                        </span>
                        <button
                          onClick={clearSearch}
                          className="text-text-tertiary hover:text-text-primary transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      {searchResults.map((result, index) => (
                        <div
                          key={index}
                          className="p-3 rounded-lg hover:bg-bg-secondary transition-colors cursor-pointer border-b border-border-primary last:border-b-0"
                          onClick={() => {
                            setSearchQuery(result.question);
                            setShowSearchResults(false);
                          }}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className="font-semibold text-text-primary text-sm mb-1">
                                {result.question}
                              </h4>
                              <p className="text-text-tertiary text-xs line-clamp-2">
                                {result.answer}
                              </p>
                            </div>
                            <Badge
                              variant="outline"
                              className="text-xs whitespace-nowrap mr-2"
                            >
                              {result.category}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {showSearchResults &&
                searchResults.length === 0 &&
                searchQuery && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-bg-card backdrop-blur-lg border border-border-primary rounded-2xl shadow-2xl z-50 p-4"
                  >
                    <div className="text-center text-text-tertiary">
                      <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p>لم نعثر على نتائج لـ "{searchQuery}"</p>
                      <p className="text-sm mt-1">
                        جرب استخدام كلمات أخرى أو تصفح الفئات أدناه
                      </p>
                    </div>
                  </motion.div>
                )}
            </motion.div>

            {/* Stats Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-all duration-300"
                  whileHover={{ scale: 1.05, y: -2 }}
                >
                  <stat.icon className="w-6 h-6 md:w-8 md:h-8 mx-auto mb-2 text-white" />
                  <div className="text-xl md:text-2xl font-bold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-white/80">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="relative bg-bg-primary overflow-visible">
        <div className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
          {/* Help Cards Grid */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-7xl mx-auto mb-16 lg:mb-20"
          >
            <div className="text-center mb-12 lg:mb-16">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-text-primary mb-4 lg:mb-6">
                كل ما تحتاجه في مكان واحد
              </h2>
              <p className="text-base lg:text-lg xl:text-xl text-text-tertiary leading-relaxed max-w-3xl mx-auto px-4">
                اختر من بين فئات المساعدة المختلفة للعثور على exactly what
                you're looking for
              </p>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
              {helpCards.map((card, i) => {
                const ref = useRef(null);
                const inView = useInView(ref, { once: true, margin: "-100px" });
                const IconComponent = card.icon;
                const ButtonIconComponent = card.buttonIcon;

                return (
                  <motion.div
                    key={i}
                    ref={ref}
                    initial={{ opacity: 0, y: 50 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    className="group"
                  >
                    <div className="h-full bg-bg-card border border-border-primary rounded-3xl p-8 transition-all duration-500 hover:shadow-2xl hover:border-primary-200 dark:hover:border-primary-600 hover:scale-105">
                      {/* Icon */}
                      <div
                        className={`bg-${card.color}-500/10 p-4 rounded-2xl w-16 h-16 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                      >
                        <IconComponent
                          className={`w-8 h-8 text-${card.color}-600`}
                        />
                      </div>

                      {/* Content */}
                      <h3 className="text-2xl font-bold text-text-primary mb-4">
                        {card.title}
                      </h3>

                      <p className="text-text-tertiary leading-relaxed mb-6">
                        {card.description}
                      </p>

                      {/* Features */}
                      <div className="space-y-3 mb-8">
                        {card.features.map((feature, index) => (
                          <div key={index} className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                            <span className="text-text-secondary text-sm">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Button */}
                      <Button
                        className="w-full py-4 text-base font-semibold group/button transition-all duration-300 hover:shadow-lg"
                        style={{
                          background: `var(--${card.color}-500)`,
                        }}
                      >
                        <ButtonIconComponent className="w-5 h-5 ml-2 group-hover/button:scale-110 transition-transform" />
                        {card.buttonText}
                        <ArrowRight className="w-4 h-4 mr-2 group-hover/button:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.section>

          {/* FAQ Section */}
          <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="max-w-6xl mx-auto mb-16 lg:mb-20"
          >
            <div className="text-center mb-12 lg:mb-16">
              <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-text-primary mb-4">
                الأسئلة الشائعة
              </h2>
              <p className="text-base lg:text-lg text-text-tertiary max-w-3xl mx-auto px-4">
                إجابات فورية لأكثر الأسئلة شيوعًا التي تهم عملائنا
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
              {faqSections.map((section, sectionIndex) => (
                <motion.div
                  key={sectionIndex}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: sectionIndex * 0.2 }}
                  className="bg-bg-card backdrop-blur-sm rounded-2xl lg:rounded-3xl p-6 lg:p-8 border border-border-primary hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center gap-3 lg:gap-4 mb-4 lg:mb-6">
                    <div className="bg-primary-500/10 p-2 lg:p-3 rounded-xl">
                      <section.icon className="w-5 h-5 lg:w-6 lg:h-6 text-primary-600" />
                    </div>
                    <h3 className="text-lg lg:text-xl font-bold text-text-primary">
                      {section.title}
                    </h3>
                  </div>

                  <div className="space-y-4 lg:space-y-6">
                    {section.questions.map((faq, faqIndex) => (
                      <div
                        key={faqIndex}
                        className="border-b border-border-primary pb-4 lg:pb-6 last:border-b-0 last:pb-0"
                      >
                        <h4 className="text-base lg:text-lg font-semibold text-text-primary mb-2 lg:mb-3">
                          {faq.q}
                        </h4>
                        <p className="text-text-tertiary leading-relaxed text-sm lg:text-base">
                          {faq.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Contact Banner */}
          <motion.section
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl lg:max-w-5xl mx-auto"
          >
            <div className="bg-gradient-to-r from-primary-500 to-accent-sapphire rounded-2xl lg:rounded-3xl p-8 lg:p-12 text-white text-center relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
              </div>

              <div className="relative z-10">
                <Headphones className="w-12 h-12 lg:w-16 lg:h-16 mx-auto mb-4 lg:mb-6 text-white" />
                <h3 className="text-2xl lg:text-3xl xl:text-4xl font-bold mb-3 lg:mb-4">
                  لا تزال بحاجة للمساعدة؟
                </h3>
                <p className="text-lg lg:text-xl mb-6 lg:mb-8 opacity-90 max-w-2xl mx-auto">
                  فريق الدعم الخاص بنا متاح على مدار الساعة لمساعدتك في أي
                  استفسار
                </p>

                <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 justify-center items-center">
                  <Button
                    size="lg"
                    className="px-6 lg:px-8 py-3 lg:py-4 bg-white text-primary-600 hover:bg-gray-100 hover:text-primary-800 text-base font-semibold group min-w-40 lg:min-w-48"
                  >
                    <MessageCircle className="w-4 h-4 lg:w-5 lg:h-5 ml-2 group-hover:scale-110 transition-transform" />
                    محادثة فورية
                  </Button>

                  <Button
                    variant="outline"
                    size="lg"
                    className="px-6 lg:px-8 py-3 lg:py-4 border-white text-white hover:bg-white hover:text-primary-600 text-base font-semibold group min-w-40 lg:min-w-48"
                  >
                    <Phone className="w-4 h-4 lg:w-5 lg:h-5 ml-2 group-hover:scale-110 transition-transform" />
                    اتصل بنا الآن
                  </Button>

                  <Button
                    variant="outline"
                    size="lg"
                    className="px-6 lg:px-8 py-3 lg:py-4 border-white text-white hover:bg-white hover:text-primary-600 text-base font-semibold group min-w-40 lg:min-w-48"
                  >
                    <Calendar className="w-4 h-4 lg:w-5 lg:h-5 ml-2 group-hover:scale-110 transition-transform" />
                    حجز موعد
                  </Button>
                </div>

                <div className="mt-4 lg:mt-6 text-sm opacity-80">
                  <p>
                    متوسط وقت الانتظار: <strong>أقل من دقيقتين</strong> • متاح
                    24/7
                  </p>
                  <p className="mt-1">
                    البريد الإلكتروني: support@protacta.com • الهاتف: 0123456789
                  </p>
                </div>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}

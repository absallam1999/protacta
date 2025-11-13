import { motion } from "framer-motion";
import {
  PageAnimation,
  StaggerContainer,
  StaggerItem,
  fadeInUp,
  fadeInScale,
  AnimatedCard,
  floatingAnimation,
} from "../../animations";
import {
  Rocket,
  Target,
  Users,
  TrendingUp,
  Shield,
  Clock,
  CheckCircle,
  Star,
  Globe,
  Zap,
  Award,
  Heart,
  ShoppingCart,
  Truck,
  Headphones,
  Lock,
  Eye,
  ThumbsUp,
  Package,
  MapPin,
} from "lucide-react";

export default function AboutPage() {
  const startupStats = [
    {
      label: "عملاء نشطون",
      value: "1,000+",
      icon: Users,
      description: "انضموا إلينا منذ الإطلاق",
    },
    {
      label: "منتج متوفر",
      value: "250+",
      icon: Shield,
      description: "من معدات السلامة المتميزة",
    },
    {
      label: "تقييم العملاء",
      value: "4.8/5",
      icon: Star,
      description: "بناءً على آراء حقيقية",
    },
    {
      label: "استجابة سريعة",
      value: "اقل من 2 دقيقة",
      icon: Clock,
      description: "متوسط وقت الرد",
    },
  ];

  const valueProps = [
    {
      icon: Zap,
      title: "سرعة التأسيس",
      description:
        "منصة إلكترونية متكاملة تم تطويرها بأحدث التقنيات لتجربة تسوق سلسة",
      highlight: "أسبوعان فقط من الفكرة إلى التنفيذ",
    },
    {
      icon: Target,
      title: "تخصص دقيق",
      description:
        "نركز على مجال معدات السلامة لتقديم أفضل الخبرات والحلول المتخصصة",
      highlight: "محترفون في السلامة فقط",
    },
    {
      icon: Globe,
      title: "رؤية عالمية",
      description:
        "منتجات معتمدة عالمياً مع خدمة محلية تلبي احتياجات السوق العربي",
      highlight: "جودة عالمية، خدمة محلية",
    },
    {
      icon: TrendingUp,
      title: "نمو مستمر",
      description: "نتوسع بسرعة لنكون الوجهة الأولى لمعدات السلامة في المنطقة",
      highlight: "300% نمو في الربع الأول",
    },
  ];

  const ecommerceFeatures = [
    {
      icon: ShoppingCart,
      title: "تجربة تسوق سلسة",
      description: "واجهة مستخدم بديهية تجعل عملية التسوق سهلة وممتعة",
      benefits: ["تصفح سهل", "دفع آمن", "تتبع الطلبات"],
    },
    {
      icon: Truck,
      title: "شحن سريع وموثوق",
      description: "نظام شحن متكامل يضمن وصول طلباتك في الوقت المحدد",
      benefits: ["توصيل سريع", "تتبع مباشر", "تغطية شاملة"],
    },
    {
      icon: Headphones,
      title: "دعم عملاء استثنائي",
      description: "فريق دعم متاح على مدار الساعة لحل أي استفسارات أو مشاكل",
      benefits: ["دعم 24/7", "رد فوري", "حلول مخصصة"],
    },
    {
      icon: Lock,
      title: "أمان وسلامة",
      description: "نضمن حماية بياناتك وتأمين معاملاتك بأعلى معايير الأمان",
      benefits: ["دفع آمن", "بيانات محمية", "معاملات مشفرة"],
    },
  ];

  const milestones = [
    {
      period: "2024",
      title: "انطلاق المتجر الإلكتروني",
      description:
        "إطلاق المنصة الإلكترونية بأول 50 منتج متميز في مجال معدات السلامة",
      status: "مكتمل",
      icon: Rocket,
    },
    {
      period: "Q2 2024",
      title: "توسعة المنتجات والخدمات",
      description: "إضافة 100 منتج جديد وتطوير نظام الشحن والتوصيل المحسن",
      status: "جاري التنفيذ",
      icon: TrendingUp,
    },
    {
      period: "Q1 2025",
      title: "التوسع الإقليمي",
      description:
        "نعمل على بدء الشحن إلى دول الخليج وزيادة فريق العمل والخدمات",
      status: "قيد التخطيط",
      icon: Globe,
    },
    {
      period: "Q1 2026",
      title: "الريادة المحلية",
      description: "أن نكون المتجر الرائد لمعدات السلامة في مصر والشرق الأوسط",
      status: "هدف مستقبلي",
      icon: Award,
    },
  ];

  const differentiators = [
    {
      icon: CheckCircle,
      title: "ضمان السعر",
      description: "نضمن أفضل الأسعار مع مطابقة السعر لأي عرض أفضل",
    },
    {
      icon: Shield,
      title: "شهادات الجودة",
      description: "جميع منتجاتنا تحمل شهادات الجودة والسلامة العالمية",
    },
    {
      icon: Package,
      title: "شحن سريع",
      description: "توصيل خلال 48 ساعة في القاهرة الكبرى و72 ساعة للمحافظات",
    },
    {
      icon: Heart,
      title: "دعم متخصص",
      description: "فريق دعم فني متخصص في مجال السلامة والمعدات الوقائية",
    },
  ];

  const teamValues = [
    {
      icon: Eye,
      title: "الشفافية",
      description:
        "نؤمن بالشفافية الكاملة في كل معاملة ونكون صادقين مع عملائنا",
    },
    {
      icon: ThumbsUp,
      title: "الجودة",
      description: "لا نتنازل عن الجودة في أي منتج أو خدمة نقدمها",
    },
    {
      icon: Users,
      title: "العملاء أولاً",
      description: "رضا العملاء هو محور كل قرار نتخذه وكل خدمة نطورها",
    },
    {
      icon: MapPin,
      title: "التواجد المحلي",
      description: "نفهم احتياجات السوق المحلي ونقدم حلولاً مخصصة له",
    },
  ];

  return (
    <PageAnimation
      className="min-h-screen transition-colors duration-300"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* ==== Hero Section ==== */}
      <section
        className="relative overflow-hidden py-16 md:py-24 transition-colors duration-300"
        style={{ background: "var(--gradient-subtle)" }}
      >
        {/* Background Pattern */}
        <div
          className="absolute inset-0 transition-colors duration-300"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, var(--border-primary) 1px, transparent 0)`,
            backgroundSize: "32px 32px",
            opacity: 0.03,
          }}
        />

        {/* Animated Background Elements */}
        <motion.div
          className="absolute top-20 left-10 w-24 h-24 rounded-full blur-2xl transition-colors duration-300"
          style={{ background: "var(--primary-400)", opacity: 0.1 }}
          animate={floatingAnimation.animate}
          transition={floatingAnimation.transition}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-32 h-32 rounded-full blur-3xl transition-colors duration-300"
          style={{ background: "var(--accent-gold)", opacity: 0.08 }}
          animate={{
            y: [0, 30, 0],
            scale: [1, 1.2, 1],
            transition: { duration: 8, repeat: Infinity },
          }}
        />

        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            variants={fadeInUp}
            initial="initial"
            animate="animate"
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 transition-colors duration-300"
              style={{
                background: "var(--primary-50)",
                border: "1px solid var(--primary-200)",
                color: "var(--primary-700)",
              }}
              whileHover={{ scale: 1.05 }}
            >
              <Rocket className="w-4 h-4" />
              <span className="font-medium text-sm">انطلقنا حديثاً - 2024</span>
            </motion.div>

            <h1
              className="text-4xl md:text-6xl font-bold mb-6 leading-tight transition-colors duration-300"
              style={{ color: "var(--text-primary)" }}
            >
              مستقبل{" "}
              <span
                style={{
                  background: "var(--gradient-primary)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                التجارة الإلكترونية
              </span>{" "}
              في مجال السلامة
            </h1>
            <p
              className="text-lg md:text-xl leading-relaxed mb-8 max-w-3xl mx-auto transition-colors duration-300"
              style={{ color: "var(--text-secondary)" }}
            >
              نعيد تعريف تجربة شراء معدات السلامة من خلال منصة إلكترونية شاملة
              تجمع بين الجودة المتميزة، الأسعار التنافسية، والخدمة الاستثنائية
            </p>

            <motion.div
              className="flex flex-wrap gap-4 justify-center"
              variants={fadeInUp}
              transition={{ delay: 0.4 }}
            >
              <motion.button
                className="px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 border transition-colors duration-300"
                style={{
                  background: "var(--gradient-primary)",
                  color: "var(--text-on-primary)",
                  borderColor: "var(--primary-400)",
                }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                اكتشف رحلتنا
              </motion.button>
              <motion.button
                className="px-8 py-3 rounded-xl font-semibold transition-all duration-300 border-2 transition-colors duration-300"
                style={{
                  borderColor: "var(--primary-500)",
                  color: "var(--primary-500)",
                }}
                whileHover={{
                  scale: 1.05,
                  y: -2,
                  background: "var(--primary-500)",
                  color: "var(--text-on-primary)",
                }}
                whileTap={{ scale: 0.98 }}
              >
                تواصل معنا
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ==== Startup Stats ==== */}
      <section
        className="py-16 relative transition-colors duration-300"
        style={{ background: "var(--bg-secondary)" }}
      >
        <div className="container mx-auto px-4 max-w-7xl">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {startupStats.map((stat, idx) => (
              <StaggerItem key={idx}>
                <AnimatedCard
                  className="rounded-2xl p-6 text-center border transition-all duration-300 group backdrop-blur-sm transition-colors duration-300"
                  style={{
                    background: "var(--bg-card)",
                    borderColor: "var(--border-primary)",
                  }}
                  whileHover={true}
                >
                  <motion.div
                    className="w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg transition-colors duration-300"
                    style={{ background: "var(--gradient-primary)" }}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <stat.icon className="w-7 h-7 text-white" />
                  </motion.div>
                  <motion.p
                    className="text-2xl md:text-3xl font-bold mb-2 transition-colors duration-300"
                    style={{ color: "var(--text-primary)" }}
                    whileInView={{ scale: [0.8, 1.1, 1] }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                  >
                    {stat.value}
                  </motion.p>
                  <p
                    className="font-semibold mb-1 transition-colors duration-300"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {stat.label}
                  </p>
                  <p
                    className="text-sm transition-colors duration-300"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    {stat.description}
                  </p>
                </AnimatedCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ==== Our Story ==== */}
      <section
        className="py-20 transition-colors duration-300"
        style={{ background: "var(--bg-primary)" }}
      >
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={fadeInScale}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <div
                className="rounded-3xl p-8 text-white shadow-2xl transition-colors duration-300"
                style={{ background: "var(--gradient-luxury)" }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  قصتنا تبدأ بفكرة بسيطة
                </h2>
                <p className="text-lg leading-relaxed opacity-90 mb-6">
                  لاحظنا فجوة في السوق بين جودة معدات السلامة العالمية وسهولة
                  الوصول إليها محلياً. قررنا بناء جسر يربط بين العالمين.
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-2 h-2 rounded-full animate-pulse transition-colors duration-300"
                    style={{ background: "var(--accent-gold)" }}
                  ></div>
                  <p
                    className="font-semibold transition-colors duration-300"
                    style={{ color: "var(--accent-gold)" }}
                  >
                    من الفكرة إلى التنفيذ في 60 يوماً
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInScale}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3
                className="text-2xl md:text-3xl font-bold mb-6 transition-colors duration-300"
                style={{ color: "var(--text-primary)" }}
              >
                لماذا نختلف؟
              </h3>
              <div className="space-y-4">
                {valueProps.map((prop, idx) => (
                  <motion.div
                    key={idx}
                    className="flex items-start gap-4 p-4 rounded-xl border transition-all duration-300 transition-colors duration-300"
                    style={{
                      background: "var(--bg-secondary)",
                      borderColor: "var(--border-primary)",
                    }}
                    whileHover={{ x: 8, scale: 1.02 }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300"
                      style={{ background: "var(--primary-100)" }}
                    >
                      <prop.icon
                        className="w-6 h-6 transition-colors duration-300"
                        style={{ color: "var(--primary-600)" }}
                      />
                    </div>
                    <div>
                      <h4
                        className="font-semibold mb-2 transition-colors duration-300"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {prop.title}
                      </h4>
                      <p
                        className="text-sm mb-2 transition-colors duration-300"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {prop.description}
                      </p>
                      <span
                        className="text-xs font-medium px-2 py-1 rounded transition-colors duration-300"
                        style={{
                          background: "var(--primary-50)",
                          color: "var(--primary-600)",
                        }}
                      >
                        {prop.highlight}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==== E-commerce Features ==== */}
      <section
        className="py-20 transition-colors duration-300"
        style={{ background: "var(--bg-secondary)" }}
      >
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2
              className="text-3xl md:text-4xl font-bold mb-4 transition-colors duration-300"
              style={{ color: "var(--text-primary)" }}
            >
              تجربة تسوق استثنائية
            </h2>
            <p
              className="text-lg max-w-3xl mx-auto transition-colors duration-300"
              style={{ color: "var(--text-secondary)" }}
            >
              نقدم كل ما تحتاجه لتجربة تسوق سلسة وآمنة وممتعة
            </p>
          </motion.div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ecommerceFeatures.map((feature, idx) => (
              <StaggerItem key={idx}>
                <AnimatedCard
                  className="rounded-2xl p-6 border transition-all duration-300 h-full group transition-colors duration-300"
                  style={{
                    background: "var(--bg-card)",
                    borderColor: "var(--border-primary)",
                  }}
                  whileHover={true}
                >
                  <motion.div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg transition-colors duration-300"
                    style={{ background: "var(--gradient-primary)" }}
                    whileHover={{ rotate: 15 }}
                  >
                    <feature.icon className="w-7 h-7 text-white" />
                  </motion.div>
                  <h3
                    className="text-xl font-bold mb-3 transition-colors duration-300"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="mb-4 leading-relaxed transition-colors duration-300"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {feature.description}
                  </p>
                  <div className="space-y-2">
                    {feature.benefits.map((benefit, benefitIdx) => (
                      <div key={benefitIdx} className="flex items-center gap-2">
                        <CheckCircle
                          className="w-4 h-4 transition-colors duration-300"
                          style={{ color: "var(--success-500)" }}
                        />
                        <span
                          className="text-sm transition-colors duration-300"
                          style={{ color: "var(--text-tertiary)" }}
                        >
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>
                </AnimatedCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ==== Our Values ==== */}
      <section
        className="py-20 transition-colors duration-300"
        style={{ background: "var(--bg-primary)" }}
      >
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2
              className="text-3xl md:text-4xl font-bold mb-4 transition-colors duration-300"
              style={{ color: "var(--text-primary)" }}
            >
              قيمنا الأساسية
            </h2>
            <p
              className="text-lg max-w-3xl mx-auto transition-colors duration-300"
              style={{ color: "var(--text-secondary)" }}
            >
              المبادئ التي توجه كل قرار نتخذه وكل خدمة نقدمها
            </p>
          </motion.div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamValues.map((value, idx) => (
              <StaggerItem key={idx}>
                <motion.div
                  className="rounded-2xl p-6 text-center border transition-all duration-300 h-full group transition-colors duration-300"
                  style={{
                    background: "var(--bg-card)",
                    borderColor: "var(--border-primary)",
                  }}
                  whileHover={{ y: -8, scale: 1.03 }}
                >
                  <motion.div
                    className="w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center transition-colors duration-300"
                    style={{ background: "var(--primary-100)" }}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <value.icon
                      className="w-7 h-7 transition-colors duration-300"
                      style={{ color: "var(--primary-600)" }}
                    />
                  </motion.div>
                  <h3
                    className="text-xl font-bold mb-3 transition-colors duration-300"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {value.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed transition-colors duration-300"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {value.description}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ==== Growth Timeline ==== */}
      <section
        className="py-20 transition-colors duration-300"
        style={{ background: "var(--bg-primary)" }}
      >
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2
              className="text-3xl md:text-4xl font-bold mb-4 transition-colors duration-300"
              style={{ color: "var(--text-primary)" }}
            >
              رحلة النمو
            </h2>
            <p
              className="text-lg transition-colors duration-300"
              style={{ color: "var(--text-secondary)" }}
            >
              من الانطلاق إلى الريادة... خطوة بخطوة
            </p>
          </motion.div>

          <div className="relative">
            <div
              className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full transition-colors duration-300"
              style={{ background: "var(--gradient-primary)" }}
            ></div>

            <StaggerContainer className="space-y-12">
              {milestones.map((milestone, idx) => (
                <StaggerItem key={idx}>
                  <motion.div
                    className={`flex items-center gap-8 ${idx % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex-1">
                      <div
                        className={`rounded-2xl p-6 shadow-lg border transition-colors duration-300 ${idx % 2 === 0 ? "text-left" : "text-right"}`}
                        style={{
                          background: "var(--bg-card)",
                          borderColor: "var(--border-primary)",
                        }}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div
                            className="text-sm font-semibold px-3 py-1 rounded-full transition-colors duration-300"
                            style={{
                              background: "var(--primary-50)",
                              color: "var(--primary-600)",
                            }}
                          >
                            {milestone.period}
                          </div>
                          <div
                            className={`text-xs font-medium px-2 py-1 rounded-full transition-colors duration-300 ${
                              milestone.status === "مكتمل"
                                ? ""
                                : milestone.status === "جاري التنفيذ"
                                  ? ""
                                  : ""
                            }`}
                            style={{
                              background:
                                milestone.status === "مكتمل"
                                  ? "var(--success-100)"
                                  : milestone.status === "جاري التنفيذ"
                                    ? "var(--warning-100)"
                                    : "var(--secondary-100)",
                              color:
                                milestone.status === "مكتمل"
                                  ? "var(--success-700)"
                                  : milestone.status === "جاري التنفيذ"
                                    ? "var(--warning-700)"
                                    : "var(--secondary-700)",
                            }}
                          >
                            {milestone.status}
                          </div>
                        </div>
                        <div className="flex items-center gap-3 mb-3">
                          <milestone.icon
                            className="w-5 h-5 transition-colors duration-300"
                            style={{ color: "var(--primary-500)" }}
                          />
                          <h3
                            className="text-xl font-bold transition-colors duration-300"
                            style={{ color: "var(--text-primary)" }}
                          >
                            {milestone.title}
                          </h3>
                        </div>
                        <p
                          className="leading-relaxed transition-colors duration-300"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                    <motion.div
                      className="w-4 h-4 rounded-full border-2 shadow-lg z-10 transition-colors duration-300"
                      style={{
                        background: "var(--primary-500)",
                        borderColor: "var(--bg-primary)",
                      }}
                      whileHover={{ scale: 1.5 }}
                    />
                    <div className="flex-1"></div>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* ==== Why Choose Us ==== */}
      <section
        className="py-20 text-white transition-colors duration-300"
        style={{ background: "var(--gradient-luxury)" }}
      >
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              لماذا نكون اختيارك الأول؟
            </h2>
            <p className="text-lg max-w-3xl mx-auto opacity-90">
              نقدم قيمة حقيقية تتجاوز مجرد بيع المنتجات
            </p>
          </motion.div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {differentiators.map((diff, idx) => (
              <StaggerItem key={idx}>
                <motion.div
                  className="rounded-2xl p-6 text-center border transition-all duration-300 h-full transition-colors duration-300"
                  style={{
                    background: "var(--bg-glass)",
                    borderColor: "var(--border-glass)",
                  }}
                  whileHover={{ y: -8, scale: 1.03 }}
                >
                  <motion.div
                    className="w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center transition-colors duration-300"
                    style={{ background: "rgba(255, 255, 255, 0.2)" }}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <diff.icon
                      className="w-7 h-7"
                      style={{ color: "var(--primary-800)" }}
                      whileHover={{ color: "var(--primary-500)" }}
                    />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-3">{diff.title}</h3>
                  <p className="text-sm leading-relaxed opacity-80">
                    {diff.description}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ==== CTA Section ==== */}
      <section
        className="py-20 transition-colors duration-300"
        style={{ background: "var(--bg-primary)" }}
      >
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2
              className="text-3xl md:text-4xl font-bold mb-6 transition-colors duration-300"
              style={{ color: "var(--text-primary)" }}
            >
              انضم إلى رحلة النجاح
            </h2>
            <p
              className="text-lg mb-10 max-w-2xl mx-auto transition-colors duration-300"
              style={{ color: "var(--text-secondary)" }}
            >
              كن جزءاً من قصة نجاحنا واختر شريكاً يهتم بسلامتك كما تهتم أنت
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/products"
                className="inline-flex items-center justify-center gap-3 font-semibold py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border transition-colors duration-300"
                style={{
                  background: "var(--gradient-primary)",
                  color: "var(--text-on-primary)",
                  borderColor: "var(--primary-400)",
                }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <TrendingUp className="w-5 h-5" />
                ابدأ التسوق الآن
              </motion.a>
              <motion.a
                href="/contact"
                className="inline-flex items-center justify-center gap-3 font-semibold py-3 px-8 rounded-xl transition-all duration-300 border-2 transition-colors duration-300"
                style={{
                  borderColor: "var(--primary-500)",
                  color: "var(--primary-500)",
                }}
                whileHover={{
                  scale: 1.05,
                  y: -2,
                  background: "var(--primary-500)",
                  color: "var(--text-on-primary)",
                }}
                whileTap={{ scale: 0.98 }}
              >
                <Users className="w-5 h-5" />
                تعرف على الفريق
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </PageAnimation>
  );
}

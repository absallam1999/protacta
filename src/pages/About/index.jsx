import { motion } from 'framer-motion';
import {
  PageAnimation,
  StaggerContainer,
  StaggerItem,
  fadeInUp,
  fadeInScale,
  AnimatedCard,
  floatingAnimation
} from '../../animations';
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
  Lock
} from 'lucide-react';

export default function AboutPage() {
  const startupStats = [
    { 
      label: 'عملاء نشطون', 
      value: '2,500+', 
      icon: Users,
      color: 'from-primary-500 to-primary-600',
      description: 'انضموا إلينا منذ الإطلاق'
    },
    { 
      label: 'منتج متوفر', 
      value: '150+', 
      icon: Shield,
      color: 'from-primary-500 to-primary-600',
      description: 'من معدات السلامة المتميزة'
    },
    { 
      label: 'تقييم العملاء', 
      value: '4.9/5', 
      icon: Star,
      color: 'from-primary-500 to-primary-600',
      description: 'بناءً على آراء حقيقية'
    },
    { 
      label: 'استجابة سريعة', 
      value: 'اقل من 2 دقيقة', 
      icon: Clock,
      color: 'from-primary-500 to-primary-600',
      description: 'متوسط وقت الرد'
    },
  ];

  const valueProps = [
    {
      icon: Zap,
      title: 'سرعة التأسيس',
      description: 'منصة إلكترونية متكاملة تم تطويرها بأحدث التقنيات لتجربة تسوق سلسة',
      highlight: 'أسبوعان فقط من الفكرة إلى التنفيذ'
    },
    {
      icon: Target,
      title: 'تخصص دقيق',
      description: 'نركز على مجال معدات السلامة لتقديم أفضل الخبرات والحلول المتخصصة',
      highlight: 'محترفون في السلامة فقط'
    },
    {
      icon: Globe,
      title: 'رؤية عالمية',
      description: 'منتجات معتمدة عالمياً مع خدمة محلية تلبي احتياجات السوق العربي',
      highlight: 'جودة عالمية، خدمة محلية'
    },
    {
      icon: TrendingUp,
      title: 'نمو مستمر',
      description: 'نتوسع بسرعة لنكون الوجهة الأولى لمعدات السلامة في المنطقة',
      highlight: '300% نمو في الربع الأول'
    }
  ];

  const ecommerceFeatures = [
    {
      icon: ShoppingCart,
      title: 'تجربة تسوق سلسة',
      description: 'واجهة مستخدم بديهية تجعل عملية التسوق سهلة وممتعة',
      benefits: ['تصفح سهل', 'دفع آمن', 'تتبع الطلبات']
    },
    {
      icon: Truck,
      title: 'شحن سريع وموثوق',
      description: 'نظام شحن متكامل يضمن وصول طلباتك في الوقت المحدد',
      benefits: ['توصيل سريع', 'تتبع مباشر', 'تغطية شاملة']
    },
    {
      icon: Headphones,
      title: 'دعم عملاء استثنائي',
      description: 'فريق دعم متاح على مدار الساعة لحل أي استفسارات أو مشاكل',
      benefits: ['دعم 24/7', 'رد فوري', 'حلول مخصصة']
    },
    {
      icon: Lock,
      title: 'أمان وسلامة',
      description: 'نضمن حماية بياناتك وتأمين معاملاتك بأعلى معايير الأمان',
      benefits: ['دفع آمن', 'بيانات محمية', 'معاملات مشفرة']
    }
  ];

  const milestones = [
    {
      period: '2024',
      title: 'انطلاق المتجر الإلكتروني',
      description: 'إطلاق المنصة الإلكترونية بأول 50 منتج متميز في مجال معدات السلامة',
      status: 'مكتمل',
      icon: Rocket
    },
    {
      period: 'Q2 2024',
      title: 'توسعة المنتجات والخدمات',
      description: 'إضافة 100 منتج جديد وتطوير نظام الشحن والتوصيل المحسن',
      status: 'جاري التنفيذ',
      icon: TrendingUp
    },
    {
      period: 'Q1 2025',
      title: 'التوسع الإقليمي',
      description: 'نعمل على بدء الشحن إلى دول الخليج وزيادة فريق العمل والخدمات',
      status: 'قيد التخطيط',
      icon: Globe
    },
    {
      period: 'Q1 2026',
      title: 'الريادة المحلية',
      description: 'أن نكون المتجر الرائد لمعدات السلامة في مصر والشرق الأوسط',
      status: 'هدف مستقبلي',
      icon: Award
    }
  ];

  const differentiators = [
    {
      icon: CheckCircle,
      title: 'ضمان السعر',
      description: 'نضمن أفضل الأسعار مع مطابقة السعر لأي عرض أفضل',
      color: 'text-success-500'
    },
    {
      icon: Shield,
      title: 'شهادات الجودة',
      description: 'جميع منتجاتنا تحمل شهادات الجودة والسلامة العالمية',
      color: 'text-primary-500'
    },
    {
      icon: Rocket,
      title: 'شحن سريع',
      description: 'توصيل خلال 48 ساعة في القاهرة الكبرى و72 ساعة للمحافظات',
      color: 'text-primary-900'
    },
    {
      icon: Heart,
      title: 'دعم متخصص',
      description: 'فريق دعم فني متخصص في مجال السلامة والمعدات الوقائية',
      color: 'text-error-500'
    }
  ];

  return (
    <PageAnimation className="min-h-screen bg-bg-primary">

      {/* ==== Hero Section ==== */}
      <section className="relative overflow-hidden py-16 md:py-24 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-900 dark:to-gray-800">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]"></div>
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            variants={fadeInUp}
            initial="initial"
            animate="animate"
          >
            <motion.div
              className="inline-flex items-center gap-2 bg-primary-100 dark:bg-primary-900/30 px-4 py-2 rounded-full mb-6 border border-primary-200 dark:border-primary-800"
              whileHover={{ scale: 1.05 }}
            >
              <Rocket className="w-4 h-4 text-primary-600 dark:text-primary-400" />
              <span className="text-primary-700 dark:text-primary-400 font-medium text-sm">
                انطلقنا حديثاً - 2024
              </span>
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-text-primary mb-6 leading-tight">
              مستقبل <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-700">التجارة الإلكترونية</span> في مجال السلامة
            </h1>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed mb-8 max-w-3xl mx-auto">
              نعيد تعريف تجربة شراء معدات السلامة من خلال منصة إلكترونية شاملة تجمع بين الجودة المتميزة، الأسعار التنافسية، والخدمة الاستثنائية
            </p>
            
            <motion.div
              className="flex flex-wrap gap-4 justify-center"
              variants={fadeInUp}
              transition={{ delay: 0.4 }}
            >
              <motion.button
                className="bg-primary-500 hover:bg-primary-600 text-text-on-primary px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 border border-primary-400"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                اكتشف رحلتنا
              </motion.button>
              <motion.button
                className="bg-transparent border-2 border-primary-500 text-primary-500 dark:text-primary-400 hover:bg-primary-500 hover:text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                تواصل مع الفريق
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Animated background elements */}
        <motion.div
          className="absolute top-20 left-10 w-24 h-24 bg-primary-400/10 rounded-full blur-2xl"
          animate={floatingAnimation.animate}
          transition={floatingAnimation.transition}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-32 h-32 bg-accent-gold/10 rounded-full blur-3xl"
          animate={{ 
            y: [0, 30, 0],
            scale: [1, 1.2, 1],
            transition: { duration: 8, repeat: Infinity }
          }}
        />
      </section>

      {/* ==== Startup Stats ==== */}
      <section className="py-16 bg-bg-secondary dark:bg-gray-800 relative">
        <div className="container mx-auto px-4 max-w-7xl">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {startupStats.map((stat, idx) => (
              <StaggerItem key={idx}>
                <AnimatedCard
                  className="bg-bg-card dark:bg-gray-700 rounded-2xl p-6 text-center border border-border-primary dark:border-gray-600 hover:shadow-xl transition-all duration-300 group backdrop-blur-sm"
                  whileHover={true}
                >
                  <motion.div
                    className={`w-14 h-14 mx-auto mb-4 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <stat.icon className="w-7 h-7 text-white" />
                  </motion.div>
                  <motion.p
                    className="text-2xl md:text-3xl font-bold text-text-primary mb-2"
                    whileInView={{ scale: [0.8, 1.1, 1] }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                  >
                    {stat.value}
                  </motion.p>
                  <p className="text-text-primary font-semibold mb-1">{stat.label}</p>
                  <p className="text-text-tertiary text-sm">{stat.description}</p>
                </AnimatedCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ==== Our Story ==== */}
      <section className="py-20 bg-bg-primary dark:bg-gray-900">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={fadeInScale}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-3xl p-8 text-white shadow-2xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">قصتنا تبدأ بفكرة بسيطة</h2>
                <p className="text-lg leading-relaxed opacity-90 mb-6">
                  لاحظنا فجوة في السوق بين جودة معدات السلامة العالمية وسهولة الوصول إليها محلياً. 
                  قررنا بناء جسر يربط بين العالمين.
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent-gold rounded-full animate-pulse"></div>
                  <p className="text-accent-gold font-semibold">من الفكرة إلى التنفيذ في 60 يوماً</p>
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
              <h3 className="text-2xl md:text-3xl font-bold text-text-primary mb-6">لماذا نختلف؟</h3>
              <div className="space-y-4">
                {valueProps.map((prop, idx) => (
                  <motion.div
                    key={idx}
                    className="flex items-start gap-4 p-4 rounded-xl bg-bg-secondary dark:bg-gray-800 border border-border-primary dark:border-gray-700 hover:border-primary-300 transition-all duration-300"
                    whileHover={{ x: 8, scale: 1.02 }}
                  >
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                      <prop.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-text-primary mb-2">{prop.title}</h4>
                      <p className="text-text-secondary text-sm mb-2">{prop.description}</p>
                      <span className="text-primary-600 dark:text-primary-400 text-xs font-medium bg-primary-50 dark:bg-primary-900/20 px-2 py-1 rounded">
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
      <section className="py-20 bg-bg-secondary dark:bg-gray-800">
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              تجربة تسوق استثنائية
            </h2>
            <p className="text-text-secondary text-lg max-w-3xl mx-auto">
              نقدم كل ما تحتاجه لتجربة تسوق سلسة وآمنة وممتعة
            </p>
          </motion.div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ecommerceFeatures.map((feature, idx) => (
              <StaggerItem key={idx}>
                <AnimatedCard
                  className="bg-bg-card dark:bg-gray-700 rounded-2xl p-6 border border-border-primary dark:border-gray-600 hover:shadow-2xl transition-all duration-300 h-full group"
                  whileHover={true}
                >
                  <motion.div
                    className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg"
                    whileHover={{ rotate: 15 }}
                  >
                    <feature.icon className="w-7 h-7 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-text-primary mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary mb-4 leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="space-y-2">
                    {feature.benefits.map((benefit, benefitIdx) => (
                      <div key={benefitIdx} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-success-500" />
                        <span className="text-text-tertiary text-sm">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </AnimatedCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ==== Growth Timeline ==== */}
      <section className="py-20 bg-bg-primary dark:bg-gray-900">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              رحلة النمو
            </h2>
            <p className="text-text-secondary text-lg">
              من الانطلاق إلى الريادة... خطوة بخطوة
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary-400 to-primary-600"></div>
            
            <StaggerContainer className="space-y-12">
              {milestones.map((milestone, idx) => (
                <StaggerItem key={idx}>
                  <motion.div
                    className={`flex items-center gap-8 ${idx % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex-1">
                      <div className={`bg-bg-card dark:bg-gray-700 rounded-2xl p-6 shadow-lg border border-border-primary dark:border-gray-600 ${idx % 2 === 0 ? 'text-left' : 'text-right'}`}>
                        <div className="flex items-center gap-3 mb-3">
                          <div className="text-primary-600 dark:text-primary-400 text-sm font-semibold bg-primary-50 dark:bg-primary-900/20 px-3 py-1 rounded-full">
                            {milestone.period}
                          </div>
                          <div className={`text-xs font-medium px-2 py-1 rounded-full ${
                            milestone.status === 'مكتمل' ? 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-400' :
                            milestone.status === 'جاري التنفيذ' ? 'bg-warning-100 text-warning-700 dark:bg-warning-900/30 dark:text-warning-400' :
                            'bg-secondary-100 text-secondary-700 dark:bg-secondary-900/30 dark:text-secondary-400'
                          }`}>
                            {milestone.status}
                          </div>
                        </div>
                        <div className="flex items-center gap-3 mb-3">
                          <milestone.icon className="w-5 h-5 text-primary-500" />
                          <h3 className="text-xl font-bold text-text-primary">
                            {milestone.title}
                          </h3>
                        </div>
                        <p className="text-text-secondary leading-relaxed">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                    <motion.div
                      className="w-4 h-4 bg-primary-500 rounded-full border-2 border-white dark:border-gray-800 shadow-lg z-10"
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
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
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
            <p className="text-text-on-primary/90 text-lg max-w-3xl mx-auto">
              نقدم قيمة حقيقية تتجاوز مجرد بيع المنتجات
            </p>
          </motion.div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {differentiators.map((diff, idx) => (
              <StaggerItem key={idx}>
                <motion.div
                  className="bg-bg-glass backdrop-blur-sm rounded-2xl p-6 text-center border border-border-glass hover:bg-white/20 transition-all duration-300 h-full"
                  whileHover={{ y: -8, scale: 1.03 }}
                >
                  <motion.div
                    className="w-14 h-14 mx-auto mb-4 bg-white/20 rounded-2xl flex items-center justify-center"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <diff.icon className={`w-7 h-7 ${diff.color}`} />
                  </motion.div>
                  <h3 className="text-xl font-bold text-text-on-primary mb-3">{diff.title}</h3>
                  <p className="text-text-on-primary/80 text-sm leading-relaxed">{diff.description}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ==== CTA Section ==== */}
      <section className="py-20 bg-bg-primary dark:bg-gray-900">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">
              انضم إلى رحلة النجاح
            </h2>
            <p className="text-text-secondary text-lg mb-10 max-w-2xl mx-auto">
              كن جزءاً من قصة نجاحنا واختر شريكاً يهتم بسلامتك كما تهتم أنت
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/products"
                className="inline-flex items-center justify-center gap-3 bg-primary-500 hover:bg-primary-600 text-text-on-primary font-semibold py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-primary-400"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <TrendingUp className="w-5 h-5" />
                ابدأ التسوق الآن
              </motion.a>
              <motion.a
                href="/contact"
                className="inline-flex items-center justify-center gap-3 bg-transparent border-2 border-primary-500 text-primary-500 dark:text-primary-400 hover:bg-primary-500 hover:text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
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
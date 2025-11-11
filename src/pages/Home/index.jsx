import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import {
  ArrowLeft,
  Shield,
  HardHat,
  Glasses,
  Headphones,
  Zap,
  Star,
  Clock,
  Truck,
  Users,
  Award,
  Search,
  Filter,
  ShoppingCart,
  Heart,
  Eye,
  Phone,
  Mail,
  MapPin,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Sparkles,
  ShieldCheck,
  Flame,
  AlertTriangle,
  UserCheck,
} from 'lucide-react';

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

const cardHoverVariants = {
  hover: {
    y: -8,
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    },
  },
};

// Reduced Motion Hook
const useReducedMotion = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);
  return prefersReducedMotion;
};

// Animation Variants
const createVariants = (prefersReducedMotion) => ({
  fadeInUp: {
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: 'easeOut' },
  },
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.8 },
  },
  scaleIn: {
    initial: { opacity: 0, scale: prefersReducedMotion ? 1 : 0.95 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.7 },
  },
  staggerContainer: {
    animate: { transition: { staggerChildren: 0.12 } },
  },
});

// Section Container
const SectionContainer = ({ children, className = '' }) => (
  <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
    {children}
  </div>
);

// Enhanced Floating Icons Component
const FloatingIcons = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {[
      { Icon: Shield, delay: 0, x: '10%', y: '20%', size: 32, color: 'text-primary-400/20' },
      { Icon: HardHat, delay: 1.2, x: '85%', y: '30%', size: 28, color: 'text-accent-emerald/20' },
      { Icon: Headphones, delay: 2.4, x: '15%', y: '70%', size: 24, color: 'text-accent-sapphire/20' },
      { Icon: Glasses, delay: 0.8, x: '75%', y: '60%', size: 30, color: 'text-accent-gold/20' },
      { Icon: Flame, delay: 1.8, x: '50%', y: '40%', size: 26, color: 'text-primary-300/20' },
      { Icon: ShieldCheck, delay: 3.2, x: '25%', y: '50%', size: 34, color: 'text-accent-emerald/20' },
    ].map((icon, i) => (
      <motion.div
        key={i}
        className={`absolute ${icon.color} dark:opacity-10`}
        initial={{ 
          x: icon.x, 
          y: '-100px', 
          rotate: 0,
        }}
        animate={{
          y: '120vh',
          x: icon.x,
          rotate: 360,
        }}
        transition={{
          duration: 20 + i * 2,
          repeat: Infinity,
          delay: icon.delay,
          ease: 'linear',
        }}
        style={{ 
          filter: 'blur(0.5px)',
        }}
      >
        <icon.Icon size={icon.size} />
      </motion.div>
    ))}
  </div>
);

// Categories Slider for Hero Section
const HeroCategoriesSlider = () => {
  const categories = [
    {
      id: 'head-protection',
      name: 'خوذات الأمان',
      description: 'خوذات واقية بمواصفات عالمية',
      icon: HardHat,
      color: 'from-blue-500 to-blue-600',
      products: '24 منتج',
      link: '/categories/head-protection'
    },
    {
      id: 'eye-protection',
      name: 'نظارات الوقاية',
      description: 'حماية من الشظايا والمواد الكيميائية',
      icon: Glasses,
      color: 'from-emerald-500 to-emerald-600',
      products: '18 منتج',
      link: '/categories/eye-protection'
    },
    {
      id: 'respiratory',
      name: 'أقنعة التنفس',
      description: 'حماية من الغبار والأبخرة',
      icon: Shield,
      color: 'from-orange-500 to-orange-600',
      products: '32 منتج',
      link: '/categories/respiratory-protection'
    },
    {
      id: 'hand-protection',
      name: 'قفازات واقية',
      description: 'حماية من المواد الكيميائية',
      icon: ShieldCheck,
      color: 'from-red-500 to-red-600',
      products: '28 منتج',
      link: '/categories/hand-protection'
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % categories.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Get the current category and its icon component
  const currentCategory = categories[currentSlide];
  const IconComponent = currentCategory.icon;

  return (
    <div className="relative bg-bg-card rounded-3xl p-8 backdrop-blur-sm border border-border-primary shadow-2xl">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-text-primary mb-2">الفئات الأكثر طلباً</h3>
        <p className="text-text-tertiary">اكتشف أفضل منتجات السلامة</p>
      </div>

      <div className="relative h-64">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <Card className="h-full p-6 border border-border-primary bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900">
              <div className="flex flex-col items-center text-center h-full justify-center">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${currentCategory.color} p-4 flex items-center justify-center mb-4 shadow-lg`}>
                  <IconComponent className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-xl font-bold text-text-primary mb-2">
                  {currentCategory.name}
                </h4>
                <p className="text-text-tertiary mb-3 text-sm">
                  {currentCategory.description}
                </p>
                <div className="text-sm text-text-muted mb-4">
                  {currentCategory.products}
                </div>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="border-border-primary text-text-primary hover:bg-primary-50 dark:hover:bg-primary-900/20"
                >
                  <Link to={currentCategory.link} className="flex items-center gap-2">
                    <span>استكشف</span>
                    <ArrowLeft className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Indicators */}
      <div className="flex justify-center gap-2 mt-6">
        {categories.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-primary-500 w-6' : 'bg-border-primary'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

// Categories Section Component
const CategoriesSection = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const safetyCategories = [
      {
        id: 'head-protection',
        name: 'حماية الرأس',
        description: 'خوذات واقية بمواصفات عالمية للحماية من الصدمات والسقوط',
        image: '/api/placeholder/400/300',
        productCount: 24,
        featuredCount: 8,
        gradient: 'from-blue-500 to-blue-600',
        bgGradient: 'from-blue-50/80 to-blue-100/60 dark:from-blue-950/40 dark:to-blue-900/30',
        link: '/categories/head-protection',
        icon: HardHat,
      },
      {
        id: 'eye-protection',
        name: 'حماية العين',
        description: 'نظارات واقية من الشظايا والمواد الكيميائية والأشعة الضارة',
        image: '/api/placeholder/400/300',
        productCount: 18,
        featuredCount: 6,
        gradient: 'from-emerald-500 to-emerald-600',
        bgGradient: 'from-emerald-50/80 to-emerald-100/60 dark:from-emerald-950/40 dark:to-emerald-900/30',
        link: '/categories/eye-protection',
        icon: Glasses,
      },
      {
        id: 'hearing-protection',
        name: 'حماية السمع',
        description: 'سدادات وأغطية أذن واقية من الضوضاء العالية في بيئات العمل',
        image: '/api/placeholder/400/300',
        productCount: 15,
        featuredCount: 5,
        gradient: 'from-purple-500 to-purple-600',
        bgGradient: 'from-purple-50/80 to-purple-100/60 dark:from-purple-950/40 dark:to-purple-900/30',
        link: '/categories/hearing-protection',
        icon: Headphones,
      },
      {
        id: 'respiratory-protection',
        name: 'حماية الجهاز التنفسي',
        description: 'أقنعة تنفس وكمامات للحماية من الغبار والأبخرة والمواد الضارة',
        image: '/api/placeholder/400/300',
        productCount: 32,
        featuredCount: 12,
        gradient: 'from-orange-500 to-orange-600',
        bgGradient: 'from-orange-50/80 to-orange-100/60 dark:from-orange-950/40 dark:to-orange-900/30',
        link: '/categories/respiratory-protection',
        icon: Shield,
      },
      {
        id: 'hand-protection',
        name: 'حماية اليدين',
        description: 'قفازات واقية من المواد الكيميائية والحرارة والقطع',
        image: '/api/placeholder/400/300',
        productCount: 28,
        featuredCount: 10,
        gradient: 'from-red-500 to-red-600',
        bgGradient: 'from-red-50/80 to-red-100/60 dark:from-red-950/40 dark:to-red-900/30',
        link: '/categories/hand-protection',
        icon: ShieldCheck,
      },
      {
        id: 'body-protection',
        name: 'ملابس واقية',
        description: 'بدلات وملابس واقية من المواد الخطرة والظروف القاسية',
        image: '/api/placeholder/400/300',
        productCount: 20,
        featuredCount: 7,
        gradient: 'from-indigo-500 to-indigo-600',
        bgGradient: 'from-indigo-50/80 to-indigo-100/60 dark:from-indigo-950/40 dark:to-indigo-900/30',
        link: '/categories/body-protection',
        icon: Flame,
      },
    ];

    setCategories(safetyCategories);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <section className="py-16 lg:py-24 bg-bg-secondary">
        <SectionContainer>
          <div className="text-center mb-16">
            <div className="h-8 w-64 bg-muted rounded-full animate-pulse mx-auto mb-4" />
            <div className="h-4 w-96 bg-muted rounded-full animate-pulse mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-48 bg-muted rounded-3xl mb-4" />
                <div className="h-6 bg-muted rounded-full mb-2" />
                <div className="h-4 bg-muted rounded-full mb-2" />
                <div className="h-10 bg-muted rounded-full" />
              </div>
            ))}
          </div>
        </SectionContainer>
      </section>
    );
  }

  return (
    <section className="py-16 lg:py-24 bg-bg-secondary">
      <SectionContainer>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 max-w-4xl mx-auto"
        >
          <Badge className="mb-4 px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border-primary-200 dark:border-primary-800">
            <Shield className="w-4 h-4 ml-2" />
            فئات المنتجات
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-text-primary">
            حلول <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-700">شاملة للسلامة</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto leading-relaxed text-text-tertiary">
            اكتشف مجموعتنا الكاملة من معدات السلامة الشخصية المصممة لحمايتك في مختلف بيئات العمل
          </p>
        </motion.div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {categories.map((category) => (
            <motion.div
              key={category.id}
              variants={itemVariants}
              whileHover="hover"
              className="group relative"
            >
              <motion.div variants={cardHoverVariants}>
                <Card className="backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col border border-border-primary bg-bg-card">
                  {/* Image Container */}
                  <div className="relative h-48 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10" />
                    <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center">
                      <category.icon className="w-16 h-16 text-gray-400 dark:text-gray-600" />
                    </div>

                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-500`} />

                    {/* Featured Badge */}
                    <div className="absolute top-4 left-4 z-20">
                      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-700 dark:text-gray-300">
                        {category.featuredCount} منتج متميز
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-grow flex flex-col">
                    <div className="flex-grow">
                      <h3 className="text-xl font-bold mb-3 text-text-primary group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                        {category.name}
                      </h3>

                      <p className="text-sm mb-4 line-clamp-3 leading-relaxed text-text-tertiary">
                        {category.description}
                      </p>

                      {/* Stats */}
                      <div className="flex items-center justify-between text-xs mb-4 text-text-muted">
                        <span className="flex items-center gap-1">
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.gradient}`} />
                          {category.productCount} منتج
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-amber-500" />
                          {category.featuredCount} متميز
                        </span>
                      </div>
                    </div>

                    {/* Action Button */}
                    <Button
                      asChild
                      variant="outline"
                      className="group/btn w-full mt-auto transition-all duration-300 border-border-primary text-text-primary hover:bg-primary-50 dark:hover:bg-primary-900/20"
                    >
                      <Link
                        to={category.link}
                        className="flex items-center justify-center gap-2"
                      >
                        <span>استكشاف الفئة</span>
                        <ArrowLeft className="w-4 h-4 group-hover/btn:-translate-x-1 transition-transform duration-300" />
                      </Link>
                    </Button>
                  </div>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 translate-x-[100%] group-hover:translate-x-[-100%] transition-all duration-700 pointer-events-none" />
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            asChild
            size="lg"
            className="group font-semibold px-8 py-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 bg-primary-500 hover:bg-primary-600 text-white"
          >
            <Link to="/categories" className="flex items-center gap-3">
              <span>عرض جميع الفئات</span>
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
            </Link>
          </Button>
        </motion.div>
      </SectionContainer>
    </section>
  );
};

// Latest Products Section Component
const LatestProductsSection = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const latestProducts = [
      {
        id: 1,
        name: 'خوذة أمان صناعية',
        description: 'خوذة واقية بمواصفات أوروبية مع حماية للذقن',
        price: 245,
        originalPrice: 299,
        image: '/api/placeholder/300/300',
        rating: 4.8,
        reviewCount: 124,
        isNew: true,
        isFeatured: true,
        category: 'head-protection',
      },
      {
        id: 2,
        name: 'نظارات وقاية',
        description: 'نظارات واقية من الأشعة فوق البنفسجية والمواد الكيميائية',
        price: 89,
        originalPrice: 120,
        image: '/api/placeholder/300/300',
        rating: 4.6,
        reviewCount: 89,
        isNew: true,
        isFeatured: false,
        category: 'eye-protection',
      },
      {
        id: 3,
        name: 'سدادات أذن',
        description: 'سدادات أذن سيليكون للوقاية من الضوضاء العالية',
        price: 35,
        originalPrice: 50,
        image: '/api/placeholder/300/300',
        rating: 4.4,
        reviewCount: 67,
        isNew: false,
        isFeatured: true,
        category: 'hearing-protection',
      },
      {
        id: 4,
        name: 'قناع تنفس N95',
        description: 'قناع تنفس بفلترة 95% للحماية من الجسيمات الدقيقة',
        price: 55,
        originalPrice: 75,
        image: '/api/placeholder/300/300',
        rating: 4.9,
        reviewCount: 203,
        isNew: true,
        isFeatured: true,
        category: 'respiratory-protection',
      },
    ];

    setProducts(latestProducts);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <section className="py-16 lg:py-24 bg-bg-primary">
        <SectionContainer>
          <div className="text-center mb-16">
            <div className="h-8 w-64 bg-muted rounded-full animate-pulse mx-auto mb-4" />
            <div className="h-4 w-96 bg-muted rounded-full animate-pulse mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-48 bg-muted rounded-3xl mb-4" />
                <div className="h-6 bg-muted rounded-full mb-2" />
                <div className="h-4 bg-muted rounded-full mb-2" />
                <div className="h-10 bg-muted rounded-full" />
              </div>
            ))}
          </div>
        </SectionContainer>
      </section>
    );
  }

  return (
    <section className="py-16 lg:py-24 bg-bg-primary">
      <SectionContainer>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 max-w-4xl mx-auto"
        >
          <Badge className="mb-4 px-4 py-2 bg-accent-emerald/20 text-accent-emerald border-accent-emerald/30">
            <Sparkles className="w-4 h-4 ml-2" />
            منتجات جديدة
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-text-primary">
            أحدث 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-900"> منتجات السلامة </span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto leading-relaxed text-text-tertiary">
            اكتشف أحدث الابتكارات في مجال معدات السلامة الشخصية بتقنيات متطورة وجودة عالية
          </p>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              whileHover="hover"
              className="group relative"
            >
              <motion.div variants={cardHoverVariants}>
                <Card className="backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col border border-border-primary bg-bg-card">
                  {/* Product Image */}
                  <div className="relative h-48 overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center">
                      <Shield className="w-16 h-16 text-gray-400 dark:text-gray-600" />
                    </div>
                    
                    {/* Badges */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2">
                      {product.isNew && (
                        <Badge className="bg-accent-emerald text-white border-0 text-xs">
                          جديد
                        </Badge>
                      )}
                      {product.isFeatured && (
                        <Badge className="bg-accent-gold text-gray-900 border-0 text-xs">
                          متميز
                        </Badge>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Button size="icon" variant="secondary" className="w-8 h-8 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm">
                        <Heart className="w-4 h-4" />
                      </Button>
                      <Button size="icon" variant="secondary" className="w-8 h-8 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Product Content */}
                  <div className="p-6 flex-grow flex flex-col">
                    <div className="flex-grow">
                      <h3 className="text-lg font-bold mb-2 text-text-primary line-clamp-2">
                        {product.name}
                      </h3>
                      <p className="text-sm text-text-tertiary mb-3 line-clamp-2">
                        {product.description}
                      </p>

                      {/* Rating */}
                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < Math.floor(product.rating)
                                  ? 'text-amber-500 fill-amber-500'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-text-muted">({product.reviewCount})</span>
                      </div>

                      {/* Price */}
                      <div className="flex items-center gap-2 mb-4">
                        <span className="text-xl font-bold text-text-primary">
                          {product.price} ج.م
                        </span>
                        {product.originalPrice > product.price && (
                          <span className="text-sm text-text-tertiary line-through">
                            {product.originalPrice} ج.م
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <Button className="flex-1 bg-primary-500 hover:bg-primary-600 text-white">
                        <ShoppingCart className="w-4 h-4 ml-2" />
                        أضف للسلة
                      </Button>
                      <Button variant="outline" size="icon" className="border-border-primary">
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            asChild
            variant="outline"
            size="lg"
            className="group font-semibold px-8 py-6 rounded-2xl border-border-primary text-text-primary hover:bg-primary-50 dark:hover:bg-primary-900/20"
          >
            <Link to="/products" className="flex items-center gap-3">
              <span>عرض جميع المنتجات</span>
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
            </Link>
          </Button>
        </motion.div>
      </SectionContainer>
    </section>
  );
};

// Modern All Products Section with Filter Sidebar
const AllProductsSection = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [sortBy, setSortBy] = useState('newest');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedRatings, setSelectedRatings] = useState([]);

  const categories = [
    { id: 'all', name: 'جميع المنتجات', count: 128 },
    { id: 'head-protection', name: 'حماية الرأس', count: 24 },
    { id: 'eye-protection', name: 'حماية العين', count: 18 },
    { id: 'hearing-protection', name: 'حماية السمع', count: 15 },
    { id: 'respiratory-protection', name: 'حماية التنفس', count: 32 },
    { id: 'hand-protection', name: 'حماية اليدين', count: 28 },
    { id: 'body-protection', name: 'ملابس واقية', count: 20 },
  ];

  const brands = [
    { id: '3m', name: '3M', count: 25 },
    { id: 'honeywell', name: 'Honeywell', count: 18 },
    { id: 'msa', name: 'MSA', count: 12 },
    { id: 'uvex', name: 'Uvex', count: 15 },
    { id: 'deltaplus', name: 'Delta Plus', count: 8 },
  ];

  const ratings = [
    { stars: 5, count: 45 },
    { stars: 4, count: 32 },
    { stars: 3, count: 18 },
    { stars: 2, count: 8 },
    { stars: 1, count: 5 },
  ];

  useEffect(() => {
    const allProducts = Array.from({ length: 12 }, (_, i) => ({
      id: i + 1,
      name: `منتج السلامة ${i + 1}`,
      description: 'وصف المنتج ومميزاته في مجال الحماية والسلامة',
      price: Math.floor(Math.random() * 500) + 50,
      originalPrice: Math.floor(Math.random() * 200) + 600,
      image: '/api/placeholder/300/300',
      rating: 4 + Math.random(),
      reviewCount: Math.floor(Math.random() * 200),
      category: categories[Math.floor(Math.random() * (categories.length - 1)) + 1].id,
      brand: brands[Math.floor(Math.random() * brands.length)].id,
      isNew: i < 4,
      isFeatured: i % 3 === 0,
    }));

    setProducts(allProducts);
    setFilteredProducts(allProducts);
    setLoading(false);
  }, []);

  useEffect(() => {
    let filtered = products;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by price range
    filtered = filtered.filter(product =>
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Filter by brands
    if (selectedBrands.length > 0) {
      filtered = filtered.filter(product => selectedBrands.includes(product.brand));
    }

    // Filter by ratings
    if (selectedRatings.length > 0) {
      filtered = filtered.filter(product => 
        selectedRatings.some(rating => Math.floor(product.rating) === rating)
      );
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
      default:
        filtered.sort((a, b) => b.id - a.id);
        break;
    }

    setFilteredProducts(filtered);
  }, [searchQuery, selectedCategory, priceRange, sortBy, selectedBrands, selectedRatings, products]);

  const toggleBrand = (brandId) => {
    setSelectedBrands(prev =>
      prev.includes(brandId)
        ? prev.filter(id => id !== brandId)
        : [...prev, brandId]
    );
  };

  const toggleRating = (rating) => {
    setSelectedRatings(prev =>
      prev.includes(rating)
        ? prev.filter(r => r !== rating)
        : [...prev, rating]
    );
  };

  return (
    <section className="py-16 lg:py-24 bg-bg-secondary">
      <SectionContainer>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border-primary-200 dark:border-primary-800">
            <Shield className="w-4 h-4 ml-2" />
            متجر السلامة
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-text-primary">
            جميع <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-900">منتجاتنا</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto leading-relaxed text-text-tertiary">
            تصفح مجموعتنا الكاملة من معدات السلامة الشخصية واختر ما يناسب احتياجاتك
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filter Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="bg-bg-card rounded-3xl p-6 border border-border-primary shadow-lg sticky top-24">
              {/* Search */}
              <div className="mb-6">
                <h3 className="font-semibold text-text-primary mb-3">البحث</h3>
                <div className="relative">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text-muted w-4 h-4" />
                  <input
                    type="text"
                    placeholder="ابحث في المنتجات..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-4 pr-10 py-2 rounded-2xl border border-border-primary bg-bg-primary text-text-primary placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                  />
                </div>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <h3 className="font-semibold text-text-primary mb-3">الفئات</h3>
                <div className="space-y-2">
                  {categories.map(category => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full flex items-center justify-between p-2 rounded-xl text-sm transition-all duration-200 ${
                        selectedCategory === category.id
                          ? 'bg-primary-500 text-white'
                          : 'text-text-tertiary hover:bg-primary-50 dark:hover:bg-primary-900/20'
                      }`}
                    >
                      <span>{category.name}</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        selectedCategory === category.id
                          ? 'bg-white/20'
                          : 'bg-gray-100 dark:bg-gray-800'
                      }`}>
                        {category.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="font-semibold text-text-primary mb-3">نطاق السعر</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm text-text-tertiary">
                    <span>{priceRange[0]} ج.م</span>
                    <span>{priceRange[1]} ج.م</span>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                      className="flex-1"
                    />
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>

              {/* Brands */}
              <div className="mb-6">
                <h3 className="font-semibold text-text-primary mb-3">العلامات التجارية</h3>
                <div className="space-y-2">
                  {brands.map(brand => (
                    <label key={brand.id} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand.id)}
                        onChange={() => toggleBrand(brand.id)}
                        className="rounded border-border-primary text-primary-500 focus:ring-primary-500"
                      />
                      <span className="text-sm text-text-tertiary group-hover:text-text-primary transition-colors">
                        {brand.name}
                      </span>
                      <span className="text-xs text-text-muted ml-auto">({brand.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Ratings */}
              <div className="mb-6">
                <h3 className="font-semibold text-text-primary mb-3">التقييمات</h3>
                <div className="space-y-2">
                  {ratings.map((rating, index) => (
                    <label key={index} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedRatings.includes(rating.stars)}
                        onChange={() => toggleRating(rating.stars)}
                        className="rounded border-border-primary text-primary-500 focus:ring-primary-500"
                      />
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < rating.stars
                                ? 'text-amber-500 fill-amber-500'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-text-muted">({rating.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              <Button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setPriceRange([0, 1000]);
                  setSelectedBrands([]);
                  setSelectedRatings([]);
                }}
                variant="outline"
                className="w-full border-border-primary text-text-primary hover:bg-primary-50 dark:hover:bg-primary-900/20"
              >
                مسح الفلاتر
              </Button>
            </div>
          </motion.div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Sort Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-bg-card rounded-3xl p-4 mb-6 border border-border-primary shadow-sm"
            >
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-sm text-text-tertiary">
                  عرض <span className="font-semibold text-text-primary">{filteredProducts.length}</span> منتج
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-text-tertiary">ترتيب حسب:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-border-primary bg-bg-primary text-text-primary focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                  >
                    <option value="newest">الأحدث أولاً</option>
                    <option value="price-low">السعر: من الأقل للأعلى</option>
                    <option value="price-high">السعر: من الأعلى للأقل</option>
                    <option value="rating">الأعلى تقييماً</option>
                  </select>
                </div>
              </div>
            </motion.div>

            {/* Products Grid */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-48 bg-muted rounded-3xl mb-4" />
                    <div className="h-6 bg-muted rounded-full mb-2" />
                    <div className="h-4 bg-muted rounded-full mb-2" />
                    <div className="h-10 bg-muted rounded-full" />
                  </div>
                ))}
              </div>
            ) : (
              <>
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6"
                >
                  {filteredProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      variants={itemVariants}
                      whileHover="hover"
                      className="group relative"
                    >
                      <motion.div variants={cardHoverVariants}>
                        <Card className="backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col border border-border-primary bg-bg-card">
                          {/* Product Image */}
                          <div className="relative h-48 overflow-hidden">
                            <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center">
                              <Shield className="w-16 h-16 text-gray-400 dark:text-gray-600" />
                            </div>
                            
                            {/* Badges */}
                            <div className="absolute top-4 right-4 flex flex-col gap-2">
                              {product.isNew && (
                                <Badge className="bg-accent-emerald text-white border-0 text-xs">
                                  جديد
                                </Badge>
                              )}
                              {product.isFeatured && (
                                <Badge className="bg-accent-gold text-gray-900 border-0 text-xs">
                                  متميز
                                </Badge>
                              )}
                            </div>
                          </div>

                          {/* Product Content */}
                          <div className="p-6 flex-grow flex flex-col">
                            <div className="flex-grow">
                              <h3 className="text-lg font-bold mb-2 text-text-primary line-clamp-2">
                                {product.name}
                              </h3>
                              <p className="text-sm text-text-tertiary mb-3 line-clamp-2">
                                {product.description}
                              </p>

                              {/* Rating */}
                              <div className="flex items-center gap-2 mb-3">
                                <div className="flex items-center gap-1">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`w-4 h-4 ${
                                        i < Math.floor(product.rating)
                                          ? 'text-amber-500 fill-amber-500'
                                          : 'text-gray-300'
                                      }`}
                                    />
                                  ))}
                                </div>
                                <span className="text-xs text-text-muted">({product.reviewCount})</span>
                              </div>

                              {/* Price */}
                              <div className="flex items-center gap-2 mb-4">
                                <span className="text-xl font-bold text-text-primary">
                                  {product.price} ج.م
                                </span>
                                {product.originalPrice > product.price && (
                                  <span className="text-sm text-text-tertiary line-through">
                                    {product.originalPrice} ج.م
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-2">
                              <Button className="flex-1 bg-primary-500 hover:bg-primary-600 text-white text-sm">
                                <ShoppingCart className="w-4 h-4 ml-2" />
                                أضف للسلة
                              </Button>
                              <Button variant="outline" size="icon" className="border-border-primary">
                                <Heart className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Load More */}
                {filteredProducts.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                  >
                    <Button
                      variant="outline"
                      size="lg"
                      className="group font-semibold px-8 py-6 rounded-2xl border-border-primary text-text-primary hover:bg-primary-50 dark:hover:bg-primary-900/20"
                    >
                      <span>تحميل المزيد</span>
                      <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
                    </Button>
                  </motion.div>
                )}

                {/* No Results */}
                {filteredProducts.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16 col-span-full"
                  >
                    <Search className="w-16 h-16 text-text-muted mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-text-primary mb-2">لم نعثر على منتجات</h3>
                    <p className="text-text-tertiary mb-6">جرب تعديل عوامل التصفية أو مصطلحات البحث</p>
                  </motion.div>
                )}
              </>
            )}
          </div>
        </div>
      </SectionContainer>
    </section>
  );
};

export default function HomePage() {
  const featuresSectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [isLoading, setIsLoading] = useState(true);
  const variants = createVariants(prefersReducedMotion);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { number: '5000+', label: 'عميل واثق', icon: Users },
    { number: '12+', label: 'سنة خبرة', icon: Award },
    { number: '98%', label: 'رضا العملاء', icon: Star },
    { number: '24/7', label: 'دعم فني', icon: Clock },
  ];

  const handleScrollClick = () => {
    if (featuresSectionRef.current) {
      featuresSectionRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg-primary">
        <SectionContainer className="py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="h-8 w-64 bg-muted rounded-full animate-pulse" />
              <div className="space-y-3">
                <div className="h-16 bg-muted rounded animate-pulse" />
                <div className="h-16 bg-muted rounded animate-pulse" />
              </div>
              <div className="h-6 w-4/5 bg-muted rounded animate-pulse" />
              <div className="grid grid-cols-2 gap-4 mt-8">
                {[1, 2].map((i) => (
                  <div
                    key={i}
                    className="h-32 bg-muted rounded-3xl animate-pulse"
                  />
                ))}
              </div>
            </div>
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-40 bg-muted rounded-3xl animate-pulse"
                />
              ))}
            </div>
          </div>
        </SectionContainer>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-bg-primary text-text-primary">
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-500 via-primary-600 to-accent-sapphire dark:from-primary-700 dark:via-primary-800 dark:to-primary-900">
        <FloatingIcons />
        
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Gradient Orbs */}
          <motion.div
            className="absolute -top-20 -left-20 w-80 h-80 bg-primary-400/20 dark:bg-primary-600/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute -bottom-20 -right-20 w-96 h-96 bg-accent-sapphire/15 dark:bg-accent-sapphire/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 2,
            }}
          />

          {/* Grid Overlay */}
          <div
            className="absolute inset-0 opacity-[0.02] dark:opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(var(--primary-500) 1px, transparent 1px),
                         linear-gradient(90deg, var(--primary-500) 1px, transparent 1px)`,
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        <SectionContainer className="py-16 lg:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            {/* Content Section */}
            <motion.div
              initial="initial"
              animate="animate"
              variants={variants.staggerContainer}
              className="space-y-8 lg:space-y-4 text-white"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Badge className="px-4 py-2 bg-white/20 backdrop-blur-sm border-white/30 text-white">
                  <Zap className="w-4 h-4 ml-2" />
                  السلامة أولاً
                </Badge>
              </motion.div>

              {/* Heading */}
              <motion.div variants={variants.fadeInUp} className="space-y-6">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight tracking-tight">
                  <span className="block">حماية</span>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-900">
                    استثنائية
                  </span>
                  <span className="block">لبيئات العمل</span>
                </h1>
              </motion.div>

              {/* Description */}
              <motion.p
                variants={variants.fadeInUp}
                className="text-lg sm:text-xl max-w-xl leading-relaxed font-light opacity-90"
              >
                بروتكتا توفر أحدث حلول السلامة الشخصية بجودة عالمية لحماية العاملين في مختلف المجالات الصناعية والإنشائية
              </motion.p>

              {/* Stats */}
              <motion.div
                variants={variants.staggerContainer}
                className="grid grid-cols-2 gap-4 mt-8"
              >
                {stats.slice(0, 2).map((stat, i) => (
                  <motion.div
                    key={i}
                    variants={variants.fadeInUp}
                    className="group relative p-5 rounded-2xl backdrop-blur-md transition-all duration-500 hover:scale-105 bg-white/10 border border-white/20"
                  >
                    <div className="text-center space-y-3">
                      <div className="w-12 h-12 mx-auto rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 bg-white/20">
                        <stat.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-2xl font-bold text-white">
                        {stat.number}
                      </div>
                      <div className="text-sm font-medium text-white/80">
                        {stat.label}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                variants={variants.fadeInUp}
                className="flex flex-col sm:flex-row gap-4 mt-8"
              >
                <Button
                  asChild
                  size="lg"
                  className="group relative overflow-hidden font-semibold px-8 py-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-white text-primary-600 hover:bg-gray-100"
                >
                  <Link to="/products" className="flex items-center gap-3">
                    <span>تسوق الآن</span>
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[100%] group-hover:translate-x-[-100%] transition-transform duration-1000" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="group px-8 py-6 rounded-2xl border-2 backdrop-blur-sm transition-all duration-300 hover:scale-105 border-white text-white hover:bg-white hover:text-primary-600"
                >
                  <Link to="/categories" className="flex items-center gap-2">
                    <span>استكشاف الفئات</span>
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
                  </Link>
                </Button>
              </motion.div>
            </motion.div>

            {/* Categories Slider */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.3,
                ease: 'easeOut',
              }}
              className="relative"
            >
              <HeroCategoriesSlider />
            </motion.div>
          </div>
        </SectionContainer>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer group z-10"
          animate={{
            y: [0, 12, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          onClick={handleScrollClick}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="w-6 h-10 border-2 rounded-full flex justify-center backdrop-blur-sm group-hover:border-primary-300 transition-colors duration-300 border-white/50">
            <motion.div
              className="w-1 h-3 rounded-full mt-2 group-hover:bg-primary-300 transition-colors duration-300 bg-white/70"
              animate={{
                y: [0, 16, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>
        </motion.div>
      </section>

      {/* CATEGORIES SECTION */}
      <CategoriesSection />

      {/* LATEST PRODUCTS SECTION */}
      <LatestProductsSection />

      {/* ALL PRODUCTS SECTION */}
      <AllProductsSection />

      {/* CONTACT BANNER */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-gray-900 via-primary-900 to-gray-900 dark:from-gray-950 dark:via-primary-950 dark:to-gray-950 text-white">
        <SectionContainer>
          <motion.div
            initial="initial"
            whileInView="animate"
            variants={variants.staggerContainer}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h2
              variants={variants.fadeInUp}
              className="text-4xl lg:text-5xl font-bold mb-6"
            >
              مستعدون لحمايتك
            </motion.h2>
            <motion.p
              variants={variants.fadeInUp}
              className="text-lg text-gray-300 mb-12"
            >
              تواصل مع فريقنا للحصول على استشارة مجانية حول أفضل حلول السلامة لعملك
            </motion.p>

            <motion.div
              variants={variants.fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="group px-8 py-6 text-lg bg-white text-primary-600 hover:bg-gray-100"
              >
                <Link to="/contact">
                  تواصل معنا
                  <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-primary-600 px-8 py-6 text-lg"
              >
                <Link to="/quote">
                  اطلب عرض سعر
                  <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              variants={variants.fadeIn}
              className="flex flex-col sm:flex-row items-center justify-center gap-8 text-gray-300 text-sm"
            >
              <a
                href="tel:+201001188044"
                className="flex items-center gap-2 hover:text-white transition-all"
              >
                <Phone className="w-4 h-4" /> +20 100 118 8044
              </a>
              <a
                href="mailto:info@protacta.com"
                className="flex items-center gap-2 hover:text-white transition-all"
              >
                <Mail className="w-4 h-4" /> info@protacta.com
              </a>
              <a
                href="https://maps.google.com/"
                className="flex items-center gap-2 hover:text-white transition-all"
              >
                <MapPin className="w-4 h-4" /> محافظة البحيرة, مصر 
              </a>
            </motion.div>
          </motion.div>
        </SectionContainer>
      </section>

      {/* Global Styles */}
      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}

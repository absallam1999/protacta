import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PageAnimation,
  StaggerContainer,
  StaggerItem,
  fadeInUp,
  cardHover,
  buttonHover,
} from "../../animations";
import {
  Search,
  Filter,
  Grid,
  List,
  Star,
  ShoppingCart,
  Heart,
  Eye,
  Shield,
  Truck,
  Clock,
  CheckCircle,
  ChevronLeft,
  Package,
  Zap,
  Users,
  Award,
  Flame,
  Sparkles,
  TrendingUp,
  X,
  Plus,
  Minus,
} from "lucide-react";

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [sortBy, setSortBy] = useState("featured");
  const [minRating, setMinRating] = useState(0);
  const [viewMode, setViewMode] = useState("grid");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [wishlist, setWishlist] = useState(new Set());
  const [cart, setCart] = useState(new Set());

  // Sample Products
  const allProducts = [
    {
      id: 1,
      name: "خوذة السلامة برو ماكس - الجيل الجديد",
      price: 899,
      category: "helmets",
      rating: 4.8,
      inStock: true,
      description:
        "خوذة سلامة احترافية مع حماية متكاملة للرأس وتصميم مريح للاستخدام الطويل",
      features: ["مقاومة الصدمات", "تهوية مدمجة", "خفة الوزن", "مقاومة الخدش"],
      isNew: true,
      discount: 15,
      tags: ["الأكثر مبيعاً", "جديد"],
      delivery: "شحن سريع 24h",
      warranty: "ضمان 3 سنوات",
      images: ["/api/placeholder/400/400"],
      specifications: {
        material: "بولي كربونات",
        weight: "450 جرام",
        certification: "CE, ANSI",
      },
    },
    {
      id: 2,
      name: "نظارات حماية UV+ المتطورة",
      price: 399,
      category: "glasses",
      rating: 4.6,
      inStock: true,
      description: "نظارات حماية متقدمة من الأشعة فوق البنفسجية مع حماية كاملة",
      features: [
        "حماية UV 100%",
        "عدسات مضادة للخدش",
        "إطار مرن",
        "خفيفة الوزن",
      ],
      isNew: false,
      discount: 0,
      tags: ["مقاوم للضباب"],
      delivery: "شحن مجاني",
      warranty: "ضمان سنة",
      images: ["/api/placeholder/400/400"],
      specifications: {
        material: "بولي كربونات",
        weight: "45 جرام",
        certification: "EN166",
      },
    },
    {
      id: 3,
      name: "قفازات عمل مقاومة للحرارة العالية",
      price: 249,
      category: "gloves",
      rating: 4.9,
      inStock: true,
      description: "قفازات احترافية مقاومة للحرارة حتى 500 درجة مئوية",
      features: ["مقاومة للحرارة", "مرنة ومريحة", "عازلة", "متينة"],
      isNew: true,
      discount: 10,
      tags: ["مقاوم للحرارة"],
      delivery: "شحن سريع",
      warranty: "ضمان سنتين",
      images: ["/api/placeholder/400/400"],
      specifications: {
        material: "كيفلار",
        weight: "120 جرام",
        certification: "EN407",
      },
    },
    {
      id: 4,
      name: "حذاء أمان فولاذي صناعي",
      price: 1299,
      category: "shoes",
      rating: 5.0,
      inStock: false,
      description: "حذاء أمان صناعي مع نعل فولاذي وحماية شاملة للقدم",
      features: ["نعل فولاذي", "مضاد للانزلاق", "مقاوم للماء", "مريح"],
      isNew: false,
      discount: 0,
      tags: ["صناعي"],
      delivery: "شحن مجاني",
      warranty: "ضمان سنة",
      images: ["/api/placeholder/400/400"],
      specifications: {
        material: "جلد طبيعي",
        weight: "1.2 كجم",
        certification: "EN ISO 20345",
      },
    },
    {
      id: 5,
      name: "طفاية حريق CO2 احترافية",
      price: 1899,
      category: "extinguishers",
      rating: 4.7,
      inStock: true,
      description: "طفاية حريق ثاني أكسيد الكربون للحرائق الكهربائية والصناعية",
      features: ["سعة 6 كجم", "شهادة الجودة", "سهلة الاستخدام", "آمنة"],
      isNew: false,
      discount: 20,
      tags: ["صناعي"],
      delivery: "شحن سريع",
      warranty: "ضمان 5 سنوات",
      images: ["/api/placeholder/400/400"],
      specifications: {
        material: "صلب",
        weight: "8.5 كجم",
        certification: "EN3",
      },
    },
    {
      id: 6,
      name: "صندوق إسعافات أولية متكامل",
      price: 599,
      category: "firstaid",
      rating: 4.5,
      inStock: true,
      description: "صندوق إسعافات أولية شامل يحتوي على جميع الأدوات الأساسية",
      features: ["24 قطعة", "مطابق للمواصفات", "سهل الحمل", "منظم"],
      isNew: false,
      discount: 5,
      tags: ["مستلزمات طبية"],
      delivery: "شحن مجاني",
      warranty: "ضمان سنة",
      images: ["/api/placeholder/400/400"],
      specifications: {
        material: "بلاستيك",
        weight: "2.5 كجم",
        certification: "DIN 13164",
      },
    },
    {
      id: 7,
      name: "سترة عاكسة للرؤية العالية",
      price: 179,
      category: "vests",
      rating: 4.8,
      inStock: true,
      description: "سترة عاكسة عالية الجودة للرؤية في الظروف المنخفضة الإضاءة",
      features: ["عاكس عالي الجودة", "مقاوم للماء", "مقاسات متعددة", "مريحة"],
      isNew: true,
      discount: 0,
      tags: ["عاكس"],
      delivery: "شحن سريع",
      warranty: "ضمان سنة",
      images: ["/api/placeholder/400/400"],
      specifications: {
        material: "بوليستر",
        weight: "280 جرام",
        certification: "EN ISO 20471",
      },
    },
    {
      id: 8,
      name: "جهاز تنفس صناعي متقدم",
      price: 4499,
      category: "respirators",
      rating: 4.9,
      inStock: true,
      description: "جهاز تنفس صناعي متطور مع فلتر متعدد المراحل وحماية شاملة",
      features: ["فلتر متعدد المراحل", "مريح للاستخدام", "صامت", "خفيف الوزن"],
      isNew: false,
      discount: 25,
      tags: ["صناعي"],
      delivery: "شحن مجاني",
      warranty: "ضمان 3 سنوات",
      images: ["/api/placeholder/400/400"],
      specifications: {
        material: "سيليكون",
        weight: "650 جرام",
        certification: "EN 149",
      },
    },
  ];

  // Categories with Lucide Icons
  const categories = [
    {
      id: "all",
      label: "جميع المنتجات",
      icon: Grid,
      count: allProducts.length,
      color: "from-primary-500 to-primary-600",
    },
    {
      id: "helmets",
      label: "الخوذات",
      icon: Shield,
      count: 2,
      color: "from-blue-500 to-blue-600",
    },
    {
      id: "glasses",
      label: "النظارات",
      icon: Eye,
      count: 1,
      color: "from-green-500 to-green-600",
    },
    {
      id: "gloves",
      label: "القفازات",
      icon: Package,
      count: 1,
      color: "from-orange-500 to-orange-600",
    },
    {
      id: "shoes",
      label: "الأحذية",
      icon: Zap,
      count: 1,
      color: "from-purple-500 to-purple-600",
    },
    {
      id: "extinguishers",
      label: "الإطفاء",
      icon: Flame,
      count: 1,
      color: "from-red-500 to-red-600",
    },
    {
      id: "firstaid",
      label: "الإسعافات",
      icon: Heart,
      count: 1,
      color: "from-pink-500 to-pink-600",
    },
    {
      id: "vests",
      label: "السترات",
      icon: Users,
      count: 1,
      color: "from-teal-500 to-teal-600",
    },
    {
      id: "respirators",
      label: "التنفس",
      icon: Award,
      count: 1,
      color: "from-indigo-500 to-indigo-600",
    },
  ];

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let filtered = allProducts;

    // Search
    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.features.some((f) =>
            f.toLowerCase().includes(searchQuery.toLowerCase()),
          ),
      );
    }

    // Category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Price Range
    filtered = filtered.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1],
    );

    // Rating
    filtered = filtered.filter((p) => p.rating >= minRating);

    // Sort
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "new":
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case "featured":
      default:
        // Featured: New items first, then by rating
        filtered.sort((a, b) => {
          if (a.isNew && !b.isNew) return -1;
          if (!a.isNew && b.isNew) return 1;
          return b.rating - a.rating;
        });
        break;
    }

    return filtered;
  }, [searchQuery, selectedCategory, priceRange, sortBy, minRating]);

  // Enhanced Custom Dropdown Component
  const SortDropdown = ({ value, onChange, options }) => {
    const [isOpen, setIsOpen] = useState(false);
    const selectedOption =
      options.find((opt) => opt.value === value) || options[0];

    return (
      <div className="relative">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 min-w-[200px] justify-between group border"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-primary)",
            color: "var(--text-primary)",
          }}
          whileHover={{ scale: 1.02, borderColor: "var(--primary-500)" }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="font-medium text-sm">{selectedOption.label}</span>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronLeft
              className="w-4 h-4 transition-colors duration-300"
              style={{ color: "var(--text-tertiary)" }}
            />
          </motion.div>
        </motion.button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 mt-2 z-50 rounded-2xl shadow-xl overflow-hidden border"
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-primary)",
              }}
            >
              {options.map((option) => (
                <motion.button
                  key={option.value}
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`w-full text-right px-4 py-3 transition-all duration-200 flex items-center justify-between border-b last:border-b-0 ${
                    value === option.value
                      ? "text-primary-600 bg-primary-50"
                      : "hover:bg-bg-secondary"
                  }`}
                  style={{
                    borderColor: "var(--border-primary)",
                    color:
                      value === option.value
                        ? "var(--primary-600)"
                        : "var(--text-primary)",
                  }}
                  whileHover={{ x: 4 }}
                >
                  <span className="font-medium text-sm">{option.label}</span>
                  {value === option.value && (
                    <CheckCircle
                      className="w-4 h-4"
                      style={{ color: "var(--primary-500)" }}
                    />
                  )}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Close dropdown when clicking outside */}
        {isOpen && (
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
        )}
      </div>
    );
  };

  const sortOptions = [
    { value: "featured", label: "مميز" },
    { value: "new", label: "الأحدث" },
    { value: "price-low", label: "السعر: من الأقل" },
    { value: "price-high", label: "السعر: من الأعلى" },
    { value: "rating", label: "الأعلى تقييماً" },
  ];

  // Enhanced Filter Sidebar
  const FilterSidebar = () => (
    <motion.div
      initial={{ x: -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -300, opacity: 0 }}
      className="fixed inset-y-0 left-0 z-50 w-80 bg-bg-card border-r border-border-primary p-6 overflow-y-auto"
    >
      <div className="flex items-center justify-between mb-6">
        <h3
          className="text-lg font-bold"
          style={{ color: "var(--text-primary)" }}
        >
          الفلاتر
        </h3>
        <button
          onClick={() => setIsFilterOpen(false)}
          className="p-2 rounded-lg hover:bg-bg-secondary transition-colors"
          style={{ color: "var(--text-primary)" }}
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Filter content would go here */}
      <div className="space-y-6">
        {/* Price Range Filter */}
        <div>
          <h4
            className="font-semibold mb-3"
            style={{ color: "var(--text-primary)" }}
          >
            نطاق السعر
          </h4>
          <div className="space-y-3">
            <input
              type="range"
              min="0"
              max="5000"
              value={priceRange[1]}
              onChange={(e) =>
                setPriceRange([priceRange[0], parseInt(e.target.value)])
              }
              className="w-full"
            />
            <div
              className="flex justify-between text-sm"
              style={{ color: "var(--text-tertiary)" }}
            >
              <span>0 ج.م</span>
              <span>{priceRange[1]} ج.م</span>
            </div>
          </div>
        </div>

        {/* Rating Filter */}
        <div>
          <h4
            className="font-semibold mb-3"
            style={{ color: "var(--text-primary)" }}
          >
            التقييم
          </h4>
          <div className="space-y-2">
            {[4, 3, 2, 1].map((rating) => (
              <button
                key={rating}
                onClick={() => setMinRating(rating)}
                className={`flex items-center gap-2 w-full p-2 rounded-lg transition-colors ${
                  minRating === rating
                    ? "bg-primary-50 text-primary-600"
                    : "hover:bg-bg-secondary"
                }`}
              >
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < rating ? "text-amber-500 fill-amber-500" : "text-gray-300"}`}
                    />
                  ))}
                </div>
                <span className="text-sm">فما فوق</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <PageAnimation
      className="min-h-screen transition-colors duration-300"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Premium Hero Section */}
      <section
        className="relative py-20 md:py-28 overflow-hidden transition-colors duration-300"
        style={{ background: "var(--gradient-subtle)" }}
      >
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 transition-colors duration-300"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, var(--border-primary) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
              opacity: 0.03,
            }}
          />

          {/* Floating Elements */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full opacity-10"
              style={{
                background: "var(--primary-500)",
                width: Math.random() * 100 + 50,
                height: Math.random() * 100 + 50,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, Math.random() * 20 - 10, 0],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <motion.div
            className="text-center"
            variants={fadeInUp}
            initial="initial"
            animate="animate"
          >
            {/* Premium Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-8 transition-colors duration-300 border"
              style={{
                background: "var(--primary-50)",
                borderColor: "var(--primary-200)",
                color: "var(--primary-700)",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Sparkles className="w-4 h-4" />
              <span className="font-semibold text-sm">
                مجموعة المنتجات المميزة
              </span>
            </motion.div>

            <h1
              className="text-5xl md:text-7xl font-bold mb-6 transition-colors duration-300"
              style={{ color: "var(--text-primary)" }}
            >
              <span
                style={{
                  background: "var(--gradient-primary)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                منتجاتنا
              </span>
            </h1>

            <p
              className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed mb-8 transition-colors duration-300"
              style={{ color: "var(--text-secondary)" }}
            >
              اكتشف معدات السلامة المعتمدة بأفضل الأسعار وجودة لا تضاهى لحماية
              فريقك وأعمالك
            </p>

            {/* Premium Stats */}
            <motion.div
              className="flex flex-wrap justify-center gap-8 mt-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {[
                { number: "250+", label: "منتج مميز", icon: Award },
                { number: "4.8", label: "تقييم العملاء", icon: Star },
                { number: "24/7", label: "دعم فني", icon: Clock },
                { number: "100%", label: "ضمان الجودة", icon: Shield },
              ].map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    className="group relative text-center p-8 rounded-3xl transition-all duration-500 cursor-pointer overflow-hidden w-52 h-52"
                    style={{
                      background: "var(--bg-glass)",
                      border: "1px solid var(--border-glass)",
                      backdropFilter: "blur(10px)",
                    }}
                    whileHover={{
                      scale: 1.02,
                      y: -8,
                      background: "var(--bg-card)",
                      borderColor: "var(--primary-200)",
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                    }}
                  >
                    {/* Animated Background Gradient */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: "var(--gradient-subtle)",
                      }}
                    />

                    {/* Shine Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

                    {/* Glow Effect */}
                    <div className="absolute -inset-2 bg-gradient-to-r from-primary-500/10 to-blue-500/5 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500" />

                    <div className="relative z-10">
                      {/* Icon Container */}
                      <motion.div
                        className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center relative overflow-hidden group/icon"
                        style={{
                          background: "var(--gradient-primary)",
                          boxShadow: "0 8px 32px var(--primary-500/20)",
                        }}
                        whileHover={{
                          scale: 1.1,
                          rotate: 5,
                        }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        {/* Icon Background Animation */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover/icon:opacity-100 transition-opacity duration-300" />

                        {/* Icon Pulse Effect */}
                        <div className="absolute inset-0 rounded-2xl border-2 border-white/30 opacity-0 group-hover/icon:opacity-100 group-hover/icon:animate-ping" />

                        <IconComponent className="w-7 h-7 text-white relative z-10" />
                      </motion.div>

                      {/* Number with Counter Animation */}
                      <motion.div
                        className="text-3xl md:text-4xl font-bold mb-2 transition-all duration-500"
                        style={{
                          color: "var(--text-primary)",
                          background: "var(--gradient-primary)",
                          backgroundClip: "text",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        }}
                        whileHover={{ scale: 1.05 }}
                      >
                        {stat.number}
                      </motion.div>

                      {/* Label */}
                      <div
                        className="text-sm font-semibold uppercase tracking-wider transition-all duration-500 group-hover:tracking-widest"
                        style={{
                          color: "var(--text-secondary)",
                          letterSpacing: "0.05em",
                        }}
                      >
                        {stat.label}
                      </div>

                      {/* Subtle Decorative Elements */}
                      <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-primary-500/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100" />
                      <div className="absolute bottom-3 left-3 w-2 h-2 rounded-full bg-primary-500/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200" />
                    </div>

                    {/* Border Animation */}
                    <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-primary-500/20 transition-all duration-500" />
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Filter & Search Section */}
      <section
        className="py-6 transition-colors duration-300"
        style={{
          background: "var(--bg-card)",
          borderBottom: "1px solid var(--border-primary)",
        }}
      >
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            {/* Search */}
            <motion.div
              className="flex-1 max-w-2xl"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="relative group">
                <Search
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-300"
                  style={{ color: "var(--text-tertiary)" }}
                />
                <input
                  type="text"
                  placeholder="ابحث عن منتج، فئة، أو ميزة محددة..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-4 pr-12 py-4 rounded-2xl transition-all duration-300 border focus:border-primary-500 focus:ring-2 focus:ring-primary-200"
                  style={{
                    background: "var(--bg-card)",
                    borderColor: "var(--border-primary)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>
            </motion.div>

            {/* Controls */}
            <motion.div
              className="flex flex-wrap gap-4 items-center"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {/* Filter Button for Mobile */}
              <motion.button
                onClick={() => setIsFilterOpen(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-3 rounded-2xl border transition-colors duration-300"
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border-primary)",
                  color: "var(--text-primary)",
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Filter className="w-4 h-4" />
                <span className="font-medium text-sm">الفلاتر</span>
              </motion.button>

              {/* View Mode Toggle */}
              <div
                className="flex items-center gap-1 p-1 rounded-xl transition-colors duration-300 border"
                style={{
                  background: "var(--bg-secondary)",
                  borderColor: "var(--border-primary)",
                }}
              >
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-all duration-300 ${
                    viewMode === "grid"
                      ? "text-white"
                      : "text-text-tertiary hover:text-text-primary"
                  }`}
                  style={{
                    background:
                      viewMode === "grid"
                        ? "var(--gradient-primary)"
                        : "transparent",
                  }}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-all duration-300 ${
                    viewMode === "list"
                      ? "text-white"
                      : "text-text-tertiary hover:text-text-primary"
                  }`}
                  style={{
                    background:
                      viewMode === "list"
                        ? "var(--gradient-primary)"
                        : "transparent",
                  }}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              {/* Sort Dropdown */}
              <SortDropdown
                value={sortBy}
                onChange={setSortBy}
                options={sortOptions}
              />

              {/* Results Count */}
              <div
                className="px-4 py-2 rounded-xl font-medium transition-colors duration-300 border"
                style={{
                  background: "var(--primary-50)",
                  borderColor: "var(--primary-200)",
                  color: "var(--primary-600)",
                }}
              >
                <span className="text-sm">{filteredProducts.length} منتج</span>
              </div>
            </motion.div>
          </div>

          {/* Category Quick Filters */}
          <motion.div
            className="flex flex-wrap gap-3 mt-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {categories.map((cat) => (
              <motion.button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 border ${
                  selectedCategory === cat.id
                    ? "text-white shadow-lg"
                    : "hover:bg-bg-secondary"
                }`}
                style={{
                  background:
                    selectedCategory === cat.id
                      ? "var(--gradient-primary)"
                      : "var(--bg-card)",
                  borderColor:
                    selectedCategory === cat.id
                      ? "var(--primary-500)"
                      : "var(--border-primary)",
                  color:
                    selectedCategory === cat.id
                      ? "var(--text-on-primary)"
                      : "var(--text-primary)",
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <cat.icon className="w-4 h-4" />
                <span className="font-medium text-sm">{cat.label}</span>
                <span className="text-xs opacity-80">({cat.count})</span>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="relative">
        {/* Full width background */}
        <div
          className="absolute inset-0 -z-10"
          style={{ background: "var(--bg-card)" }}
        />
        <div className="container mx-auto px-4 max-w-7xl py-8">
          <div className="flex gap-8">
            {/* Filter Sidebar - Desktop */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden lg:block w-80 flex-shrink-0"
            >
              <div
                className="rounded-2xl p-6 border transition-colors duration-300 sticky top-32"
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border-primary)",
                }}
              >
                <h3
                  className="text-lg font-bold mb-6"
                  style={{ color: "var(--text-primary)" }}
                >
                  تصفية النتائج
                </h3>

                {/* Price Range Filter */}
                <div className="mb-8">
                  <h4
                    className="font-semibold mb-4"
                    style={{ color: "var(--text-primary)" }}
                  >
                    نطاق السعر
                  </h4>
                  <div className="space-y-4">
                    <input
                      type="range"
                      min="0"
                      max="5000"
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([priceRange[0], parseInt(e.target.value)])
                      }
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                      style={{
                        background: "var(--bg-secondary)",
                      }}
                    />
                    <div
                      className="flex justify-between text-sm"
                      style={{ color: "var(--text-tertiary)" }}
                    >
                      <span>0 ج.م</span>
                      <span>{priceRange[1]} ج.م</span>
                    </div>
                  </div>
                </div>

                {/* Rating Filter */}
                <div className="mb-8">
                  <h4
                    className="font-semibold mb-4"
                    style={{ color: "var(--text-primary)" }}
                  >
                    مستوى التقييم
                  </h4>
                  <div className="space-y-3">
                    {[4, 3, 2, 1].map((rating) => (
                      <button
                        key={rating}
                        onClick={() =>
                          setMinRating(minRating === rating ? 0 : rating)
                        }
                        className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all duration-300 border ${
                          minRating === rating
                            ? "bg-primary-50 border-primary-200"
                            : "border-transparent hover:bg-bg-secondary"
                        }`}
                        style={{
                          color:
                            minRating === rating
                              ? "var(--primary-600)"
                              : "var(--text-primary)",
                        }}
                      >
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${i < rating ? "text-amber-500 fill-amber-500" : "text-gray-300 dark:text-gray-600"}`}
                            />
                          ))}
                        </div>
                        <span className="text-sm font-medium">فما فوق</span>
                        {minRating === rating && (
                          <CheckCircle
                            className="w-4 h-4 ml-auto"
                            style={{ color: "var(--primary-500)" }}
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clear Filters Button */}
                <motion.button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                    setPriceRange([0, 5000]);
                    setMinRating(0);
                  }}
                  className="w-full py-3 rounded-xl font-medium transition-all duration-300 border"
                  style={{
                    background: "var(--bg-secondary)",
                    borderColor: "var(--border-primary)",
                    color: "var(--text-primary)",
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  مسح الفلاتر
                </motion.button>
              </div>
            </motion.div>

            {/* Premium Products Grid */}
            <div className="flex-1">
              {filteredProducts.length === 0 ? (
                <motion.div
                  className="text-center py-32 rounded-2xl transition-colors duration-300 border"
                  style={{
                    background: "var(--bg-card)",
                    borderColor: "var(--border-primary)",
                  }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div
                    className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center transition-colors duration-300"
                    style={{ background: "var(--primary-100)" }}
                  >
                    <Search
                      className="w-10 h-10"
                      style={{ color: "var(--primary-500)" }}
                    />
                  </div>
                  <h3
                    className="text-2xl font-bold mb-3 transition-colors duration-300"
                    style={{ color: "var(--text-primary)" }}
                  >
                    لا توجد منتجات تطابق بحثك
                  </h3>
                  <p
                    className="mb-8 transition-colors duration-300 text-lg"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    جرب استخدام كلمات بحث مختلفة أو تصفح الفئات الأخرى
                  </p>
                  <motion.button
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("all");
                      setPriceRange([0, 5000]);
                      setMinRating(0);
                    }}
                    className="px-8 py-4 rounded-xl font-medium transition-all duration-300"
                    style={{
                      background: "var(--gradient-primary)",
                      color: "var(--text-on-primary)",
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    إعادة تعيين الفلاتر
                  </motion.button>
                </motion.div>
              ) : viewMode === "grid" ? (
                <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <StaggerItem key={product.id}>
                      <ProductCard
                        product={product}
                        viewMode={viewMode}
                        onQuickView={() => setQuickViewProduct(product)}
                        wishlist={wishlist}
                        onWishlistToggle={() => {
                          const newWishlist = new Set(wishlist);
                          if (newWishlist.has(product.id)) {
                            newWishlist.delete(product.id);
                          } else {
                            newWishlist.add(product.id);
                          }
                          setWishlist(newWishlist);
                        }}
                        cart={cart}
                        onCartToggle={() => {
                          const newCart = new Set(cart);
                          if (newCart.has(product.id)) {
                            newCart.delete(product.id);
                          } else {
                            newCart.add(product.id);
                          }
                          setCart(newCart);
                        }}
                      />
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              ) : (
                <StaggerContainer className="space-y-6">
                  {filteredProducts.map((product) => (
                    <StaggerItem key={product.id}>
                      <ProductCard
                        product={product}
                        viewMode={viewMode}
                        onQuickView={() => setQuickViewProduct(product)}
                        wishlist={wishlist}
                        onWishlistToggle={() => {
                          const newWishlist = new Set(wishlist);
                          if (newWishlist.has(product.id)) {
                            newWishlist.delete(product.id);
                          } else {
                            newWishlist.add(product.id);
                          }
                          setWishlist(newWishlist);
                        }}
                        cart={cart}
                        onCartToggle={() => {
                          const newCart = new Set(cart);
                          if (newCart.has(product.id)) {
                            newCart.delete(product.id);
                          } else {
                            newCart.add(product.id);
                          }
                          setCart(newCart);
                        }}
                      />
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              )}

              {/* Load More Button */}
              {filteredProducts.length > 0 && (
                <motion.div
                  className="text-center mt-12"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <motion.button
                    className="px-8 py-4 rounded-2xl font-medium transition-all duration-300 border"
                    style={{
                      background: "var(--bg-card)",
                      borderColor: "var(--border-primary)",
                      color: "var(--text-primary)",
                    }}
                    whileHover={{
                      scale: 1.05,
                      borderColor: "var(--primary-500)",
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    تحميل المزيد من المنتجات
                  </motion.button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <section
        className="py-20 transition-colors duration-300"
        style={{ background: "var(--gradient-luxury)" }}
      >
        <div className="container mx-auto px-4 max-w-4xl text-center text-white">
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              هل تحتاج إلى مساعدة في الاختيار؟
            </h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto leading-relaxed">
              فريق الدعم المتخصص جاهز لمساعدتك في اختيار المعدات المناسبة
              لمتطلبات عملك وتقديم استشارات مجانية
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/contact"
                className="inline-flex items-center gap-3 font-bold px-8 py-4 rounded-xl transition-all duration-300 group border"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  backdropFilter: "blur(10px)",
                  borderColor: "rgba(255,255,255,0.2)",
                }}
                variants={buttonHover}
                whileHover="hover"
                whileTap="tap"
              >
                <span>تواصل مع الخبير</span>
                <Users className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </motion.a>
              <motion.a
                href="/categories"
                className="inline-flex items-center gap-3 font-bold px-8 py-4 rounded-xl transition-all duration-300 group border"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  backdropFilter: "blur(10px)",
                  borderColor: "rgba(255,255,255,0.2)",
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>تصفح جميع الفئات</span>
                <TrendingUp className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mobile Filter Sidebar */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
              onClick={() => setIsFilterOpen(false)}
            />
            <FilterSidebar />
          </>
        )}
      </AnimatePresence>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewProduct && (
          <QuickViewModal
            product={quickViewProduct}
            onClose={() => setQuickViewProduct(null)}
            wishlist={wishlist}
            onWishlistToggle={(productId) => {
              const newWishlist = new Set(wishlist);
              if (newWishlist.has(productId)) {
                newWishlist.delete(productId);
              } else {
                newWishlist.add(productId);
              }
              setWishlist(newWishlist);
            }}
            cart={cart}
            onCartToggle={(productId) => {
              const newCart = new Set(cart);
              if (newCart.has(productId)) {
                newCart.delete(productId);
              } else {
                newCart.add(productId);
              }
              setCart(newCart);
            }}
          />
        )}
      </AnimatePresence>
    </PageAnimation>
  );
}

// Enhanced Product Card Component
const ProductCard = ({
  product,
  viewMode,
  onQuickView,
  wishlist,
  onWishlistToggle,
  cart,
  onCartToggle,
}) => {
  const isInWishlist = wishlist.has(product.id);
  const isInCart = cart.has(product.id);

  if (viewMode === "list") {
    return (
      <motion.div
        className="group rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer border"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border-primary)",
        }}
        variants={cardHover}
        whileHover="hover"
      >
        <div className="flex flex-col md:flex-row">
          {/* Product Image */}
          <div
            className="md:w-80 h-64 flex items-center justify-center relative transition-colors duration-300"
            style={{ background: "var(--bg-secondary)" }}
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center transition-colors duration-300"
              style={{ background: "var(--primary-100)" }}
            >
              <Shield
                className="w-8 h-8"
                style={{ color: "var(--primary-600)" }}
              />
            </div>

            {/* Quick Actions */}
            <div className="absolute top-4 left-4 flex gap-2">
              {product.isNew && (
                <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  جديد
                </span>
              )}
              {product.discount > 0 && (
                <span className="bg-amber-500 text-gray-900 text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  خصم {product.discount}%
                </span>
              )}
            </div>

            {/* Wishlist Button */}
            <motion.button
              onClick={(e) => {
                e.stopPropagation();
                onWishlistToggle();
              }}
              className="absolute top-4 right-4 p-2 rounded-full transition-colors duration-300"
              style={{
                background: "var(--bg-card)",
                color: isInWishlist ? "var(--red-500)" : "var(--text-tertiary)",
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Heart
                className={`w-4 h-4 ${isInWishlist ? "fill-current" : ""}`}
              />
            </motion.button>
          </div>

          {/* Product Info */}
          <div className="flex-1 p-6">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div className="flex-1">
                <h3
                  className="font-bold text-xl mb-3 transition-colors duration-300 group-hover:text-primary-600"
                  style={{ color: "var(--text-primary)" }}
                >
                  {product.name}
                </h3>
                <p
                  className="mb-4 transition-colors duration-300"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {product.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.features.slice(0, 3).map((feature, index) => (
                    <span
                      key={index}
                      className="bg-primary-500/10 text-primary-600 dark:text-primary-400 text-xs px-3 py-1 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Rating & Delivery */}
                <div className="flex items-center gap-6 mb-4">
                  <div className="flex items-center gap-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(product.rating) ? "text-yellow-500 fill-current" : "text-gray-300 dark:text-gray-600"}`}
                      />
                    ))}
                    <span
                      className="text-sm transition-colors duration-300"
                      style={{ color: "var(--text-tertiary)" }}
                    >
                      ({product.rating})
                    </span>
                  </div>
                  <div
                    className="flex items-center gap-1 text-sm transition-colors duration-300"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    <Truck className="w-4 h-4" />
                    {product.delivery}
                  </div>
                  <div
                    className="flex items-center gap-1 text-sm transition-colors duration-300"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    <Shield className="w-4 h-4" />
                    {product.warranty}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-4">
                <div className="text-right">
                  {product.discount > 0 ? (
                    <>
                      <span
                        className="text-3xl font-bold transition-colors duration-300"
                        style={{ color: "var(--primary-600)" }}
                      >
                        {Math.round(
                          product.price * (1 - product.discount / 100),
                        )}{" "}
                        ج.م
                      </span>
                      <span
                        className="text-lg block transition-colors duration-300 line-through"
                        style={{ color: "var(--text-tertiary)" }}
                      >
                        {product.price} ج.م
                      </span>
                    </>
                  ) : (
                    <span
                      className="text-3xl font-bold transition-colors duration-300"
                      style={{ color: "var(--primary-600)" }}
                    >
                      {product.price} ج.م
                    </span>
                  )}
                </div>

                <div className="flex gap-3">
                  <motion.button
                    onClick={onQuickView}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 border"
                    style={{
                      background: "var(--bg-card)",
                      borderColor: "var(--border-primary)",
                      color: "var(--text-primary)",
                    }}
                    whileHover={{
                      scale: 1.05,
                      borderColor: "var(--primary-500)",
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Eye className="w-4 h-4" />
                    معاينة سريعة
                  </motion.button>

                  <motion.button
                    onClick={(e) => {
                      e.stopPropagation();
                      onCartToggle();
                    }}
                    className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium transition-all border ${
                      product.inStock
                        ? "text-white shadow-lg hover:shadow-xl"
                        : "cursor-not-allowed"
                    }`}
                    style={{
                      background: product.inStock
                        ? "var(--gradient-primary)"
                        : "var(--bg-secondary)",
                      borderColor: product.inStock
                        ? "var(--primary-500)"
                        : "var(--border-primary)",
                      color: product.inStock
                        ? "var(--text-on-primary)"
                        : "var(--text-tertiary)",
                    }}
                    disabled={!product.inStock}
                    variants={buttonHover}
                    whileHover={product.inStock ? "hover" : {}}
                    whileTap={product.inStock ? "tap" : {}}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    {isInCart
                      ? "تم الإضافة"
                      : product.inStock
                        ? "أضف للسلة"
                        : "غير متوفر"}
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // Grid View
  return (
    <motion.div
      className="group rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer h-full flex flex-col border"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border-primary)",
      }}
      variants={cardHover}
      whileHover="hover"
    >
      {/* Product Image */}
      <div
        className="relative h-48 flex items-center justify-center transition-colors duration-300"
        style={{ background: "var(--bg-secondary)" }}
      >
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center transition-colors duration-300"
          style={{ background: "var(--primary-100)" }}
        >
          <Shield className="w-8 h-8" style={{ color: "var(--primary-600)" }} />
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              جديد
            </span>
          )}
          {product.discount > 0 && (
            <span className="bg-amber-500 text-gray-900 text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              خصم {product.discount}%
            </span>
          )}
          {!product.inStock && (
            <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              نفد المخزون
            </span>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-2">
          <motion.button
            onClick={onQuickView}
            className="p-2 rounded-full transition-colors duration-300 border"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border-primary)",
              color: "var(--text-primary)",
            }}
            whileHover={{ scale: 1.1, borderColor: "var(--primary-500)" }}
            whileTap={{ scale: 0.9 }}
          >
            <Eye className="w-4 h-4" />
          </motion.button>
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              onWishlistToggle();
            }}
            className="p-2 rounded-full transition-colors duration-300 border"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border-primary)",
              color: isInWishlist ? "var(--red-500)" : "var(--text-primary)",
            }}
            whileHover={{ scale: 1.1, borderColor: "var(--primary-500)" }}
            whileTap={{ scale: 0.9 }}
          >
            <Heart
              className={`w-4 h-4 ${isInWishlist ? "fill-current" : ""}`}
            />
          </motion.button>
        </div>

        {/* Delivery Badge */}
        <div
          className="absolute bottom-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium text-white transition-colors duration-300"
          style={{ background: "var(--gradient-primary)" }}
        >
          <Truck className="w-3 h-3" />
          {product.delivery}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex-1">
          <h3
            className="font-bold text-lg mb-2 transition-colors duration-300 group-hover:text-primary-600 line-clamp-2"
            style={{ color: "var(--text-primary)" }}
          >
            {product.name}
          </h3>

          <p
            className="text-sm mb-3 transition-colors duration-300 line-clamp-2"
            style={{ color: "var(--text-secondary)" }}
          >
            {product.description}
          </p>

          {/* Features */}
          <div className="flex flex-wrap gap-1 mb-3">
            {product.features.slice(0, 2).map((feature, index) => (
              <span
                key={index}
                className="bg-primary-500/10 text-primary-600 dark:text-primary-400 text-xs px-2 py-1 rounded-full"
              >
                {feature}
              </span>
            ))}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${i < Math.floor(product.rating) ? "text-yellow-500 fill-current" : "text-gray-300 dark:text-gray-600"}`}
                />
              ))}
            </div>
            <span
              className="text-xs transition-colors duration-300"
              style={{ color: "var(--text-tertiary)" }}
            >
              ({product.rating})
            </span>
          </div>
        </div>

        {/* Price & CTA */}
        <div
          className="flex items-center justify-between pt-4 border-t"
          style={{ borderColor: "var(--border-primary)" }}
        >
          <div className="flex items-center gap-2">
            {product.discount > 0 ? (
              <>
                <span
                  className="text-xl font-bold transition-colors duration-300"
                  style={{ color: "var(--primary-600)" }}
                >
                  {Math.round(product.price * (1 - product.discount / 100))} ج.م
                </span>
                <span
                  className="text-sm transition-colors duration-300 line-through"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  {product.price} ج.م
                </span>
              </>
            ) : (
              <span
                className="text-xl font-bold transition-colors duration-300"
                style={{ color: "var(--primary-600)" }}
              >
                {product.price} ج.م
              </span>
            )}
          </div>
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              onCartToggle();
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all border ${
              product.inStock
                ? "text-white shadow-md hover:shadow-lg"
                : "cursor-not-allowed"
            }`}
            style={{
              background: product.inStock
                ? "var(--gradient-primary)"
                : "var(--bg-secondary)",
              borderColor: product.inStock
                ? "var(--primary-500)"
                : "var(--border-primary)",
              color: product.inStock
                ? "var(--text-on-primary)"
                : "var(--text-tertiary)",
            }}
            disabled={!product.inStock}
            variants={buttonHover}
            whileHover={product.inStock ? "hover" : {}}
            whileTap={product.inStock ? "tap" : {}}
          >
            <ShoppingCart className="w-4 h-4" />
            {isInCart ? "مضاف" : product.inStock ? "أضف" : "غير متوفر"}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

// Quick View Modal Component
const QuickViewModal = ({
  product,
  onClose,
  wishlist,
  onWishlistToggle,
  cart,
  onCartToggle,
}) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const isInWishlist = wishlist.has(product.id);
  const isInCart = cart.has(product.id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col md:flex-row"
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border-primary)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 z-10 p-2 rounded-full transition-colors duration-300"
          style={{
            background: "var(--bg-card)",
            color: "var(--text-primary)",
          }}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Images */}
        <div className="md:w-1/2 p-8 flex flex-col">
          <div
            className="flex-1 flex items-center justify-center rounded-2xl mb-4"
            style={{ background: "var(--bg-secondary)" }}
          >
            <div
              className="w-32 h-32 rounded-full flex items-center justify-center"
              style={{ background: "var(--primary-100)" }}
            >
              <Shield
                className="w-16 h-16"
                style={{ color: "var(--primary-600)" }}
              />
            </div>
          </div>
          <div className="flex gap-2">
            {product.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`flex-1 h-20 rounded-lg transition-all duration-300 border ${
                  selectedImage === index
                    ? "border-primary-500"
                    : "border-border-primary"
                }`}
                style={{
                  background: "var(--bg-secondary)",
                }}
              >
                <div className="w-full h-full flex items-center justify-center">
                  <Shield
                    className="w-6 h-6"
                    style={{ color: "var(--text-tertiary)" }}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="md:w-1/2 p-8 overflow-y-auto">
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                {product.isNew && (
                  <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    جديد
                  </span>
                )}
                {product.discount > 0 && (
                  <span className="bg-amber-500 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                    خصم {product.discount}%
                  </span>
                )}
              </div>
              <h2
                className="text-2xl font-bold mb-2"
                style={{ color: "var(--text-primary)" }}
              >
                {product.name}
              </h2>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(product.rating) ? "text-yellow-500 fill-current" : "text-gray-300 dark:text-gray-600"}`}
                    />
                  ))}
                  <span
                    className="text-sm"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    ({product.rating})
                  </span>
                </div>
                <span
                  className="text-sm"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  {product.reviewCount} تقييم
                </span>
              </div>
            </div>

            {/* Price */}
            <div>
              {product.discount > 0 ? (
                <div className="flex items-center gap-3">
                  <span
                    className="text-3xl font-bold"
                    style={{ color: "var(--primary-600)" }}
                  >
                    {Math.round(product.price * (1 - product.discount / 100))}{" "}
                    ج.م
                  </span>
                  <span
                    className="text-xl line-through"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    {product.price} ج.م
                  </span>
                </div>
              ) : (
                <span
                  className="text-3xl font-bold"
                  style={{ color: "var(--primary-600)" }}
                >
                  {product.price} ج.م
                </span>
              )}
            </div>

            {/* Description */}
            <div>
              <h3
                className="font-semibold mb-2"
                style={{ color: "var(--text-primary)" }}
              >
                الوصف
              </h3>
              <p style={{ color: "var(--text-secondary)" }}>
                {product.description}
              </p>
            </div>

            {/* Features */}
            <div>
              <h3
                className="font-semibold mb-3"
                style={{ color: "var(--text-primary)" }}
              >
                المميزات
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {product.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span
                      className="text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Specifications */}
            <div>
              <h3
                className="font-semibold mb-3"
                style={{ color: "var(--text-primary)" }}
              >
                المواصفات
              </h3>
              <div className="space-y-2">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between text-sm">
                    <span style={{ color: "var(--text-secondary)" }}>
                      {key}:
                    </span>
                    <span style={{ color: "var(--text-primary)" }}>
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span
                  className="font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  الكمية:
                </span>
                <div
                  className="flex items-center gap-2 border rounded-lg"
                  style={{ borderColor: "var(--border-primary)" }}
                >
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 transition-colors duration-300 hover:bg-bg-secondary"
                    style={{ color: "var(--text-primary)" }}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span
                    className="px-4 py-2 font-medium"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 transition-colors duration-300 hover:bg-bg-secondary"
                    style={{ color: "var(--text-primary)" }}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex gap-3">
                <motion.button
                  onClick={() => onWishlistToggle(product.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 border ${
                    isInWishlist
                      ? "border-red-500 text-red-500"
                      : "border-border-primary text-text-primary"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Heart
                    className={`w-5 h-5 ${isInWishlist ? "fill-current" : ""}`}
                  />
                  {isInWishlist ? "في المفضلة" : "إضافة للمفضلة"}
                </motion.button>

                <motion.button
                  onClick={() => onCartToggle(product.id)}
                  className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    product.inStock
                      ? "text-white shadow-lg"
                      : "cursor-not-allowed"
                  }`}
                  style={{
                    background: product.inStock
                      ? "var(--gradient-primary)"
                      : "var(--bg-secondary)",
                    color: product.inStock
                      ? "var(--text-on-primary)"
                      : "var(--text-tertiary)",
                  }}
                  disabled={!product.inStock}
                  whileHover={product.inStock ? { scale: 1.02 } : {}}
                  whileTap={product.inStock ? { scale: 0.98 } : {}}
                >
                  <ShoppingCart className="w-5 h-5" />
                  {isInCart
                    ? "تمت الإضافة للسلة"
                    : product.inStock
                      ? "أضف للسلة"
                      : "غير متوفر"}
                </motion.button>
              </div>
            </div>

            {/* Additional Info */}
            <div
              className="flex items-center justify-between pt-4 border-t"
              style={{ borderColor: "var(--border-primary)" }}
            >
              <div
                className="flex items-center gap-2 text-sm"
                style={{ color: "var(--text-tertiary)" }}
              >
                <Truck className="w-4 h-4" />
                {product.delivery}
              </div>
              <div
                className="flex items-center gap-2 text-sm"
                style={{ color: "var(--text-tertiary)" }}
              >
                <Shield className="w-4 h-4" />
                {product.warranty}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

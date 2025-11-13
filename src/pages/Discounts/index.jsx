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
  Filter,
  Search,
  Star,
  ShoppingCart,
  Truck,
  Shield,
  CheckCircle,
  ChevronLeft,
  Grid,
  List,
  Tag,
  Percent,
  Zap,
  Calendar,
  Clock,
  Users,
  Award,
  Sparkles,
  ArrowRight,
  Crown,
  TrendingUp,
  BadgePercent,
  Timer,
} from "lucide-react";

export default function DiscountsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [discountRange, setDiscountRange] = useState([20, 70]);
  const [inStockOnly, setInStockOnly] = useState(true);
  const [expandedFilters, setExpandedFilters] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("discount-high");
  const [viewMode, setViewMode] = useState("grid");
  const [activeTab, setActiveTab] = useState("all");

  // Discount Categories
  const categories = [
    {
      id: "all",
      name: "جميع التخفيضات",
      count: 156,
      icon: BadgePercent,
      color: "from-red-500 to-pink-500",
      discount: "20-70%",
    },
    {
      id: "super",
      name: "تخفيضات سوبر",
      count: 42,
      icon: Crown,
      color: "from-purple-500 to-pink-500",
      discount: "50%+",
    },
    {
      id: "flash",
      name: "عروض فلاش",
      count: 28,
      icon: Zap,
      color: "from-orange-500 to-red-500",
      discount: "محدودة",
    },
    {
      id: "clearance",
      name: "تصفية المخزون",
      count: 67,
      icon: TrendingUp,
      color: "from-blue-500 to-cyan-500",
      discount: "30-60%",
    },
    {
      id: "bundles",
      name: "عروض المجموعات",
      count: 35,
      icon: Users,
      color: "from-green-500 to-emerald-500",
      discount: "حزم توفير",
    },
  ];

  // Discount Tabs
  const discountTabs = [
    { id: "all", name: "الكل", count: 156 },
    { id: "ending", name: "تنتهي قريباً", count: 23 },
    { id: "new", name: "تخفيضات جديدة", count: 45 },
    { id: "popular", name: "الأكثر مبيعاً", count: 89 },
  ];

  // Sample Discount Products
  const allProducts = [
    {
      id: 1,
      name: "خوذة السلامة الذكية - عرض خاص",
      price: 749,
      originalPrice: 1499,
      discount: 50,
      category: "super",
      rating: 4.9,
      inStock: true,
      features: ["حماية متطورة", "شاشة رقمية", "اتصال بلوتوث"],
      image: "/products/smart-helmet.jpg",
      delivery: "شحن سريع",
      timeLeft: "04:22:15",
      isFlash: true,
      isNew: true,
      soldCount: 342,
      tag: "الأكثر طلباً",
    },
    {
      id: 2,
      name: "نظارات الواقع الافتراضي للتدريب",
      price: 1299,
      originalPrice: 2599,
      discount: 50,
      category: "super",
      rating: 4.8,
      inStock: true,
      features: ["دقة 4K", "محاكاة واقعية", "شاشة مزدوجة"],
      image: "/products/vr-glasses.jpg",
      delivery: "شحن مجاني",
      timeLeft: "12:45:30",
      isFlash: false,
      isNew: true,
      soldCount: 198,
      tag: "تكنولوجيا متطورة",
    },
    {
      id: 3,
      name: "قفازات ذكية للتحكم عن بعد",
      price: 399,
      originalPrice: 799,
      discount: 50,
      category: "flash",
      rating: 4.7,
      inStock: true,
      features: ["تحكم لاسلكي", "شحن سريع", "متوافقة مع جميع الأجهزة"],
      image: "/products/smart-gloves.jpg",
      delivery: "شحن سريع",
      timeLeft: "01:15:45",
      isFlash: true,
      isNew: false,
      soldCount: 156,
      tag: "عرض فلاش",
    },
    {
      id: 4,
      name: "حذاء ذكي للتحليل الحركي",
      price: 899,
      originalPrice: 1799,
      discount: 50,
      category: "clearance",
      rating: 4.6,
      inStock: true,
      features: ["تحليل في الوقت الحقيقي", "بطارية طويلة الأمد", "تطبيق مرافق"],
      image: "/products/smart-shoes.jpg",
      delivery: "شحن مجاني",
      timeLeft: null,
      isFlash: false,
      isNew: false,
      soldCount: 89,
      tag: "تصفية مخزون",
    },
    {
      id: 5,
      name: "ساعة ذكية لمراقبة الصحة",
      price: 599,
      originalPrice: 1199,
      discount: 50,
      category: "bundles",
      rating: 4.9,
      inStock: true,
      features: ["مراقبة معدل ضربات القلب", "تتبع النوم", "مقاومة للماء"],
      image: "/products/smart-watch.jpg",
      delivery: "شحن سريع",
      timeLeft: null,
      isFlash: false,
      isNew: true,
      soldCount: 267,
      tag: "مجموعة صحية",
    },
    {
      id: 6,
      name: "نظارات شمسية ذكية",
      price: 299,
      originalPrice: 599,
      discount: 50,
      category: "flash",
      rating: 4.5,
      inStock: true,
      features: [
        "حماية من الأشعة فوق البنفسجية",
        "مكبر صوت مدمج",
        "شحن لاسلكي",
      ],
      image: "/products/smart-sunglasses.jpg",
      delivery: "شحن مجاني",
      timeLeft: "06:30:00",
      isFlash: true,
      isNew: false,
      soldCount: 178,
      tag: "عرض محدود",
    },
    {
      id: 7,
      name: "سماعات رأس واقع افتراضي",
      price: 799,
      originalPrice: 1599,
      discount: 50,
      category: "super",
      rating: 4.8,
      inStock: true,
      features: ["صوت محيطي", "راحة طويلة الأمد", "تحكم سهل"],
      image: "/products/vr-headset.jpg",
      delivery: "شحن سريع",
      timeLeft: null,
      isFlash: false,
      isNew: true,
      soldCount: 312,
      tag: "الأفضل مبيعاً",
    },
    {
      id: 8,
      name: "جهاز تتبع اللياقة البدنية",
      price: 199,
      originalPrice: 399,
      discount: 50,
      category: "clearance",
      rating: 4.4,
      inStock: true,
      features: ["تتبع النشاط", "مراقبة السعرات الحرارية", "مقاومة للماء"],
      image: "/products/fitness-tracker.jpg",
      delivery: "شحن مجاني",
      timeLeft: null,
      isFlash: false,
      isNew: false,
      soldCount: 423,
      tag: "تصفية",
    },
  ];

  // Sort Dropdown Component
  const SortDropdown = ({ value, onChange, options }) => {
    const [isOpen, setIsOpen] = useState(false);

    const selectedOption =
      options.find((opt) => opt.value === value) || options[0];

    return (
      <div className="relative">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 min-w-[200px] justify-between"
          style={{
            background: "var(--bg-glass)",
            border: "var(--glass-border)",
            color: "var(--text-primary)",
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>{selectedOption.label}</span>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronLeft className="w-4 h-4" />
          </motion.div>
        </motion.button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 mt-2 z-50 rounded-xl shadow-lg overflow-hidden"
              style={{
                background: "var(--bg-card)",
                border: "var(--glass-border)",
                backdropFilter: "var(--backdrop-blur)",
              }}
            >
              {options.map((option) => (
                <motion.button
                  key={option.value}
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`w-full text-right px-4 py-3 transition-all duration-200 flex items-center justify-between ${
                    value === option.value
                      ? "text-primary-600"
                      : "hover:bg-bg-secondary"
                  }`}
                  style={{
                    color:
                      value === option.value
                        ? "var(--primary-600)"
                        : "var(--text-primary)",
                    background:
                      value === option.value
                        ? "var(--primary-50)"
                        : "transparent",
                  }}
                  whileHover={{ x: 4 }}
                >
                  <span>{option.label}</span>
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

        {isOpen && (
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
        )}
      </div>
    );
  };

  // Sort Options for Discounts
  const sortOptions = [
    { value: "discount-high", label: "الأعلى خصماً" },
    { value: "price-low", label: "السعر: من الأقل للأعلى" },
    { value: "price-high", label: "السعر: من الأعلى للأقل" },
    { value: "rating", label: "الأعلى تقييماً" },
    { value: "ending", label: "تنتهي قريباً" },
    { value: "popular", label: "الأكثر شعبية" },
  ];

  // Filter Logic
  const filteredProducts = useMemo(() => {
    let filtered = allProducts;

    if (selectedCategory !== "all") {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    filtered = filtered.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1],
    );

    filtered = filtered.filter(
      (p) => p.discount >= discountRange[0] && p.discount <= discountRange[1],
    );

    if (inStockOnly) filtered = filtered.filter((p) => p.inStock);

    // Apply tab filters
    switch (activeTab) {
      case "ending":
        filtered = filtered.filter((p) => p.isFlash);
        break;
      case "new":
        filtered = filtered.filter((p) => p.isNew);
        break;
      case "popular":
        filtered = filtered.filter((p) => p.soldCount > 200);
        break;
    }

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "ending":
          return a.isFlash && !b.isFlash ? -1 : b.isFlash && !a.isFlash ? 1 : 0;
        case "popular":
          return b.soldCount - a.soldCount;
        case "discount-high":
        default:
          return b.discount - a.discount;
      }
    });

    return filtered;
  }, [
    selectedCategory,
    priceRange,
    discountRange,
    inStockOnly,
    searchQuery,
    sortBy,
    activeTab,
  ]);

  const selectedCatName =
    categories.find((c) => c.id === selectedCategory)?.name || "التخفيضات";

  return (
    <PageAnimation
      className="min-h-screen transition-colors duration-300"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Hero Section */}
      <section
        className="relative py-20 md:py-28 overflow-hidden transition-colors duration-300"
        style={{
          background:
            "linear-gradient(135deg, var(--primary-500) 0%, var(--primary-600) 50%, var(--primary-700) 100%)",
        }}
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
          <div
            className="absolute inset-0 transition-colors duration-300"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
              opacity: 0.1,
            }}
          />
        </div>
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl transition-all duration-700 ease-in-out"
            style={{
              background: "var(--hero-glow-1)",
            }}
          ></div>
          <div
            className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full blur-3xl transition-all duration-700 ease-in-out"
            style={{
              background: "var(--hero-glow-2)",
            }}
          ></div>

          <div
            className="absolute inset-0 transition-all duration-500 ease-in-out"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, var(--hero-pattern) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
              opacity: 0.1,
            }}
          />
        </div>

        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <motion.div
            className="text-center"
            variants={fadeInUp}
            initial="initial"
            animate="animate"
          >
            <motion.div
              className="inline-flex text-white items-center gap-2 px-6 py-3 rounded-full mb-8 backdrop-blur-sm"
              style={{
                background: "var(--primary-700)",
                border: "1px solid var(--primary-700)",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Crown className="w-5 h-5" />
              <span className="font-semibold text-sm">تخفيضات حصرية</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 transition-colors duration-500 ease-in-out">
              <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                تخفيضات
              </span>
              <br />
              <span className="text-white">لا تُعوض</span>
            </h1>

            <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed mb-8 transition-colors duration-500 ease-in-out text-white">
              وفر حتى 70% على أحدث منتجات السلامة والتكنولوجيا المتطورة
            </p>

            {/* Stats */}
            <motion.div
              className="flex flex-wrap justify-center gap-6 mt-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {[
                { icon: BadgePercent, label: "متوسط التوفير", value: "50%" },
                { icon: Users, label: "عميل استفادوا", value: "500+" },
                { icon: Award, label: "منتج مخفض", value: "100+" },
                { icon: Timer, label: "عرض ينتهي خلال", value: "24h" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center text-white backdrop-blur-sm rounded-2xl p-6 w-56 h-56"
                  style={{
                    alignContent: "center",
                    background: "var(--primary-700)",
                    border: "1px solid var(--primary-700)",
                  }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  <stat.icon
                    className="w-8 h-8 mx-auto mb-3"
                    style={{ color: "var(--primary-300)" }}
                  />
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm opacity-80">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Discount Tabs */}
      <section
        className="py-8 transition-colors duration-300"
        style={{ background: "var(--bg-primary)" }}
      >
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-wrap gap-2 justify-center">
            {discountTabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? "text-white shadow-lg"
                    : "hover:bg-bg-secondary"
                }`}
                style={{
                  background:
                    activeTab === tab.id
                      ? "var(--gradient-primary)"
                      : "var(--bg-card)",
                  borderColor:
                    activeTab === tab.id
                      ? "var(--primary-500)"
                      : "var(--border-primary)",
                  color:
                    activeTab === tab.id
                      ? "var(--text-on-primary)"
                      : "var(--text-primary)",
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>{tab.name}</span>
                <span className="text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded-full">
                  {tab.count}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section
        className="py-12 transition-colors duration-300"
        style={{ background: "var(--bg-primary)" }}
      >
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <aside
              className={`lg:col-span-1 ${expandedFilters ? "block" : "hidden lg:block"}`}
            >
              <motion.div
                className="rounded-2xl p-6 sticky top-24 transition-colors duration-300"
                style={{
                  background: "var(--bg-card)",
                  border: "var(--glass-border)",
                  backdropFilter: "var(--backdrop-blur)",
                }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                {/* Mobile Toggle */}
                <button
                  onClick={() => setExpandedFilters(!expandedFilters)}
                  className="lg:hidden w-full flex items-center justify-between font-bold mb-4 pb-3 transition-colors duration-300"
                  style={{
                    color: "var(--text-primary)",
                    borderBottom: "1px solid var(--border-primary)",
                  }}
                >
                  <span>فلاتر التخفيضات</span>
                  <motion.div
                    animate={{ rotate: expandedFilters ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </motion.div>
                </button>

                <div className={expandedFilters ? "block" : "hidden lg:block"}>
                  {/* Search */}
                  <div className="mb-6">
                    <div className="relative">
                      <Search
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 transition-colors duration-300"
                        style={{ color: "var(--text-tertiary)" }}
                      />
                      <input
                        type="text"
                        placeholder="ابحث في التخفيضات..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-4 pr-10 py-3 rounded-xl transition-all duration-300"
                        style={{
                          background: "var(--bg-glass)",
                          border: "var(--glass-border)",
                          color: "var(--text-primary)",
                        }}
                      />
                    </div>
                  </div>

                  {/* Category List */}
                  <div className="mb-8">
                    <h3
                      className="font-bold mb-4 transition-colors duration-300"
                      style={{ color: "var(--text-primary)" }}
                    >
                      فئات التخفيضات
                    </h3>
                    <ul className="space-y-2">
                      {categories.map((cat) => (
                        <li key={cat.id}>
                          <motion.label
                            className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-300 group"
                            whileHover={{ scale: 1.02 }}
                            style={{
                              background:
                                selectedCategory === cat.id
                                  ? "var(--primary-50)"
                                  : "transparent",
                            }}
                          >
                            <input
                              type="radio"
                              name="category"
                              value={cat.id}
                              checked={selectedCategory === cat.id}
                              onChange={(e) =>
                                setSelectedCategory(e.target.value)
                              }
                              className="w-4 h-4 transition-colors duration-300"
                              style={{
                                color: "var(--primary-600)",
                              }}
                            />
                            <div className="flex-1 flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div
                                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center`}
                                >
                                  <cat.icon className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                  <span
                                    className="font-medium transition-colors duration-300 group-hover:text-primary-600 block"
                                    style={{
                                      color:
                                        selectedCategory === cat.id
                                          ? "var(--primary-700)"
                                          : "var(--text-primary)",
                                    }}
                                  >
                                    {cat.name}
                                  </span>
                                  <span
                                    className="text-xs transition-colors duration-300"
                                    style={{ color: "var(--text-tertiary)" }}
                                  >
                                    {cat.discount}
                                  </span>
                                </div>
                              </div>
                              <span
                                className="text-sm transition-colors duration-300"
                                style={{ color: "var(--text-tertiary)" }}
                              >
                                ({cat.count})
                              </span>
                            </div>
                          </motion.label>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price Range */}
                  <div className="mb-8">
                    <h3
                      className="font-bold mb-4 transition-colors duration-300"
                      style={{ color: "var(--text-primary)" }}
                    >
                      نطاق السعر
                    </h3>
                    <div className="space-y-4">
                      <input
                        type="range"
                        min="0"
                        max="5000"
                        value={priceRange[1]}
                        onChange={(e) =>
                          setPriceRange([priceRange[0], +e.target.value])
                        }
                        className="w-full h-2 rounded-lg appearance-none cursor-pointer transition-colors duration-300"
                        style={{
                          background: `linear-gradient(to right, var(--primary-500) 0%, var(--primary-500) ${(priceRange[1] / 5000) * 100}%, var(--border-primary) ${(priceRange[1] / 5000) * 100}%, var(--border-primary) 100%)`,
                        }}
                      />
                      <div
                        className="flex justify-between text-sm transition-colors duration-300"
                        style={{ color: "var(--text-tertiary)" }}
                      >
                        <span>ج.م {priceRange[0]}</span>
                        <span>ج.م {priceRange[1]}</span>
                      </div>
                    </div>
                  </div>

                  {/* Discount Range */}
                  <div className="mb-8">
                    <h3
                      className="font-bold mb-4 transition-colors duration-300"
                      style={{ color: "var(--text-primary)" }}
                    >
                      نسبة الخصم
                    </h3>
                    <div className="space-y-4">
                      <input
                        type="range"
                        min="20"
                        max="70"
                        value={discountRange[1]}
                        onChange={(e) =>
                          setDiscountRange([discountRange[0], +e.target.value])
                        }
                        className="w-full h-2 rounded-lg appearance-none cursor-pointer transition-colors duration-300"
                        style={{
                          background: `linear-gradient(to right, var(--primary-500) 0%, var(--primary-500) ${((discountRange[1] - 20) / 50) * 100}%, var(--border-primary) ${((discountRange[1] - 20) / 50) * 100}%, var(--border-primary) 100%)`,
                        }}
                      />
                      <div
                        className="flex justify-between text-sm transition-colors duration-300"
                        style={{ color: "var(--text-tertiary)" }}
                      >
                        <span>{discountRange[0]}%</span>
                        <span>{discountRange[1]}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Stock & Reset */}
                  <div className="space-y-4">
                    <motion.label
                      className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-300 hover:bg-bg-secondary"
                      whileHover={{ scale: 1.02 }}
                    >
                      <input
                        type="checkbox"
                        checked={inStockOnly}
                        onChange={(e) => setInStockOnly(e.target.checked)}
                        className="w-4 h-4 rounded transition-colors duration-300"
                        style={{
                          color: "var(--primary-600)",
                        }}
                      />
                      <span
                        className="font-medium transition-colors duration-300"
                        style={{ color: "var(--text-primary)" }}
                      >
                        متوفر في المخزون فقط
                      </span>
                    </motion.label>

                    <motion.button
                      className="w-full py-3 rounded-xl font-medium transition-all duration-300"
                      style={{
                        background: "var(--bg-secondary)",
                        color: "var(--text-primary)",
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setSelectedCategory("all");
                        setPriceRange([0, 5000]);
                        setDiscountRange([20, 70]);
                        setInStockOnly(true);
                        setSearchQuery("");
                        setActiveTab("all");
                      }}
                    >
                      إعادة تعيين الفلاتر
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </aside>

            {/* Products Grid */}
            <div className="lg:col-span-3">
              {/* Header Controls */}
              <div
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 p-6 rounded-2xl transition-colors duration-300"
                style={{
                  background: "var(--bg-card)",
                  border: "var(--glass-border)",
                }}
              >
                <div className="flex items-center gap-4">
                  <p
                    className="transition-colors duration-300"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    عرض{" "}
                    <strong style={{ color: "var(--text-primary)" }}>
                      {filteredProducts.length}
                    </strong>{" "}
                    منتج مخفض
                  </p>

                  {/* View Mode Toggle */}
                  <div
                    className="flex items-center gap-1 p-1 rounded-xl transition-colors duration-300"
                    style={{ background: "var(--bg-secondary)" }}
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
                </div>

                <div className="flex items-center gap-4">
                  <SortDropdown
                    value={sortBy}
                    onChange={setSortBy}
                    options={sortOptions}
                  />

                  {/* Mobile Filter Toggle */}
                  <button
                    onClick={() => setExpandedFilters(!expandedFilters)}
                    className="lg:hidden flex items-center gap-2 font-medium transition-colors duration-300"
                    style={{ color: "var(--primary-600)" }}
                  >
                    <Filter className="w-4 h-4" />
                    الفلاتر
                  </button>
                </div>
              </div>

              {/* Flash Sales Banner */}
              {filteredProducts.some((p) => p.isFlash) && (
                <motion.div
                  className="mb-8 p-6 rounded-2xl relative overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--primary-500) 0%, var(--primary-600) 100%)",
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-4">
                      <Zap className="w-8 h-8 text-yellow-300" />
                      <div>
                        <h3 className="text-xl font-bold">عروض فلاش سريعة!</h3>
                        <p className="opacity-90">
                          تنتهي هذه العروض قريباً، اسرع قبل نفاد الكمية
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                      <Clock className="w-4 h-4" />
                      <span className="font-mono font-bold">02:15:33</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Products Grid/List */}
              {filteredProducts.length === 0 ? (
                <motion.div
                  className="text-center py-20 rounded-2xl transition-colors duration-300"
                  style={{
                    background: "var(--bg-card)",
                    border: "var(--glass-border)",
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div
                    className="w-24 h-24 mx-auto mb-4 rounded-full flex items-center justify-center transition-colors duration-300"
                    style={{ background: "var(--primary-50)" }}
                  >
                    <Search
                      className="w-10 h-10"
                      style={{ color: "var(--primary-500)" }}
                    />
                  </div>
                  <h3
                    className="text-xl font-bold mb-2 transition-colors duration-300"
                    style={{ color: "var(--text-primary)" }}
                  >
                    لا توجد تخفيضات
                  </h3>
                  <p
                    className="transition-colors duration-300"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    جرب تعديل الفلاتر أو البحث عن تخفيضات أخرى
                  </p>
                </motion.div>
              ) : viewMode === "grid" ? (
                <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <StaggerItem key={product.id}>
                      <ProductCard product={product} viewMode={viewMode} />
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              ) : (
                <StaggerContainer className="space-y-4">
                  {filteredProducts.map((product) => (
                    <StaggerItem key={product.id}>
                      <ProductCard product={product} viewMode={viewMode} />
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              )}
            </div>
          </div>
        </div>
      </section>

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
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              لا تفوت فرصة التوفير!
            </h2>
            <p className="opacity-90 mb-8 text-lg">
              اشترك لتصلك تنبيهات بالتخفيضات الجديدة والعروض الحصرية قبل الجميع
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="بريدك الإلكتروني"
                className="flex-1 px-4 py-3 border border-primary-700 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-700"
              />
              <motion.button
                className="flex items-center gap-3 font-bold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                style={{
                  background: "var(--bg-glass)",
                  backdropFilter: "var(--backdrop-blur)",
                  border: "var(--glass-border)",
                }}
                variants={buttonHover}
                whileHover="hover"
                whileTap="tap"
              >
                <span>اشترك الآن</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </PageAnimation>
  );
}

// Product Card Component
const ProductCard = ({ product, viewMode }) => {
  const savings = product.originalPrice - product.price;
  const savingsPercentage = product.discount;

  if (viewMode === "list") {
    return (
      <motion.div
        className="group rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer"
        style={{
          background: "var(--bg-card)",
          border: "var(--glass-border)",
        }}
        variants={cardHover}
        whileHover="hover"
      >
        <div className="flex flex-col md:flex-row">
          {/* Product Image */}
          <div
            className="md:w-64 h-48 flex items-center justify-center transition-colors duration-300 relative"
            style={{ background: "var(--bg-secondary)" }}
          >
            {/* Discount Badge */}
            <div className="absolute top-3 left-3">
              <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                <Percent className="w-3 h-3" />
                {savingsPercentage}%
              </div>
            </div>

            {/* Product Tag */}
            {product.tag && (
              <div className="absolute top-3 right-3 bg-primary-500 text-white px-2 py-1 rounded text-xs font-medium">
                {product.tag}
              </div>
            )}

            {/* Flash Sale Timer */}
            {product.isFlash && (
              <div className="absolute bottom-3 left-3 bg-yellow-500 text-gray-900 px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
                <Zap className="w-3 h-3" />
                {product.timeLeft}
              </div>
            )}

            <div
              className="w-16 h-16 rounded-full flex items-center justify-center transition-colors duration-300"
              style={{ background: "var(--primary-100)" }}
            >
              <Shield
                className="w-8 h-8"
                style={{ color: "var(--primary-600)" }}
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="flex-1 p-6">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3
                    className="font-bold text-lg transition-colors duration-300 group-hover:text-primary-600"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {product.name}
                  </h3>
                  {product.isNew && (
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">
                      جديد
                    </span>
                  )}
                </div>

                <p
                  className="text-sm mb-3 transition-colors duration-300"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {product.features.slice(0, 2).join(" • ")}
                </p>

                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(product.rating) ? "text-yellow-500 fill-current" : "text-gray-300"}`}
                      />
                    ))}
                    <span
                      className="text-xs transition-colors duration-300"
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
                    <Users className="w-4 h-4" />
                    {product.soldCount} مشتري
                  </div>
                </div>

                {/* Price Section */}
                <div className="flex items-center gap-3">
                  <span
                    className="text-2xl font-bold transition-colors duration-300"
                    style={{ color: "var(--primary-600)" }}
                  >
                    ج.م {product.price}
                  </span>
                  <span
                    className="text-lg line-through transition-colors duration-300"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    ج.م {product.originalPrice}
                  </span>
                  <span className="text-green-600 text-sm font-medium bg-green-50 px-2 py-1 rounded">
                    وفرت ج.م {savings}
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-end gap-3">
                <motion.button
                  className="flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all text-white shadow-md hover:shadow-lg"
                  style={{
                    background: "var(--gradient-primary)",
                  }}
                  variants={buttonHover}
                  whileHover="hover"
                  whileTap="tap"
                >
                  <ShoppingCart className="w-4 h-4" />
                  أضف للسلة
                </motion.button>

                {product.isFlash && (
                  <div className="text-center">
                    <div className="text-xs text-orange-600 font-medium">
                      ينتهي خلال
                    </div>
                    <div className="font-mono font-bold text-orange-600">
                      {product.timeLeft}
                    </div>
                  </div>
                )}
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
      className="group rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer h-full"
      style={{
        background: "var(--bg-card)",
        border: "var(--glass-border)",
      }}
      variants={cardHover}
      whileHover="hover"
    >
      {/* Product Image */}
      <div
        className="relative h-48 flex items-center justify-center transition-colors duration-300"
        style={{ background: "var(--bg-secondary)" }}
      >
        {/* Discount Badge */}
        <div className="absolute top-3 left-3">
          <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
            <Percent className="w-3 h-3" />
            {savingsPercentage}%
          </div>
        </div>

        {/* Product Tag */}
        {product.tag && (
          <div className="absolute top-3 right-3 bg-primary-500 text-white px-2 py-1 rounded text-xs font-medium">
            {product.tag}
          </div>
        )}

        {/* New Badge */}
        {product.isNew && (
          <div className="absolute top-12 left-3 bg-green-500 text-white px-2 py-1 rounded text-xs font-medium">
            جديد
          </div>
        )}

        {/* Flash Sale Timer */}
        {product.isFlash && (
          <div className="absolute top-12 right-3 bg-yellow-500 text-gray-900 px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
            <Zap className="w-3 h-3" />
            {product.timeLeft}
          </div>
        )}

        <div
          className="w-16 h-16 rounded-full flex items-center justify-center transition-colors duration-300"
          style={{ background: "var(--primary-100)" }}
        >
          <Shield className="w-8 h-8" style={{ color: "var(--primary-600)" }} />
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
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <h3
            className="font-bold text-lg flex-1 transition-colors duration-300 group-hover:text-primary-600"
            style={{ color: "var(--text-primary)" }}
          >
            {product.name}
          </h3>
        </div>

        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${i < Math.floor(product.rating) ? "text-yellow-500 fill-current" : "text-gray-300"}`}
            />
          ))}
          <span
            className="text-xs transition-colors duration-300"
            style={{ color: "var(--text-tertiary)" }}
          >
            ({product.rating})
          </span>
        </div>

        {/* Sold Count */}
        <div
          className="flex items-center gap-1 mb-3 text-xs"
          style={{ color: "var(--text-tertiary)" }}
        >
          <Users className="w-3 h-3" />
          <span>{product.soldCount} مشتري</span>
        </div>

        {/* Price Section */}
        <div className="flex items-center gap-2 mb-4">
          <span
            className="text-2xl font-bold transition-colors duration-300"
            style={{ color: "var(--primary-600)" }}
          >
            ج.م {product.price}
          </span>
          <span
            className="text-lg line-through transition-colors duration-300"
            style={{ color: "var(--text-tertiary)" }}
          >
            ج.م {product.originalPrice}
          </span>
        </div>

        {/* Savings */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-green-600 text-sm font-medium bg-green-50 px-2 py-1 rounded">
            وفرت ج.م {savings}
          </span>
        </div>

        <motion.button
          className="w-full flex items-center justify-center gap-2 py-3 rounded-lg font-medium text-white shadow-md hover:shadow-lg transition-all"
          style={{
            background: "var(--gradient-primary)",
          }}
          variants={buttonHover}
          whileHover="hover"
          whileTap="tap"
        >
          <ShoppingCart className="w-4 h-4" />
          أضف للسلة
        </motion.button>
      </div>
    </motion.div>
  );
};

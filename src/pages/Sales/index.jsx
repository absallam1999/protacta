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
  X,
  Search,
  Star,
  ShoppingCart,
  Truck,
  Shield,
  CheckCircle,
  ChevronLeft,
  Grid,
  List,
  Clock,
  Tag,
  Percent,
  Zap,
  Calendar,
  TrendingUp,
  Award,
  Users,
  ArrowRight,
  Package,
} from "lucide-react";

export default function SalesPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [expandedFilters, setExpandedFilters] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("discount");
  const [viewMode, setViewMode] = useState("grid");

  // Sales Categories
  const categories = [
    {
      id: "all",
      name: "جميع العروض",
      count: 89,
      icon: Tag,
      color: "from-red-500 to-pink-500",
    },
    {
      id: "flash",
      name: "عروض فلاش",
      count: 15,
      icon: Zap,
      color: "from-orange-500 to-red-500",
    },
    {
      id: "clearance",
      name: "تخفيضات التصفية",
      count: 32,
      icon: TrendingUp,
      color: "from-purple-500 to-pink-500",
    },
    {
      id: "bundles",
      name: "عروض المجموعات",
      count: 18,
      icon: Package,
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "seasonal",
      name: "عروض موسمية",
      count: 24,
      icon: Calendar,
      color: "from-green-500 to-emerald-500",
    },
  ];

  // Sample Sales Products
  const allProducts = [
    {
      id: 1,
      name: "خوذة برو ماكس - عرض خاص",
      price: 899,
      originalPrice: 1299,
      discount: 30,
      category: "flash",
      rating: 4.8,
      inStock: true,
      features: ["مقاومة الصدمات", "تهوية مدمجة", "خفة الوزن"],
      image: "/products/helmet-pro-max.jpg",
      delivery: "شحن سريع",
      timeLeft: "02:15:33",
      isFlash: true,
    },
    {
      id: 2,
      name: "نظارات UV+ - تخفيضات الصيف",
      price: 299,
      originalPrice: 499,
      discount: 40,
      category: "seasonal",
      rating: 4.6,
      inStock: true,
      features: ["حماية UV 100%", "مقاومة للخدش", "إطار مرن"],
      image: "/products/safety-glasses-uv.jpg",
      delivery: "شحن مجاني",
      timeLeft: null,
      isFlash: false,
    },
    {
      id: 3,
      name: "قفازات حرارية - مجموعة خاصة",
      price: 199,
      originalPrice: 349,
      discount: 43,
      category: "bundles",
      rating: 4.9,
      inStock: true,
      features: ["عزل حراري", "مقاومة للقطع", "مرونة عالية"],
      image: "/products/thermal-gloves.jpg",
      delivery: "شحن سريع",
      timeLeft: null,
      isFlash: false,
    },
    {
      id: 4,
      name: "حذاء فولاذي - تصفية المخزون",
      price: 999,
      originalPrice: 1699,
      discount: 41,
      category: "clearance",
      rating: 5.0,
      inStock: true,
      features: ["نعل فولاذي", "مقاوم للانزلاق", "مضاد للكهرباء"],
      image: "/products/steel-toe-shoes.jpg",
      delivery: "شحن مجاني",
      timeLeft: null,
      isFlash: false,
    },
    {
      id: 5,
      name: "طفاية حريق CO2 - عرض محدود",
      price: 1499,
      originalPrice: 2199,
      discount: 32,
      category: "flash",
      rating: 4.7,
      inStock: true,
      features: ["سعة 6 كجم", "شهادة الجودة", "سهلة الاستخدام"],
      image: "/products/co2-extinguisher.jpg",
      delivery: "شحن سريع",
      timeLeft: "01:45:22",
      isFlash: true,
    },
    {
      id: 6,
      name: "صندوق إسعافات - عرض العائلة",
      price: 449,
      originalPrice: 699,
      discount: 36,
      category: "bundles",
      rating: 4.5,
      inStock: true,
      features: ["24 قطعة", "مطابق للمواصفات", "سهل الحمل"],
      image: "/products/first-aid-kit.jpg",
      delivery: "شحن مجاني",
      timeLeft: null,
      isFlash: false,
    },
    {
      id: 7,
      name: "كمامة N95 - تخفيض كمية",
      price: 149,
      originalPrice: 299,
      discount: 50,
      category: "clearance",
      rating: 4.3,
      inStock: true,
      features: ["ترشيح 95%", "تنفس مريح", "حجم واحد"],
      image: "/products/n95-mask.jpg",
      delivery: "شحن سريع",
      timeLeft: null,
      isFlash: false,
    },
    {
      id: 8,
      name: "سترة عاكسة - عرض نهاية الموسم",
      price: 399,
      originalPrice: 599,
      discount: 33,
      category: "seasonal",
      rating: 4.4,
      inStock: true,
      features: ["عاكس عالي الجودة", "مقاوم للماء", "مقاسات متعددة"],
      image: "/products/safety-vest.jpg",
      delivery: "شحن مجاني",
      timeLeft: null,
      isFlash: false,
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

  // Sort Options for Sales
  const sortOptions = [
    { value: "discount", label: "الأعلى خصماً" },
    { value: "price-low", label: "السعر: من الأقل للأعلى" },
    { value: "price-high", label: "السعر: من الأعلى للأقل" },
    { value: "rating", label: "الأعلى تقييماً" },
    { value: "ending", label: "تنتهي قريباً" },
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
    filtered = filtered.filter((p) => p.rating >= minRating);
    if (inStockOnly) filtered = filtered.filter((p) => p.inStock);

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
          // Sort flash sales first, then by discount
          if (a.isFlash && !b.isFlash) return -1;
          if (!a.isFlash && b.isFlash) return 1;
          return b.discount - a.discount;
        case "discount":
        default:
          return b.discount - a.discount;
      }
    });

    return filtered;
  }, [
    selectedCategory,
    priceRange,
    minRating,
    inStockOnly,
    searchQuery,
    sortBy,
  ]);

  const selectedCatName =
    categories.find((c) => c.id === selectedCategory)?.name || "العروض";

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

        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <motion.div
            className="text-center text-white"
            variants={fadeInUp}
            initial="initial"
            animate="animate"
          >
            <motion.div
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-8 backdrop-blur-sm"
              style={{
                background: "var(--primary-700)",
                border: "1px solid var(--primary-700)",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Tag className="w-5 h-5" />
              <span className="font-semibold text-sm text-white">
                عروض حصرية
              </span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                التخفيضات
              </span>
              <br />
              والعروض الخاصة
            </h1>

            <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed mb-8 opacity-90">
              استفد من أفضل العروض والتخفيضات على معدات السلامة عالية الجودة
            </p>

            {/* Stats */}
            <motion.div
              className="flex flex-wrap justify-center gap-8 mt-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {[
                { icon: Tag, label: "عرض نشط", value: "89" },
                { icon: Users, label: "عميل اشتروا", value: "2.4K+" },
                { icon: Award, label: "توفير متوسط", value: "35%" },
                { icon: Clock, label: "ينتهي خلال", value: "24h" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center backdrop-blur-sm rounded-2xl p-6 w-56 h-56"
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
                    className="w-8 h-8 mx-auto mb-3 opacity-90"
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
                  <span>فلاتر العروض</span>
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
                        placeholder="ابحث في العروض..."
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
                      أنواع العروض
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
                                <span
                                  className="font-medium transition-colors duration-300 group-hover:text-primary-600"
                                  style={{
                                    color:
                                      selectedCategory === cat.id
                                        ? "var(--primary-700)"
                                        : "var(--text-primary)",
                                  }}
                                >
                                  {cat.name}
                                </span>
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
                    <div className="space-y-3">
                      {[
                        { min: 50, label: "50% أو أكثر" },
                        { min: 40, label: "40% أو أكثر" },
                        { min: 30, label: "30% أو أكثر" },
                        { min: 20, label: "20% أو أكثر" },
                      ].map((discount) => (
                        <motion.label
                          key={discount.min}
                          className="flex items-center gap-3 cursor-pointer p-2 rounded-lg transition-all duration-300 hover:bg-bg-secondary"
                          whileHover={{ x: 4 }}
                        >
                          <input
                            type="radio"
                            name="discount"
                            checked={minRating === discount.min}
                            onChange={() => setMinRating(discount.min)}
                            className="w-4 h-4 transition-colors duration-300"
                            style={{
                              color: "var(--primary-600)",
                            }}
                          />
                          <div className="flex items-center gap-2">
                            <Percent className="w-4 h-4 text-green-500" />
                            <span
                              className="text-sm transition-colors duration-300"
                              style={{ color: "var(--text-primary)" }}
                            >
                              {discount.label}
                            </span>
                          </div>
                        </motion.label>
                      ))}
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
                        setMinRating(0);
                        setInStockOnly(false);
                        setSearchQuery("");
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
                    منتج في التخفيضات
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
                    لا توجد عروض
                  </h3>
                  <p
                    className="transition-colors duration-300"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    جرب تعديل الفلاتر أو البحث عن عرض آخر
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
              لا تفوت العروض الحصرية!
            </h2>
            <p className="opacity-90 mb-8 text-lg">
              اشترك في نشرتنا البريدية لتصلك أحدث العروض والتخفيضات قبل الجميع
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

            {/* Flash Sale Timer */}
            {product.isFlash && (
              <div className="absolute top-3 right-3 bg-yellow-500 text-gray-900 px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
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
                  {product.isFlash && (
                    <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs font-medium flex items-center gap-1">
                      <Zap className="w-3 h-3" />
                      فلاش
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

        {/* Flash Sale Badge */}
        {product.isFlash && (
          <div className="absolute top-3 right-3 bg-yellow-500 text-gray-900 px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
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
          {product.isFlash && (
            <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs font-medium flex items-center gap-1 shrink-0">
              <Zap className="w-3 h-3" />
              فلاش
            </span>
          )}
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

          {product.isFlash && (
            <div className="text-center">
              <div className="text-xs text-orange-600 font-medium">
                ينتهي خلال
              </div>
              <div className="font-mono text-xs font-bold text-orange-600">
                {product.timeLeft}
              </div>
            </div>
          )}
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

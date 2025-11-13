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
  Eye,
  Hand,
  Package,
  Flame,
  Heart,
} from "lucide-react";

export default function CategoriesPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [expandedFilters, setExpandedFilters] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [viewMode, setViewMode] = useState("grid");

  // Sample Data
  const categories = [
    {
      id: "all",
      name: "جميع الفئات",
      count: 156,
      icon: Grid,
      color: "from-primary-800 to-primary-400",
    },
    {
      id: "helmets",
      name: "الخوذات",
      count: 32,
      icon: Shield,
      color: "from-primary-800 to-primary-400",
    },
    {
      id: "glasses",
      name: "نظارات الحماية",
      count: 28,
      icon: Eye,
      color: "from-primary-800 to-primary-400",
    },
    {
      id: "gloves",
      name: "القفازات",
      count: 45,
      icon: Hand,
      color: "from-primary-800 to-primary-400",
    },
    {
      id: "shoes",
      name: "أحذية السلامة",
      count: 18,
      icon: Package,
      color: "from-primary-800 to-primary-400",
    },
    {
      id: "extinguishers",
      name: "معدات الإطفاء",
      count: 12,
      icon: Flame,
      color: "from-primary-800 to-primary-400",
    },
    {
      id: "firstaid",
      name: "الإسعافات الأولية",
      count: 21,
      icon: Heart,
      color: "from-primary-800 to-primary-400",
    },
  ];

  const allProducts = [
    {
      id: 1,
      name: "خوذة برو ماكس - خوذة سلامة صناعية متطورة",
      price: 899,
      category: "helmets",
      rating: 4.8,
      inStock: true,
      features: ["مقاومة الصدمات", "تهوية مدمجة", "خفة الوزن"],
      image: "/products/helmet-pro-max.jpg",
      delivery: "شحن سريع",
    },
    {
      id: 2,
      name: "نظارات UV+ للحماية من الأشعة فوق البنفسجية",
      price: 399,
      category: "glasses",
      rating: 4.6,
      inStock: true,
      features: ["حماية UV 100%", "مقاومة للخدش", "إطار مرن"],
      image: "/products/safety-glasses-uv.jpg",
      delivery: "شحن مجاني",
    },
    {
      id: 3,
      name: "قفازات حرارية عازلة للحرارة العالية",
      price: 249,
      category: "gloves",
      rating: 4.9,
      inStock: true,
      features: ["عزل حراري", "مقاومة للقطع", "مرونة عالية"],
      image: "/products/thermal-gloves.jpg",
      delivery: "شحن سريع",
    },
    {
      id: 4,
      name: "حذاء فولاذي للسلامة الصناعية",
      price: 1299,
      category: "shoes",
      rating: 5.0,
      inStock: false,
      features: ["نعل فولاذي", "مقاوم للانزلاق", "مضاد للكهرباء"],
      image: "/products/steel-toe-shoes.jpg",
      delivery: "شحن مجاني",
    },
    {
      id: 5,
      name: "طفاية حريق CO2 عالية الجودة",
      price: 1899,
      category: "extinguishers",
      rating: 4.7,
      inStock: true,
      features: ["سعة 6 كجم", "شهادة الجودة", "سهلة الاستخدام"],
      image: "/products/co2-extinguisher.jpg",
      delivery: "شحن سريع",
    },
    {
      id: 6,
      name: "صندوق إسعافات أولية متكامل",
      price: 599,
      category: "firstaid",
      rating: 4.5,
      inStock: true,
      features: ["24 قطعة", "مطابق للمواصفات", "سهل الحمل"],
      image: "/products/first-aid-kit.jpg",
      delivery: "شحن مجاني",
    },
  ];

  // Add this custom dropdown component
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

  // Define sort options
  const sortOptions = [
    { value: "name", label: "الاسم من أ إلى ي" },
    { value: "price-low", label: "السعر: من الأقل للأعلى" },
    { value: "price-high", label: "السعر: من الأعلى للأقل" },
    { value: "rating", label: "الأعلى تقييماً" },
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
        case "name":
        default:
          return a.name.localeCompare(b.name);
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
    categories.find((c) => c.id === selectedCategory)?.name || "المنتجات";

  return (
    <PageAnimation
      className="min-h-screen transition-colors duration-300"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Hero Section */}
      <section
        className="relative py-16 md:py-20 overflow-hidden transition-colors duration-300"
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

        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <motion.div
            className="text-center"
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
            >
              <Shield className="w-4 h-4" />
              <span className="font-medium text-sm">معدات سلامة معتمدة</span>
            </motion.div>

            <h1
              className="text-4xl md:text-6xl font-bold mb-4 transition-colors duration-300"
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
                {selectedCatName}
              </span>
            </h1>
            <p
              className="text-lg max-w-2xl mx-auto transition-colors duration-300"
              style={{ color: "var(--text-secondary)" }}
            >
              اكتشف مجموعتنا المعتمدة من معدات السلامة عالية الجودة لحماية أفضل
              في بيئة العمل
            </p>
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
                  <span>الفلاتر والبحث</span>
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
                        placeholder="ابحث في المنتجات..."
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
                      الفئات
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
                                  {/* This will now render the actual icon */}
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

                  {/* Rating */}
                  <div className="mb-8">
                    <h3
                      className="font-bold mb-4 transition-colors duration-300"
                      style={{ color: "var(--text-primary)" }}
                    >
                      التقييم
                    </h3>
                    <div className="space-y-3">
                      {[4, 3, 2, 1].map((rating) => (
                        <motion.label
                          key={rating}
                          className="flex items-center gap-3 cursor-pointer p-2 rounded-lg transition-all duration-300 hover:bg-bg-secondary"
                          whileHover={{ x: 4 }}
                        >
                          <input
                            type="radio"
                            name="rating"
                            checked={minRating === rating}
                            onChange={() => setMinRating(rating)}
                            className="w-4 h-4 transition-colors duration-300"
                            style={{
                              color: "var(--primary-600)",
                            }}
                          />
                          <div className="flex items-center gap-2">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 transition-colors duration-300 ${i < rating ? "text-yellow-500 fill-current" : "text-gray-300"}`}
                              />
                            ))}
                            <span
                              className="text-sm transition-colors duration-300"
                              style={{ color: "var(--text-tertiary)" }}
                            >
                              & أعلى
                            </span>
                          </div>
                        </motion.label>
                      ))}
                      <motion.label
                        className="flex items-center gap-3 cursor-pointer p-2 rounded-lg transition-all duration-300 hover:bg-bg-secondary"
                        whileHover={{ x: 4 }}
                      >
                        <input
                          type="radio"
                          name="rating"
                          checked={minRating === 0}
                          onChange={() => setMinRating(0)}
                          className="w-4 h-4 transition-colors duration-300"
                          style={{
                            color: "var(--primary-600)",
                          }}
                        />
                        <span
                          className="text-sm transition-colors duration-300"
                          style={{ color: "var(--text-tertiary)" }}
                        >
                          جميع التقييمات
                        </span>
                      </motion.label>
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
                    منتج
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
                    لا توجد منتجات
                  </h3>
                  <p
                    className="transition-colors duration-300"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    جرب تعديل الفلاتر أو البحث عن منتج آخر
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
        className="py-16 transition-colors duration-300"
        style={{ background: "var(--gradient-luxury)" }}
      >
        <div className="container mx-auto px-4 max-w-4xl text-center text-white">
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              تحتاج إلى حل مخصص؟
            </h2>
            <p className="opacity-90 mb-8">
              تواصل مع فريق المبيعات للحصول على عرض أسعار مخصص ومنتجات تلبي
              احتياجاتك
            </p>
            <motion.a
              href="/contact"
              className="inline-flex items-center gap-3 font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              style={{
                background: "var(--bg-glass)",
                backdropFilter: "var(--backdrop-blur)",
                border: "var(--glass-border)",
              }}
              variants={buttonHover}
              whileHover="hover"
              whileTap="tap"
            >
              <span>احجز استشارة مجانية</span>
              <ChevronLeft className="w-5 h-5" />
            </motion.a>
          </motion.div>
        </div>
      </section>
    </PageAnimation>
  );
}

// Product Card Component
const ProductCard = ({ product, viewMode }) => {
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
            className="md:w-64 h-48 flex items-center justify-center transition-colors duration-300"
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
          </div>

          {/* Product Info */}
          <div className="flex-1 p-6">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
              <div className="flex-1">
                <h3
                  className="font-bold text-lg mb-2 transition-colors duration-300 group-hover:text-primary-600"
                  style={{ color: "var(--text-primary)" }}
                >
                  {product.name}
                </h3>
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
              </div>

              <div className="flex flex-col items-end gap-3">
                <span
                  className="text-2xl font-bold transition-colors duration-300"
                  style={{ color: "var(--primary-600)" }}
                >
                  ج.م {product.price}
                </span>
                <motion.button
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                    product.inStock
                      ? "text-white shadow-md hover:shadow-lg"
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
                  variants={buttonHover}
                  whileHover={product.inStock ? "hover" : {}}
                  whileTap={product.inStock ? "tap" : {}}
                >
                  <ShoppingCart className="w-4 h-4" />
                  {product.inStock ? "أضف للسلة" : "غير متوفر"}
                </motion.button>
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
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center transition-colors duration-300"
          style={{ background: "var(--primary-100)" }}
        >
          <Shield className="w-8 h-8" style={{ color: "var(--primary-600)" }} />
        </div>
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white font-bold text-lg">نفد المخزون</span>
          </div>
        )}
        <div
          className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium text-white transition-colors duration-300"
          style={{ background: "var(--gradient-primary)" }}
        >
          <Truck className="w-3 h-3" />
          {product.delivery}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5">
        <h3
          className="font-bold text-lg mb-2 transition-colors duration-300 group-hover:text-primary-600"
          style={{ color: "var(--text-primary)" }}
        >
          {product.name}
        </h3>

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

        <div className="flex items-center justify-between">
          <span
            className="text-2xl font-bold transition-colors duration-300"
            style={{ color: "var(--primary-600)" }}
          >
            ج.م {product.price}
          </span>
          <motion.button
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              product.inStock
                ? "text-white shadow-md hover:shadow-lg"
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
            variants={buttonHover}
            whileHover={product.inStock ? "hover" : {}}
            whileTap={product.inStock ? "tap" : {}}
          >
            <ShoppingCart className="w-4 h-4" />
            {product.inStock ? "أضف للسلة" : "غير متوفر"}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

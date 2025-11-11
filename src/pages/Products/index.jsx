import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  PageAnimation,
  StaggerContainer,
  StaggerItem,
  fadeInUp,
  cardHover,
  buttonHover,
} from '../../animations';

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [sortBy, setSortBy] = useState('featured');
  const [minRating, setMinRating] = useState(0);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Sample Products (Replace with API later)
  const allProducts = [
    { 
      id: 1, 
      name: 'خوذة السلامة برو', 
      price: 899, 
      category: 'helmets', 
      rating: 4.8, 
      inStock: true,
      description: 'خوذة سلامة احترافية مع حماية متكاملة للرأس',
      features: ['مقاومة للصدمات', 'تهوية مدمجة', 'خفة الوزن'],
      isNew: true,
      discount: 15
    },
    { 
      id: 2, 
      name: 'نظارات حماية UV', 
      price: 399, 
      category: 'glasses', 
      rating: 4.6, 
      inStock: true,
      description: 'نظارات حماية من الأشعة فوق البنفسجية',
      features: ['حماية 100% من UV', 'عدسات مضادة للخدش'],
      isNew: false,
      discount: 0
    },
    { 
      id: 3, 
      name: 'قفازات عمل مقاومة للحرارة', 
      price: 249, 
      category: 'gloves', 
      rating: 4.9, 
      inStock: true,
      description: 'قفازات مقاومة للحرارة حتى 500 درجة مئوية',
      features: ['مقاومة للحرارة', 'مرنة ومريحة'],
      isNew: true,
      discount: 10
    },
    { 
      id: 4, 
      name: 'حذاء أمان فولاذي', 
      price: 1299, 
      category: 'shoes', 
      rating: 5.0, 
      inStock: false,
      description: 'حذاء أمان مع نعل فولاذي مضاد للانزلاق',
      features: ['نعل فولاذي', 'مضاد للانزلاق', 'مقاوم للماء'],
      isNew: false,
      discount: 0
    },
    { 
      id: 5, 
      name: 'طفاية حريق CO2', 
      price: 1899, 
      category: 'extinguishers', 
      rating: 4.7, 
      inStock: true,
      description: 'طفاية حريق ثاني أكسيد الكربون للحرائق الكهربائية',
      features: ['آمنة للإلكترونيات', 'سهلة الاستخدام'],
      isNew: false,
      discount: 20
    },
    { 
      id: 6, 
      name: 'صندوق إسعافات أولية', 
      price: 599, 
      category: 'firstaid', 
      rating: 4.5, 
      inStock: true,
      description: 'صندوق إسعافات أولية شامل لجميع الاحتياجات',
      features: ['أدوات شاملة', 'محكم الإغلاق', 'سهل الحمل'],
      isNew: false,
      discount: 5
    },
    { 
      id: 7, 
      name: 'سترة عاكسة', 
      price: 179, 
      category: 'vests', 
      rating: 4.8, 
      inStock: true,
      description: 'سترة عاكسة للرؤية في الظروف المنخفضة الإضاءة',
      features: ['عاكس عالي الجودة', 'مقاوم للماء', 'مقاسات متعددة'],
      isNew: true,
      discount: 0
    },
    { 
      id: 8, 
      name: 'جهاز تنفس صناعي', 
      price: 4499, 
      category: 'respirators', 
      rating: 4.9, 
      inStock: true,
      description: 'جهاز تنفس صناعي مع فلتر متعدد المراحل',
      features: ['فلتر متعدد المراحل', 'مريح للاستخدام', 'صامت'],
      isNew: false,
      discount: 25
    },
  ];

  const categories = [
    { id: 'all', label: 'جميع المنتجات', icon: 'M4 6h16M4 12h16M4 18h16', count: allProducts.length },
    { id: 'helmets', label: 'الخوذات', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z', count: 2 },
    { id: 'glasses', label: 'النظارات', icon: 'M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z', count: 1 },
    { id: 'gloves', label: 'القفازات', icon: 'M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m.684 2.684c.404-.404.684-.957.684-1.542 0-.586-.28-1.138-.684-1.542m-1.368 0C7.596 10.154 7.316 9.602 7.316 9c0-.602.28-1.154.684-1.558m1.368 0c.404-.404.684-.957.684-1.542 0-.586-.28-1.138-.684-1.542M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z', count: 1 },
    { id: 'shoes', label: 'الأحذية', icon: 'M13 10V3L4 14h7v7l9-11h-7z', count: 1 },
    { id: 'extinguishers', label: 'الإطفاء', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', count: 1 },
    { id: 'firstaid', label: 'الإسعافات', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4', count: 1 },
    { id: 'vests', label: 'السترات', icon: 'M12 2L2 7v10c0 5.55 4.48 10 10 10s10-4.45 10-10V7l-10-5z', count: 1 },
    { id: 'respirators', label: 'التنفس', icon: 'M12 14l9-5-9-5 9 5z M12 14l6.16-3.422A12.083 12.083 0 0112 21.5c-2.137 0-4.158-.556-5.984-1.922L12 14z', count: 1 },
  ];

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let filtered = allProducts;

    // Search
    if (searchQuery) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Price Range
    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Rating
    filtered = filtered.filter(p => p.rating >= minRating);

    // Sort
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
      case 'featured':
      default:
        break;
    }

    return filtered;
  }, [searchQuery, selectedCategory, priceRange, sortBy, minRating]);

  return (
    <PageAnimation className="min-h-screen bg-bg-primary">

      {/* Premium Hero Header */}
      <section className="relative bg-gradient-to-br from-primary-50 via-bg-secondary to-bg-tertiary dark:from-primary-950 dark:via-bg-secondary dark:to-bg-tertiary py-20 md:py-28 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25px 25px, var(--primary-500) 2px, transparent 0)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <motion.div
            className="text-center"
            variants={fadeInUp}
            initial="initial"
            animate="animate"
          >
            {/* Decorative Elements */}
            <motion.div
              className="flex justify-center gap-2 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-12 bg-gradient-to-b from-accent-gold to-accent-gold-dark rounded-full"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                />
              ))}
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold text-text-primary mb-6">
              <span className="bg-gradient-to-r from-text-primary via-primary-600 to-accent-emerald bg-clip-text text-transparent">
                منتجاتنا
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto leading-relaxed mb-8">
              اكتشف معدات السلامة المعتمدة بأفضل الأسعار وجودة لا تضاهى لحماية فريقك
            </p>

            {/* Stats */}
            <motion.div
              className="flex flex-wrap justify-center gap-8 mt-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {[
                { number: '50+', label: 'منتج مميز' },
                { number: '4.8', label: 'تقييم العملاء' },
                { number: '24/7', label: 'دعم فني' },
                { number: '100%', label: 'ضمان الجودة' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="text-2xl md:text-3xl font-bold text-primary-600">{stat.number}</div>
                  <div className="text-text-muted text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Premium Filters & Search */}
      <section className="sticky top-0 z-40 bg-bg-primary/95 backdrop-blur-lg border-b border-border-glass py-6 shadow-sm">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            
            {/* Search Bar */}
            <motion.div
              className="flex-1 max-w-2xl"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="relative group">
                <input
                  type="text"
                  placeholder="ابحث عن منتج، فئة، أو ميزة..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-14 pr-6 py-4 rounded-2xl bg-bg-card backdrop-blur-lg border border-border-glass text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300 shadow-sm group-hover:shadow-md"
                />
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-text-muted group-hover:text-primary-500 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </motion.div>

            {/* Filters & Sort */}
            <motion.div
              className="flex flex-wrap gap-4 items-center"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {/* Category Filter */}
              <div className="relative">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="appearance-none bg-bg-card backdrop-blur-lg border border-border-glass text-text-primary px-5 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all cursor-pointer shadow-sm hover:shadow-md pr-10"
                >
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.label}</option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* Sort */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-bg-card backdrop-blur-lg border border-border-glass text-text-primary px-5 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all cursor-pointer shadow-sm hover:shadow-md pr-10"
                >
                  <option value="featured">مميز</option>
                  <option value="price-low">السعر: من الأقل</option>
                  <option value="price-high">السعر: من الأعلى</option>
                  <option value="rating">الأعلى تقييماً</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* Results Count */}
              <div className="bg-primary-500/10 text-primary-600 dark:text-primary-400 px-4 py-2 rounded-xl font-medium">
                <span>{filteredProducts.length} منتج</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Premium Products Grid */}
      <section className="py-16 bg-bg-primary">
        <div className="container mx-auto px-4 max-w-7xl">
          {filteredProducts.length === 0 ? (
            <motion.div
              className="text-center py-32"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="w-32 h-32 mx-auto mb-8 relative">
                <svg className="w-full h-full text-text-muted/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-text-primary mb-4">لا توجد منتجات تطابق بحثك</h3>
              <p className="text-text-secondary mb-8 max-w-md mx-auto">
                حاول استخدام كلمات بحث مختلفة أو تصفح الفئات الأخرى
              </p>
              <motion.button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setPriceRange([0, 5000]);
                  setMinRating(0);
                }}
                className="bg-primary-600 hover:bg-primary-700 text-white font-medium px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                إعادة تعيين الفلاتر
              </motion.button>
            </motion.div>
          ) : (
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map((product, i) => (
                <StaggerItem key={product.id}>
                  <motion.div
                    className="group relative bg-bg-card backdrop-blur-lg rounded-3xl overflow-hidden border border-border-glass hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-500 cursor-pointer h-full flex flex-col"
                    variants={cardHover}
                    whileHover="hover"
                  >
                    {/* Premium Badges */}
                    <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
                      {product.isNew && (
                        <span className="bg-accent-emerald text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                          جديد
                        </span>
                      )}
                      {product.discount > 0 && (
                        <span className="bg-accent-gold text-gray-900 text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                          خصم {product.discount}%
                        </span>
                      )}
                      {!product.inStock && (
                        <span className="bg-error-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                          نفد المخزون
                        </span>
                      )}
                    </div>

                    {/* Product Image Placeholder */}
                    <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 h-64 flex items-center justify-center overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      {/* Animated Background Pattern */}
                      <div className="absolute inset-0 opacity-5">
                        <div className="absolute inset-0" style={{
                          backgroundImage: `radial-gradient(circle at 20px 20px, var(--primary-500) 1px, transparent 0)`,
                          backgroundSize: '40px 40px'
                        }}></div>
                      </div>

                      <svg className="w-20 h-20 text-text-muted/50 group-hover:text-primary-500/70 transition-colors duration-300 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>

                      {/* Quick Actions Overlay */}
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <motion.button
                          className="bg-white text-gray-900 p-3 rounded-full shadow-lg hover:shadow-xl transition-all"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        </motion.button>
                        <motion.button
                          className="bg-white text-gray-900 p-3 rounded-full shadow-lg hover:shadow-xl transition-all"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                        </motion.button>
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex-1">
                        <h3 className="font-bold text-text-primary text-lg mb-3 group-hover:text-primary-600 transition-colors line-clamp-2">
                          {product.name}
                        </h3>
                        
                        <p className="text-text-secondary text-sm mb-4 line-clamp-2">
                          {product.description}
                        </p>

                        {/* Features */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {product.features.slice(0, 2).map((feature, index) => (
                            <span key={index} className="bg-primary-500/10 text-primary-600 dark:text-primary-400 text-xs px-2 py-1 rounded-full">
                              {feature}
                            </span>
                          ))}
                        </div>

                        {/* Rating */}
                        <div className="flex items-center gap-2 mb-4">
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-accent-gold' : 'text-text-muted/30'}`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                          <span className="text-sm text-text-muted">({product.rating})</span>
                        </div>
                      </div>

                      {/* Price & CTA */}
                      <div className="flex items-center justify-between pt-4 border-t border-border-glass">
                        <div className="flex items-center gap-2">
                          {product.discount > 0 ? (
                            <>
                              <span className="text-2xl font-bold text-primary-600">
                                ج.م {Math.round(product.price * (1 - product.discount / 100))}
                              </span>
                              <span className="text-sm text-text-muted line-through">
                                ج.م {product.price}
                              </span>
                            </>
                          ) : (
                            <span className="text-2xl font-bold text-primary-600">ج.م {product.price}</span>
                          )}
                        </div>
                        <motion.button
                          className={`relative px-6 py-3 rounded-xl font-medium transition-all overflow-hidden ${
                            product.inStock
                              ? 'bg-primary-600 hover:bg-primary-700 text-white shadow-lg hover:shadow-xl'
                              : 'bg-text-muted/20 text-text-muted cursor-not-allowed'
                          }`}
                          disabled={!product.inStock}
                          variants={buttonHover}
                          whileHover={product.inStock ? 'hover' : {}}
                          whileTap={product.inStock ? 'tap' : {}}
                        >
                          {product.inStock ? (
                            <>
                              <span className="relative z-10 flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                                أضف للسلة
                              </span>
                              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                            </>
                          ) : (
                            'غير متوفر'
                          )}
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          )}
        </div>
      </section>

      {/* Premium CTA Section */}
      <section className="relative bg-gradient-to-br from-primary-50 to-bg-secondary dark:from-primary-950 dark:to-bg-tertiary py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 30px 30px, var(--accent-gold) 1px, transparent 0)`,
            backgroundSize: '60px 60px'
          }}></div>
        </div>

        <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
              هل تحتاج إلى مساعدة في الاختيار؟
            </h2>
            <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto leading-relaxed">
              فريق الدعم المتخصص جاهز لمساعدتك في اختيار المعدات المناسبة لمتطلبات عملك
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/contact"
                className="inline-flex items-center gap-3 bg-primary-600 hover:bg-primary-700 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
                variants={buttonHover}
                whileHover="hover"
                whileTap="tap"
              >
                <span>تواصل معنا</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </motion.a>
              <motion.a
                href="/catalog"
                className="inline-flex items-center gap-3 bg-bg-card backdrop-blur-lg border border-border-glass text-text-primary font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>تحميل الكتالوج</span>
                <svg className="w-5 h-5 group-hover:translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </PageAnimation>
  );
}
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

export default function CategoriesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [expandedFilters, setExpandedFilters] = useState(true);

  // Sample Data
  const categories = [
    { id: 'all', name: 'جميع الفئات', count: 156, icon: 'M4 6h16M4 12h16M4 18h16' },
    { id: 'helmets', name: 'الخوذات', count: 32, icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z' },
    { id: 'glasses', name: 'نظارات الحماية', count: 28, icon: 'M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z' },
    { id: 'gloves', name: 'القفازات', count: 45, icon: 'M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m.684 2.684c.404-.404.684-.957.684-1.542 0-.586-.28-1.138-.684-1.542m-1.368 0C7.596 10.154 7.316 9.602 7.316 9c0-.602.28-1.154.684-1.558m1.368 0c.404-.404.684-.957.684-1.542 0-.586-.28-1.138-.684-1.542M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z' },
    { id: 'shoes', name: 'أحذية السلامة', count: 18, icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
    { id: 'extinguishers', name: 'معدات الإطفاء', count: 12, icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: 'firstaid', name: 'الإسعافات الأولية', count: 21, icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
  ];

  const allProducts = [
    { id: 1, name: 'خوذة برو ماكس', price: 899, category: 'helmets', rating: 4.8, inStock: true },
    { id: 2, name: 'نظارات UV+', price: 399, category: 'glasses', rating: 4.6, inStock: true },
    { id: 3, name: 'قفازات حرارية', price: 249, category: 'gloves', rating: 4.9, inStock: true },
    { id: 4, name: 'حذاء فولاذي', price: 1299, category: 'shoes', rating: 5.0, inStock: false },
    { id: 5, 'name': 'طفاية CO2', price: 1899, category: 'extinguishers', rating: 4.7, inStock: true },
    { id: 6, name: 'صندوق إسعاف', price: 599, category: 'firstaid', rating: 4.5, inStock: true },
  ];

  // Filter Logic
  const filteredProducts = useMemo(() => {
    let filtered = allProducts;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    filtered = filtered.filter(p => p.rating >= minRating);
    if (inStockOnly) filtered = filtered.filter(p => p.inStock);

    return filtered;
  }, [selectedCategory, priceRange, minRating, inStockOnly]);

  const selectedCatName = categories.find(c => c.id === selectedCategory)?.name || 'المنتجات';

  return (
    <PageAnimation className="min-h-screen bg-bg-primary">

      {/* Hero */}
      <section className="bg-gradient-to-b from-bg-secondary to-bg-tertiary py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div className="text-center" variants={fadeInUp} initial="initial" animate="animate">
            <h1 className="text-4xl md:text-6xl font-bold text-text-primary mb-4">
              <span className="bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
                {selectedCatName}
              </span>
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              اكتشف مجموعتنا المعتمدة من معدات السلامة عالية الجودة
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content: Sidebar + Grid */}
      <section className="py-12 bg-bg-primary">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

            {/* Sidebar Filters */}
            <aside className={`lg:col-span-1 ${expandedFilters ? 'block' : 'hidden lg:block'}`}>
              <motion.div
                className="bg-bg-card/80 backdrop-blur-sm rounded-2xl p-6 border border-border-glass sticky top-24"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                {/* Mobile Toggle */}
                <button
                  onClick={() => setExpandedFilters(!expandedFilters)}
                  className="lg:hidden w-full flex items-center justify-between text-text-primary font-bold mb-4 pb-3 border-b border-border-primary/30"
                >
                  <span>الفلاتر</span>
                  <svg className={`w-5 h-5 transition-transform ${expandedFilters ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <div className={expandedFilters ? 'block' : 'hidden lg:block'}>

                  {/* Category List */}
                  <div className="mb-8">
                    <h3 className="font-bold text-text-primary mb-4">الفئات</h3>
                    <ul className="space-y-2">
                      {categories.map(cat => (
                        <li key={cat.id}>
                          <label className="flex items-center gap-3 p-3 rounded-xl cursor-pointer hover:bg-bg-secondary/50 transition-all">
                            <input
                              type="radio"
                              name="category"
                              value={cat.id}
                              checked={selectedCategory === cat.id}
                              onChange={(e) => setSelectedCategory(e.target.value)}
                              className="w-4 h-4 text-primary-600 focus:ring-primary-500"
                            />
                            <div className="flex-1 flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <svg className="w-5 h-5 text-text-muted" fill="currentColor" viewBox="0 0 24 24">
                                  <path d={cat.icon} />
                                </svg>
                                <span className="text-text-primary font-medium">{cat.name}</span>
                              </div>
                              <span className="text-text-muted text-sm">({cat.count})</span>
                            </div>
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price Range */}
                  <div className="mb-8">
                    <h3 className="font-bold text-text-primary mb-4">نطاق السعر</h3>
                    <div className="space-y-3">
                      <input
                        type="range"
                        min="0"
                        max="5000"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
                        className="w-full h-2 bg-bg-secondary rounded-lg appearance-none cursor-pointer slider"
                        style={{
                          background: `linear-gradient(to right, var(--primary-500) 0%, var(--primary-500) ${(priceRange[1] / 5000) * 100}%, var(--border-primary) ${(priceRange[1] / 5000) * 100}%, var(--border-primary) 100%)`
                        }}
                      />
                      <div className="flex justify-between text-sm text-text-muted">
                        <span>ج.م {priceRange[0]}</span>
                        <span>ج.م {priceRange[1]}</span>
                      </div>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="mb-8">
                    <h3 className="font-bold text-text-primary mb-4">التقييم</h3>
                    <div className="space-y-2">
                      {[4, 3, 2, 1].map(rating => (
                        <label key={rating} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="rating"
                            checked={minRating === rating}
                            onChange={() => setMinRating(rating)}
                            className="w-4 h-4 text-primary-600"
                          />
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                className={`w-4 h-4 ${i < rating ? 'text-yellow-500' : 'text-text-muted/30'}`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                            <span className="text-text-muted text-sm">&amp; أعلى</span>
                          </div>
                        </label>
                      ))}
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="rating"
                          checked={minRating === 0}
                          onChange={() => setMinRating(0)}
                          className="w-4 h-4 text-primary-600"
                        />
                        <span className="text-text-muted text-sm">جميع التقييمات</span>
                      </label>
                    </div>
                  </div>

                  {/* Stock */}
                  <div>
                    <label className="flex items-center gap-3 p-3 rounded-xl cursor-pointer hover:bg-bg-secondary/50 transition-all">
                      <input
                        type="checkbox"
                        checked={inStockOnly}
                        onChange={(e) => setInStockOnly(e.target.checked)}
                        className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                      />
                      <span className="text-text-primary font-medium">متوفر في المخزون فقط</span>
                    </label>
                  </div>

                  {/* Reset */}
                  <motion.button
                    className="w-full mt-6 bg-bg-secondary/50 hover:bg-bg-secondary text-text-primary font-medium py-3 rounded-xl transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setSelectedCategory('all');
                      setPriceRange([0, 5000]);
                      setMinRating(0);
                      setInStockOnly(false);
                    }}
                  >
                    إعادة تعيين الفلاتر
                  </motion.button>
                </div>
              </motion.div>
            </aside>

            {/* Products Grid */}
            <div className="lg:col-span-3">
              <div className="flex items-center justify-between mb-6">
                <p className="text-text-secondary">
                  <strong className="text-text-primary">{filteredProducts.length}</strong> منتج متاح
                </p>
                <button
                  onClick={() => setExpandedFilters(!expandedFilters)}
                  className="lg:hidden flex items-center gap-2 text-primary-600 font-medium"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                  الفلاتر
                </button>
              </div>

              {filteredProducts.length === 0 ? (
                <motion.div className="text-center py-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <svg className="w-24 h-24 mx-auto text-text-muted mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                  <p className="text-xl text-text-secondary">لا توجد منتجات تطابق الفلاتر</p>
                </motion.div>
              ) : (
                <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <StaggerItem key={product.id}>
                      <motion.div
                        className="group bg-bg-card/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-border-glass hover:shadow-2xl transition-all duration-300 cursor-pointer h-full"
                        variants={cardHover}
                        whileHover="hover"
                      >
                        <div className="relative bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 h-64 flex items-center justify-center">
                          <svg className="w-20 h-20 text-text-muted/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                          </svg>
                          {!product.inStock && (
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                              <span className="text-white font-bold text-lg">نفد المخزون</span>
                            </div>
                          )}
                        </div>

                        <div className="p-5">
                          <h3 className="font-bold text-text-primary text-lg mb-2 group-hover:text-primary-600 transition-colors">
                            {product.name}
                          </h3>
                          <div className="flex items-center gap-1 mb-3">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-500' : 'text-text-muted/30'}`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                            <span className="text-xs text-text-muted ml-1">({product.rating})</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-2xl font-bold text-primary-600">ج.م {product.price}</span>
                            <motion.button
                              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                                product.inStock
                                  ? 'bg-primary-600 hover:bg-primary-700 text-white shadow-md hover:shadow-lg'
                                  : 'bg-text-muted/20 text-text-muted cursor-not-allowed'
                              }`}
                              disabled={!product.inStock}
                              variants={buttonHover}
                              whileHover={product.inStock ? 'hover' : {}}
                              whileTap={product.inStock ? 'tap' : {}}
                            >
                              {product.inStock ? 'أضف للسلة' : 'غير متوفر'}
                            </motion.button>
                          </div>
                        </div>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-t from-bg-secondary to-bg-tertiary py-16">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.div variants={fadeInUp} initial="initial" whileInView="animate">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              تحتاج إلى حل مخصص؟
            </h2>
            <p className="text-text-secondary mb-8">
              تواصل مع فريق المبيعات للحصول على عرض أسعار مخصص
            </p>
            <motion.a
              href="/contact"
              className="inline-flex items-center gap-3 bg-primary-600 hover:bg-primary-700 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              variants={buttonHover}
              whileHover="hover"
              whileTap="tap"
            >
              <span>احجز استشارة</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </section>
    </PageAnimation>
  );
}
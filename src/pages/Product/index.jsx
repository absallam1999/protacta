import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  PageAnimation,
  fadeInUp,
  cardHover,
  buttonHover,
} from "../../animations";
import {
  Star,
  ShoppingCart,
  Truck,
  Shield,
  ChevronLeft,
  Heart,
  Share2,
  CheckCircle,
  Clock,
  Users,
  Award,
  Package,
  RotateCcw,
  Phone,
  MessageCircle,
  ArrowRight,
  Plus,
  Minus,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";

// Mock API function to fetch product data
const fetchProductData = async (productId) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const products = {
    1: {
      id: 1,
      name: "خوذة برو ماكس - خوذة سلامة صناعية متطورة",
      price: 899,
      originalPrice: 1299,
      discount: 30,
      category: "helmets",
      rating: 4.8,
      reviewCount: 142,
      inStock: true,
      stockCount: 15,
      features: [
        "مقاومة الصدمات القوية",
        "نظام تهوية مدمج متطور",
        "خفة الوزن (450 جرام فقط)",
        "مقاومة المواد الكيميائية",
        "تعديل حجم سهل ومريح",
        "ألوان عالية الوضوح"
      ],
      specifications: {
        المادة: "بولي كربونات عالي الجودة",
        الوزن: "450 جرام",
        المواصفات: "ANSI Z89.1, CE EN397",
        الألوان: "أصفر، برتقالي، أزرق، أحمر",
        "الحجم": "قابل للتعديل (52-62 سم)",
        "العمر الافتراضي": "5 سنوات"
      },
      images: [
        "/products/helmet-pro-max-1.jpg",
        "/products/helmet-pro-max-2.jpg",
        "/products/helmet-pro-max-3.jpg",
        "/products/helmet-pro-max-4.jpg"
      ],
      delivery: "شحن سريع",
      deliveryTime: "2-3 أيام عمل",
      warranty: "ضمان 3 سنوات",
      tags: ["الأكثر مبيعاً", "جديد", "مميز"],
      relatedProducts: [2, 3, 8]
    },
    2: {
      id: 2,
      name: "خوذة السلامة الذكية مع إضاءة LED",
      price: 1299,
      originalPrice: 1899,
      discount: 32,
      category: "helmets",
      rating: 4.9,
      reviewCount: 89,
      inStock: true,
      stockCount: 8,
      features: [
        "إضاءة LED مدمجة قابلة للشحن",
        "بطارية ليثيوم تدوم 48 ساعة",
        "مقاومة للماء IP67",
        "خفة الوزن مع متانة عالية",
        "شاشة عرض للبطارية",
        "3 أوضاع إضاءة مختلفة"
      ],
      specifications: {
        المادة: "ABS بلاستيك مقوى",
        الوزن: "480 جرام",
        المواصفات: "CE EN397, ISO 9001",
        البطارية: "ليثيوم 2000mAh",
        مدةالشحن: "3 ساعات",
        "مدة الإضاءة": "48 ساعة متواصلة"
      },
      images: [
        "/products/smart-helmet-1.jpg",
        "/products/smart-helmet-2.jpg",
        "/products/smart-helmet-3.jpg"
      ],
      delivery: "شحن مجاني",
      deliveryTime: "3-5 أيام عمل",
      warranty: "ضمان 2 سنوات",
      tags: ["ذكي", "تقني", "مميز"],
      relatedProducts: [1, 3, 5]
    },
    3: {
      id: 3,
      name: "نظارات UV+ للحماية من الأشعة فوق البنفسجية",
      price: 399,
      originalPrice: 599,
      discount: 33,
      category: "glasses",
      rating: 4.6,
      reviewCount: 203,
      inStock: true,
      stockCount: 25,
      features: [
        "حماية 100% من الأشعة فوق البنفسجية",
        "عدسات مقاومة للخدش",
        "إطار مرن ومريح",
        "حماية جانبية كاملة",
        "خفة الوزن والراحة",
        "مناسبة للاستخدام الطويل"
      ],
      specifications: {
        المادة: "بولي كربونات",
        "الحماية من UV": "100% UVA/UVB",
        "لون العدسة": "شفاف، دخاني، أصفر",
        "مقاس الإطار": "واحد يناسب الجميع",
        المواصفات: "ANSI Z87.1, CE EN166"
      },
      images: [
        "/products/safety-glasses-1.jpg",
        "/products/safety-glasses-2.jpg"
      ],
      delivery: "شحن سريع",
      deliveryTime: "1-2 أيام عمل",
      warranty: "ضمان سنة واحدة",
      tags: ["شعبي", "جودة عالية"],
      relatedProducts: [4, 5, 1]
    }
  };

  return products[productId] || null;
};

// Mock related products data
const relatedProductsData = {
  2: {
    id: 2,
    name: "خوذة السلامة الذكية",
    price: 1299,
    category: "helmets",
    rating: 4.9,
    image: "/products/smart-helmet-1.jpg",
    delivery: "شحن مجاني"
  },
  3: {
    id: 3,
    name: "نظارات UV+ للحماية",
    price: 399,
    category: "glasses",
    rating: 4.6,
    image: "/products/safety-glasses-1.jpg",
    delivery: "شحن سريع"
  },
  4: {
    id: 4,
    name: "قفازات حرارية عازلة",
    price: 249,
    category: "gloves",
    rating: 4.9,
    image: "/products/thermal-gloves.jpg",
    delivery: "شحن سريع"
  },
  5: {
    id: 5,
    name: "حذاء سلامة فولاذي",
    price: 1299,
    category: "shoes",
    rating: 5.0,
    image: "/products/steel-toe-shoes.jpg",
    delivery: "شحن مجاني"
  },
  8: {
    id: 8,
    name: "طفاية حريق CO2",
    price: 1899,
    category: "extinguishers",
    rating: 4.7,
    image: "/products/co2-extinguisher.jpg",
    delivery: "شحن سريع"
  }
};

export default function ProductPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState("description");
  const [showShareModal, setShowShareModal] = useState(false);

  // Fetch product data
  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      try {
        const productData = await fetchProductData(productId);
        setProduct(productData);
      } catch (error) {
        console.error('Error loading product:', error);
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      loadProduct();
    }
  }, [productId]);

  // Loading State
  if (loading) {
    return (
      <PageAnimation className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full mx-auto mb-4"
          />
          <p style={{ color: "var(--text-secondary)" }}>جاري تحميل تفاصيل المنتج...</p>
        </div>
      </PageAnimation>
    );
  }

  // Error State - Product not found
  if (!product) {
    return (
      <PageAnimation className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-4 rounded-full flex items-center justify-center transition-colors duration-300"
            style={{ background: "var(--primary-50)" }}>
            <Package className="w-10 h-10" style={{ color: "var(--primary-500)" }} />
          </div>
          <h3 className="text-2xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
            المنتج غير موجود
          </h3>
          <p className="mb-6" style={{ color: "var(--text-secondary)" }}>
            لم نتمكن من العثور على المنتج المطلوب
          </p>
          <motion.button
            onClick={() => navigate('/categories')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-white transition-all duration-300"
            style={{ background: "var(--gradient-primary)" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronLeft className="w-4 h-4" />
            العودة إلى المتجر
          </motion.button>
        </div>
      </PageAnimation>
    );
  }

  const savings = product.originalPrice - product.price;
  const relatedProducts = product.relatedProducts.map(id => relatedProductsData[id]).filter(Boolean);

  return (
    <PageAnimation
      className="min-h-screen transition-colors duration-300"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Breadcrumb */}
      <section className="py-6 border-b transition-colors duration-300" style={{ borderColor: "var(--border-primary)" }}>
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            className="flex items-center gap-2 text-sm"
            style={{ color: "var(--text-secondary)" }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <button 
              onClick={() => navigate('/')}
              className="hover:text-primary-600 transition-colors duration-300"
            >
              الرئيسية
            </button>
            <ChevronLeft className="w-4 h-4" />
            <button 
              onClick={() => navigate('/categories')}
              className="hover:text-primary-600 transition-colors duration-300"
            >
              المتجر
            </button>
            <ChevronLeft className="w-4 h-4" />
            <button 
              onClick={() => navigate(`/category/${product.category}`)}
              className="hover:text-primary-600 transition-colors duration-300"
            >
              {product.category === 'helmets' ? 'الخوذات' : 
               product.category === 'glasses' ? 'نظارات الحماية' :
               product.category === 'gloves' ? 'القفازات' :
               product.category === 'shoes' ? 'أحذية السلامة' :
               product.category === 'extinguishers' ? 'معدات الإطفاء' : 'الإسعافات الأولية'}
            </button>
            <ChevronLeft className="w-4 h-4" />
            <span style={{ color: "var(--text-primary)" }}>{product.name}</span>
          </motion.div>
        </div>
      </section>

      {/* Product Main Section */}
      <section className="py-12 transition-colors duration-300" style={{ background: "var(--bg-primary)" }}>
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Product Images */}
            <div className="space-y-6">
              {/* Main Image */}
              <motion.div
                className="relative rounded-3xl overflow-hidden transition-all duration-300"
                style={{
                  background: "var(--bg-secondary)",
                  border: "var(--glass-border)",
                }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="aspect-square flex items-center justify-center p-8">
                  <div className="w-48 h-48 rounded-full flex items-center justify-center transition-colors duration-300"
                    style={{ background: "var(--primary-100)" }}>
                    <Shield className="w-24 h-24" style={{ color: "var(--primary-600)" }} />
                  </div>
                </div>
                
                {/* Discount Badge */}
                {product.discount > 0 && (
                  <div className="absolute top-6 left-6">
                    <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full text-lg font-bold flex items-center gap-2 shadow-lg">
                      <span>خصم {product.discount}%</span>
                    </div>
                  </div>
                )}

                {/* Product Tags */}
                <div className="absolute top-6 right-6 flex flex-col gap-2">
                  {product.tags.map((tag, index) => (
                    <span
                      key={tag}
                      className="bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm"
                      style={{ background: "var(--primary-500)" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="absolute bottom-6 right-6 flex gap-3">
                  <motion.button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className={`p-3 rounded-xl backdrop-blur-sm border transition-all duration-300 ${
                      isWishlisted ? 'text-red-500' : 'text-gray-600'
                    }`}
                    style={{
                      background: "var(--bg-glass)",
                      borderColor: "var(--glass-border)",
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                  </motion.button>
                  
                  <motion.button
                    onClick={() => setShowShareModal(true)}
                    className="p-3 rounded-xl backdrop-blur-sm border transition-all duration-300"
                    style={{
                      background: "var(--bg-glass)",
                      borderColor: "var(--glass-border)",
                      color: "var(--text-primary)",
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Share2 className="w-5 h-5" />
                  </motion.button>
                </div>
              </motion.div>

              {/* Thumbnail Images */}
              <div className="flex gap-4 overflow-x-auto pb-4">
                {product.images.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-xl transition-all duration-300 ${
                      selectedImage === index 
                        ? 'ring-2 ring-primary-500' 
                        : 'opacity-60 hover:opacity-100'
                    }`}
                    style={{
                      background: "var(--bg-secondary)",
                      border: "var(--glass-border)",
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300"
                        style={{ background: "var(--primary-100)" }}>
                        <Shield className="w-4 h-4" style={{ color: "var(--primary-600)" }} />
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {/* Product Header */}
              <div className="space-y-4">
                <h1 className="text-3xl lg:text-4xl font-bold transition-colors duration-300"
                  style={{ color: "var(--text-primary)" }}>
                  {product.name}
                </h1>
                
                {/* Rating and Reviews */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${i < Math.floor(product.rating) ? "text-yellow-500 fill-current" : "text-gray-300"}`}
                        />
                      ))}
                    </div>
                    <span className="font-bold text-lg" style={{ color: "var(--text-primary)" }}>
                      {product.rating}
                    </span>
                  </div>
                  <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    ({product.reviewCount} تقييم)
                  </span>
                  <div className="w-px h-4" style={{ background: "var(--border-primary)" }} />
                  <div className="flex items-center gap-1 text-sm" style={{ color: "var(--text-secondary)" }}>
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>منتج أصلي</span>
                  </div>
                </div>
              </div>

              {/* Price Section */}
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <span className="text-4xl font-bold transition-colors duration-300"
                    style={{ color: "var(--primary-600)" }}>
                    ج.م {product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-2xl line-through transition-colors duration-300"
                      style={{ color: "var(--text-tertiary)" }}>
                      ج.م {product.originalPrice}
                    </span>
                  )}
                </div>
                {product.discount > 0 && (
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 font-medium bg-green-50 px-3 py-1 rounded-lg">
                      وفرت ج.م {savings}
                    </span>
                    <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                      ({product.discount}% خصم)
                    </span>
                  </div>
                )}
              </div>

              {/* Stock Status */}
              <div className="flex items-center gap-4 p-4 rounded-2xl transition-colors duration-300"
                style={{ background: "var(--bg-secondary)" }}>
                {product.inStock ? (
                  <>
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span style={{ color: "var(--text-primary)" }}>
                      <strong>متوفر في المخزون</strong> - {product.stockCount} قطعة متبقية
                    </span>
                  </>
                ) : (
                  <>
                    <Clock className="w-5 h-5 text-orange-500" />
                    <span style={{ color: "var(--text-primary)" }}>غير متوفر حالياً</span>
                  </>
                )}
              </div>

              {/* Key Features */}
              <div className="space-y-3">
                <h3 className="font-bold text-lg transition-colors duration-300"
                  style={{ color: "var(--text-primary)" }}>
                  المميزات الرئيسية
                </h3>
                <div className="grid grid-cols-1 gap-2">
                  {product.features.slice(0, 4).map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm transition-colors duration-300"
                        style={{ color: "var(--text-secondary)" }}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quantity and Add to Cart */}
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-4">
                    <span className="font-medium transition-colors duration-300"
                      style={{ color: "var(--text-primary)" }}>
                      الكمية:
                    </span>
                    <div className="flex items-center gap-2 border rounded-2xl transition-colors duration-300"
                      style={{ borderColor: "var(--border-primary)" }}>
                      <motion.button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="p-3 transition-colors duration-300 hover:bg-bg-secondary"
                        style={{ color: "var(--text-primary)" }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Minus className="w-4 h-4" />
                      </motion.button>
                      <span className="w-12 text-center font-bold transition-colors duration-300"
                        style={{ color: "var(--text-primary)" }}>
                        {quantity}
                      </span>
                      <motion.button
                        onClick={() => setQuantity(quantity + 1)}
                        className="p-3 transition-colors duration-300 hover:bg-bg-secondary"
                        style={{ color: "var(--text-primary)" }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Plus className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl font-bold text-lg transition-all duration-300 ${
                      product.inStock
                        ? 'text-white shadow-lg hover:shadow-xl'
                        : 'cursor-not-allowed'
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
                    <ShoppingCart className="w-5 h-5" />
                    {product.inStock ? `أضف إلى السلة - ج.م ${product.price * quantity}` : 'غير متوفر'}
                  </motion.button>
                  
                  <motion.button
                    className="px-8 py-4 rounded-2xl font-bold text-lg border transition-all duration-300"
                    style={{
                      borderColor: "var(--primary-500)",
                      color: "var(--primary-500)",
                      background: "var(--bg-card)",
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    شراء الآن
                  </motion.button>
                </div>
              </div>

              {/* Delivery Info */}
              <div className="p-6 rounded-2xl transition-colors duration-300"
                style={{ background: "var(--bg-card)", border: "var(--glass-border)" }}>
                <div className="flex items-center gap-4 mb-4">
                  <Truck className="w-6 h-6" style={{ color: "var(--primary-500)" }} />
                  <div>
                    <div className="font-bold transition-colors duration-300"
                      style={{ color: "var(--text-primary)" }}>
                      {product.delivery}
                    </div>
                    <div className="text-sm transition-colors duration-300"
                      style={{ color: "var(--text-secondary)" }}>
                      توصيل خلال {product.deliveryTime}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <RotateCcw className="w-6 h-6" style={{ color: "var(--primary-500)" }} />
                  <div>
                    <div className="font-bold transition-colors duration-300"
                      style={{ color: "var(--text-primary)" }}>
                      {product.warranty}
                    </div>
                    <div className="text-sm transition-colors duration-300"
                      style={{ color: "var(--text-secondary)" }}>
                      إرجاع مجاني خلال 14 يوم
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Details Tabs */}
      <section className="py-16 transition-colors duration-300" style={{ background: "var(--bg-primary)" }}>
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Tabs Navigation */}
          <div className="flex border-b transition-colors duration-300 mb-8" style={{ borderColor: "var(--border-primary)" }}>
            {[
              { id: "description", label: "الوصف والمواصفات" },
              { id: "features", label: "المميزات الكاملة" },
              { id: "reviews", label: `التقييمات (${product.reviewCount})` },
              { id: "shipping", label: "الشحن والتوصيل" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-bold border-b-2 transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-text-secondary hover:text-text-primary'
                }`}
                style={{
                  color: activeTab === tab.id ? "var(--primary-600)" : "var(--text-secondary)",
                  borderColor: activeTab === tab.id ? "var(--primary-500)" : "transparent",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="prose prose-lg max-w-none"
            style={{ color: "var(--text-primary)" }}
          >
            {activeTab === "description" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 style={{ color: "var(--text-primary)" }}>وصف المنتج</h3>
                  <p style={{ color: "var(--text-secondary)" }}>
                    {product.name} هو منتج مبتكر مصمم لتوفير أعلى مستويات الحماية والراحة في بيئات العمل المختلفة. 
                    تم تصنيعه باستخدام أحدث التقنيات ومواد عالية الجودة لضمان المتانة والأداء المتميز.
                  </p>
                </div>
                <div>
                  <h3 style={{ color: "var(--text-primary)" }}>المواصفات الفنية</h3>
                  <div className="space-y-3">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-2 border-b transition-colors duration-300"
                        style={{ borderColor: "var(--border-primary)" }}>
                        <span style={{ color: "var(--text-primary)" }}>{key}:</span>
                        <span style={{ color: "var(--text-secondary)" }}>{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "features" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {product.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 rounded-2xl transition-colors duration-300"
                    style={{ background: "var(--bg-card)", border: "var(--glass-border)" }}>
                    <Award className="w-6 h-6 text-primary-500 flex-shrink-0" />
                    <span style={{ color: "var(--text-primary)" }}>{feature}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-6">
                {/* Rating Summary */}
                <div className="flex items-center gap-8 p-6 rounded-2xl transition-colors duration-300"
                  style={{ background: "var(--bg-card)", border: "var(--glass-border)" }}>
                  <div className="text-center">
                    <div className="text-5xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                      {product.rating}
                    </div>
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${i < Math.floor(product.rating) ? "text-yellow-500 fill-current" : "text-gray-300"}`}
                        />
                      ))}
                    </div>
                    <div style={{ color: "var(--text-secondary)" }}>{product.reviewCount} تقييم</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 rounded-2xl transition-colors duration-300"
                    style={{ background: "var(--bg-card)", border: "var(--glass-border)" }}>
                    <Truck className="w-8 h-8 mb-4" style={{ color: "var(--primary-500)" }} />
                    <h4 style={{ color: "var(--text-primary)" }}>الشحن والتوصيل</h4>
                    <p style={{ color: "var(--text-secondary)" }}>
                      {product.delivery} - توصيل خلال {product.deliveryTime}
                    </p>
                  </div>
                  <div className="p-6 rounded-2xl transition-colors duration-300"
                    style={{ background: "var(--bg-card)", border: "var(--glass-border)" }}>
                    <RotateCcw className="w-8 h-8 mb-4" style={{ color: "var(--primary-500)" }} />
                    <h4 style={{ color: "var(--text-primary)" }}>الإرجاع والاستبدال</h4>
                    <p style={{ color: "var(--text-secondary)" }}>
                      إرجاع مجاني خلال 14 يوم من الاستلام
                    </p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 transition-colors duration-300" style={{ background: "var(--bg-primary)" }}>
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-bold transition-colors duration-300"
                style={{ color: "var(--text-primary)" }}>
                منتجات ذات صلة
              </h2>
              <motion.button
                onClick={() => navigate(`/category/${product.category}`)}
                className="flex items-center gap-2 font-bold transition-colors duration-300"
                style={{ color: "var(--primary-600)" }}
                whileHover={{ gap: 4 }}
              >
                <span>عرض الكل</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <motion.div
                  key={relatedProduct.id}
                  className="group rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer"
                  style={{
                    background: "var(--bg-card)",
                    border: "var(--glass-border)",
                  }}
                  variants={cardHover}
                  whileHover="hover"
                  onClick={() => navigate(`/product/${relatedProduct.id}`)}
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
                    <div
                      className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium text-white transition-colors duration-300"
                      style={{ background: "var(--gradient-primary)" }}
                    >
                      <Truck className="w-3 h-3" />
                      {relatedProduct.delivery}
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-5">
                    <h3
                      className="font-bold text-lg mb-2 transition-colors duration-300 group-hover:text-primary-600"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {relatedProduct.name}
                    </h3>

                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(relatedProduct.rating) ? "text-yellow-500 fill-current" : "text-gray-300"}`}
                        />
                      ))}
                      <span
                        className="text-xs transition-colors duration-300"
                        style={{ color: "var(--text-tertiary)" }}
                      >
                        ({relatedProduct.rating})
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span
                        className="text-2xl font-bold transition-colors duration-300"
                        style={{ color: "var(--primary-600)" }}
                      >
                        ج.م {relatedProduct.price}
                      </span>
                      <motion.button
                        className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all text-white shadow-md hover:shadow-lg"
                        style={{
                          background: "var(--gradient-primary)",
                        }}
                        variants={buttonHover}
                        whileHover="hover"
                        whileTap="tap"
                        onClick={(e) => {
                          e.stopPropagation();
                          // Add to cart logic here
                        }}
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Share Modal */}
      <AnimatePresence>
        {showShareModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowShareModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-2xl font-bold mb-6 text-center text-gray-900">مشاركة المنتج</h3>
              <div className="flex justify-center gap-4 mb-6">
                {[
                  { icon: Facebook, color: "bg-blue-600", label: "فيسبوك" },
                  { icon: Twitter, color: "bg-blue-400", label: "تويتر" },
                  { icon: Linkedin, color: "bg-blue-700", label: "لينكدإن" },
                  { icon: Instagram, color: "bg-pink-600", label: "إنستغرام" },
                ].map((social) => (
                  <motion.button
                    key={social.label}
                    className={`${social.color} w-12 h-12 rounded-xl text-white flex items-center justify-center`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.button>
                ))}
              </div>
              <button
                onClick={() => setShowShareModal(false)}
                className="w-full py-3 rounded-xl font-medium border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-300"
              >
                إغلاق
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageAnimation>
  );
}
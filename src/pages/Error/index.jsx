import { Link } from "react-router-dom";
import {
  Home,
  ArrowLeft,
  AlertTriangle,
  ShoppingBag,
  User,
  Phone,
  Search,
  RefreshCw,
  Zap,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ErrorPage() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  const quickLinks = [
    { path: "/", label: "الصفحة الرئيسية", icon: Home },
    { path: "/products", label: "المنتجات", icon: ShoppingBag },
    { path: "/about", label: "عن المتجر", icon: User },
    { path: "/contact", label: "اتصل بنا", icon: Phone },
  ];

  const handleGoBack = () => {
    window.history.back();
  };

  const handleRetry = () => {
    window.location.reload();
  };

  // Floating animation variants
  const floatingAnimation = {
    animate: {
      y: [0, -20, 0],
      rotate: [0, 5, 0],
    },
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    },
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 transition-colors duration-300 relative overflow-hidden"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated Gradient Orbs */}
        <motion.div
          className="absolute top-1/4 -right-10 w-72 h-72 rounded-full blur-3xl"
          style={{ background: "var(--primary-400)", opacity: 0.1 }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 -left-10 w-72 h-72 rounded-full blur-3xl"
          style={{ background: "var(--accent-gold)", opacity: 0.08 }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.08, 0.12, 0.08],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />

        {/* Floating Icons */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute opacity-5 transition-colors duration-300"
            style={{
              color: "var(--primary-500)",
              fontSize: "3rem",
              top: `${Math.random() * 100}%`,
              right: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              rotate: [0, Math.random() * 20 - 10, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5,
            }}
          >
            <ShoppingBag />
          </motion.div>
        ))}

        {/* Safety Pattern Overlay */}
        <div
          className="absolute inset-0 transition-colors duration-300"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, var(--border-primary) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
            opacity: 0.02,
          }}
        />
      </div>

      <div className="max-w-4xl w-full text-center relative z-10">
        <AnimatePresence>
          {animate && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.8,
                ease: "easeOut",
              }}
              className="space-y-8"
            >
              {/* Enhanced Error Header */}
              <div className="relative mb-12">
                {/* Main Error Number */}
                <motion.div
                  className="text-8xl sm:text-9xl lg:text-[12rem] font-black tracking-tight"
                  style={{
                    background: "var(--gradient-primary)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    opacity: 0.1,
                  }}
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                >
                  404
                </motion.div>

                {/* Animated Icon */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
                >
                  <div className="relative">
                    <div
                      className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl flex items-center justify-center shadow-2xl"
                      style={{ background: "var(--gradient-primary)" }}
                    >
                      <AlertTriangle className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
                    </div>

                    {/* Pulsing Ring */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl border-2 border-primary-500/50"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 0, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </div>
                </motion.div>
              </div>

              {/* Enhanced Content */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="space-y-6"
              >
                <h1
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight transition-colors duration-300"
                  style={{ color: "var(--text-primary)" }}
                >
                  عذراً! الصفحة غير موجودة
                </h1>

                <p
                  className="text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed transition-colors duration-300"
                  style={{ color: "var(--text-secondary)" }}
                >
                  الصفحة التي تبحث عنها غير موجودة. قد تكون تم نقلها أو حذفها.
                  يمكنك العودة إلى الصفحة الرئيسية أو استكشاف المتجر.
                </p>
              </motion.div>

              {/* Enhanced Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    asChild
                    size="lg"
                    className="font-semibold px-8 py-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group"
                    style={{
                      background: "var(--gradient-primary)",
                      color: "var(--text-on-primary)",
                    }}
                  >
                    <Link
                      to="/"
                      className="flex items-center gap-3 no-underline"
                    >
                      <Home className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      الصفحة الرئيسية
                    </Link>
                  </Button>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={handleGoBack}
                    className="font-semibold px-8 py-6 rounded-2xl border-2 transition-all duration-300 group"
                    style={{
                      borderColor: "var(--primary-500)",
                      color: "var(--primary-500)",
                    }}
                  >
                    <ArrowLeft className="w-5 h-5 ml-2 group-hover:-translate-x-1 transition-transform" />
                    العودة للخلف
                  </Button>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="ghost"
                    size="lg"
                    onClick={handleRetry}
                    className="font-semibold px-6 py-6 rounded-2xl transition-all duration-300 group"
                    style={{
                      color: "var(--text-secondary)",
                    }}
                  >
                    <RefreshCw className="w-5 h-5 ml-2 group-hover:rotate-180 transition-transform" />
                    إعادة المحاولة
                  </Button>
                </motion.div>
              </motion.div>

              {/* Enhanced Quick Links Section */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="rounded-3xl p-8 border backdrop-blur-sm"
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border-primary)",
                }}
              >
                <div className="flex items-center justify-center gap-3 mb-8">
                  <Zap
                    className="w-6 h-6"
                    style={{ color: "var(--primary-500)" }}
                  />
                  <h3
                    className="text-2xl font-bold transition-colors duration-300"
                    style={{ color: "var(--text-primary)" }}
                  >
                    روابط سريعة
                  </h3>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {quickLinks.map((link, index) => {
                    const IconComponent = link.icon;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.2 + index * 0.1 }}
                        whileHover={{ y: -5, scale: 1.02 }}
                      >
                        <Link
                          to={link.path}
                          className="group relative block p-6 rounded-2xl transition-all duration-500 overflow-hidden no-underline border"
                          style={{
                            background: "var(--bg-secondary)",
                            borderColor: "var(--border-primary)",
                          }}
                        >
                          {/* Hover Gradient */}
                          <div
                            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                            style={{
                              background: "var(--gradient-subtle)",
                            }}
                          />

                          {/* Shine Effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

                          <div className="relative z-10 flex flex-col items-center space-y-3">
                            <div
                              className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-12"
                              style={{ background: "var(--primary-100)" }}
                            >
                              <IconComponent
                                className="w-6 h-6 transition-colors duration-500"
                                style={{ color: "var(--primary-600)" }}
                              />
                            </div>
                            <span
                              className="text-sm font-semibold transition-colors duration-500 group-hover:text-primary-600"
                              style={{ color: "var(--text-primary)" }}
                            >
                              {link.label}
                            </span>
                          </div>

                          {/* Corner Accents */}
                          <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-primary-500/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100" />
                          <div className="absolute bottom-3 left-3 w-2 h-2 rounded-full bg-primary-500/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200" />
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Enhanced Search Suggestion */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
                className="rounded-2xl p-6 border backdrop-blur-sm"
                style={{
                  background: "var(--bg-glass)",
                  borderColor: "var(--border-glass)",
                }}
              >
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: "var(--primary-100)" }}
                  >
                    <Search
                      className="w-5 h-5"
                      style={{ color: "var(--primary-600)" }}
                    />
                  </div>
                  <p
                    className="font-semibold transition-colors duration-300"
                    style={{ color: "var(--text-primary)" }}
                  >
                    هل تبحث عن شيء محدد؟
                  </p>
                </div>
                <p
                  className="transition-colors duration-300"
                  style={{ color: "var(--text-secondary)" }}
                >
                  جرب استخدام شريط البحث في الأعلى أو تصفح فئات المنتجات
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

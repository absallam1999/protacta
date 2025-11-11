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
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { useEffect, useState } from "react";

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

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-bg-primary text-text-primary flex items-center justify-center p-4 sm:p-6 lg:p-8 transition-colors duration-300"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute text-primary-400 opacity-5 dark:text-primary-300"
            style={{
              top: `${15 + i * 12}%`,
              right: `${5 + i * 12}%`,
              fontSize: "4rem",
              animation: `float 8s ease-in-out ${i * 1.5}s infinite`,
            }}
          >
            <ShoppingBag />
          </div>
        ))}

        {/* Gradient Orbs */}
        <div className="absolute top-1/4 -right-10 w-72 h-72 bg-gradient-to-l from-primary-500/10 to-accent-gold/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -left-10 w-72 h-72 bg-gradient-to-r from-accent-sapphire/10 to-primary-400/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl w-full text-center relative z-10">
        <div
          className={`transition-all duration-700 ease-out ${
            animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Main Error Content */}
          <div className="relative mb-8 sm:mb-12">
            <div className="text-7xl sm:text-9xl font-extrabold text-primary-500 opacity-20 tracking-widest">
              404
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <AlertTriangle className="w-24 h-24 sm:w-32 sm:h-32 text-warning-500 animate-pulse" />
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4 sm:mb-6 leading-tight">
            عذراً! الصفحة غير موجودة
          </h1>

          <p className="text-lg sm:text-xl text-text-tertiary mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
            الصفحة التي تبحث عنها غير موجودة. قد تكون تم نقلها أو حذفها. يمكنك
            العودة إلى الصفحة الرئيسية أو استكشاف المتجر.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-12">
            <Button
              asChild
              className="bg-primary-500 hover:bg-primary-600 text-white font-semibold px-8 py-3 h-12 min-w-44 transition-all duration-300 hover:shadow-lg focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              <Link
                to="/"
                className="flex items-center justify-center gap-2 no-underline"
              >
                <Home className="w-5 h-5" />
                الصفحة الرئيسية
              </Link>
            </Button>

            <Button
              variant="outline"
              onClick={handleGoBack}
              className="border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white font-semibold px-8 py-3 h-12 min-w-44 transition-all duration-300 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              <ArrowLeft className="w-5 h-5 ml-2" />
              العودة للخلف
            </Button>

            <Button
              variant="ghost"
              onClick={handleRetry}
              className="text-text-secondary hover:text-primary-500 hover:bg-primary-50 font-semibold px-6 py-3 h-12 transition-all duration-300 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              <RefreshCw className="w-5 h-5 ml-2" />
              إعادة المحاولة
            </Button>
          </div>

          {/* Quick Links Section */}
          <div className="bg-bg-card border border-border-primary rounded-xl p-6 sm:p-8 shadow-lg backdrop-blur-sm">
            <h3 className="text-xl font-semibold text-text-primary mb-6 leading-tight">
              روابط سريعة
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {quickLinks.map((link, index) => {
                const IconComponent = link.icon;
                return (
                  <Link
                    key={index}
                    to={link.path}
                    className="group relative p-4 bg-bg-secondary rounded-lg transition-all duration-300 overflow-hidden no-underline hover:shadow-xl hover:-translate-y-1 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                  >
                    {/* Gradient overlay - make sure it's behind content */}
                    <span className="absolute inset-0 bg-gradient-to-br from-primary-500 to-primary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg z-0" />

                    {/* Content with higher z-index */}
                    <div className="relative z-10 flex flex-col items-center">
                      <IconComponent className="w-8 h-8 mb-3 text-primary-500 group-hover:text-white transition-colors duration-300" />
                      <span className="text-sm font-medium text-text-tertiary group-hover:text-white transition-colors duration-300 text-center">
                        {link.label}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Search Suggestion */}
          <div className="mt-8 p-6 bg-gradient-subtle border border-border-primary rounded-xl">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Search className="w-5 h-5 text-text-muted" />
              <p className="text-text-secondary font-medium">
                هل تبحث عن شيء محدد؟
              </p>
            </div>
            <p className="text-text-tertiary text-sm">
              جرب استخدام شريط البحث في الأعلى أو تصفح فئات المنتجات
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }

        .focus-ring:focus {
          outline: 2px solid var(--primary-500);
          outline-offset: 2px;
        }
      `}</style>
    </div>
  );
}

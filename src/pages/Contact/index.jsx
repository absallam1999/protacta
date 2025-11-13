import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import animations from "../../animations";
const { StaggerContainer, StaggerItem, cardHover, fadeInUp, buttonHover } =
  animations;
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  ArrowLeft,
  Truck,
  Users,
  Shield,
  Building2,
  MessageSquare,
  PhoneCall,
  AlertCircle,
  User,
  MessageCircle,
} from "lucide-react";

const ContactCard = ({ icon: Icon, title, details, link, linkText, delay }) => (
  <StaggerItem>
    <motion.div
      whileHover="hover"
      variants={cardHover}
      style={{
        background: "var(--bg-card)",
        border: "var(--glass-border)",
        boxShadow: "var(--shadow-md)",
      }}
      className="group relative overflow-hidden rounded-3xl p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-white/30 dark:border-gray-700/50 shadow-lg hover:shadow-2xl transition-all duration-500"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-primary-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative flex gap-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-7 h-7 text-white" />
        </div>
        <div className="flex-1">
          <h3
            className="font-bold text-lg mb-2"
            style={{ color: "var(--text-primary)" }}
          >
            {title}
          </h3>
          {details.map((d, i) => (
            <p
              key={i}
              className="text-sm text-gray-600 dark:text-gray-300 mb-1"
              style={{ direction: "ltr" }}
            >
              {d}
            </p>
          ))}
          {link ? (
            <a
              href={link}
              className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-primary-600 dark:text-primary-400 hover:gap-2 transition-all"
            >
              {linkText} <ArrowLeft className="w-4 h-4" />
            </a>
          ) : (
            <p className="mt-3 text-sm text-primary-600 dark:text-primary-400">
              {linkText}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  </StaggerItem>
);

const ModernMap = () => {
  return (
    <div className="w-full h-full rounded-2xl overflow-hidden shadow-xl border border-border-primary bg-bg-secondary">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d218352.3763120021!2d30.1295589!3d31.1306712!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f5d3a6d5d5d5d5%3A0x5d5d5d5d5d5d5d5d!2sKafr%20El-Dawar%2C%20Markaz%20Kafr%20El-Dawar%2C%20El%20Beheira%20Governorate%2C%20Egypt!5e0!3m2!1sen!2seg!4v1700000000000!5m2!1sen!2seg"
        width="100%"
        height="100%"
        style={{ border: 0, filter: "contrast(1.1) saturate(1.1)" }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="transition-all duration-500 hover:scale-105"
        title="الموقع الجغرافي لبروتاكـتا - كفر الدوار، مركز كفر الدوار، محافظة البحيرة، جمهورية مصر العربية"
        aria-label="خريطة تفاعلية توضح الموقع الدقيق لبروتاكـتا في منطقة كفر الدوار بمحافظة البحيرة"
      />
    </div>
  );
};

export default function ContactPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
    inquiryType: "general",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const contactInfo = [
    {
      icon: MapPin,
      title: "موقعنا",
      details: ["كفرالدوار, البحيرة", "مصر"],
      link: "https://maps.google.com/?q=كفرالدوار+البحيرة+مصر",
      linkText: "احصل على الاتجاهات",
    },
    {
      icon: Clock,
      title: "ساعات العمل",
      details: ["الأحد - الخميس: 9:00 - 17:00", "الجمعة - السبت: مغلق"],
      linkText: "توقيت مصر (GMT+2)",
    },
    {
      icon: Mail,
      title: "البريد الإلكتروني",
      details: ["support@protacta.com"],
      link: "mailto:support@protacta.com",
      linkText: "أرسل بريداً",
    },
    {
      icon: Phone,
      title: "الهاتف",
      details: ["+20 106 091 7992"],
      link: "tel:+201060917992",
      linkText: "اتصل الآن",
    },
  ];

  const companyStats = [
    {
      label: "منتجات أمنية",
      value: "250+",
      icon: Shield,
    },
    {
      label: "عملاء راضون",
      value: "1000+",
      icon: Users,
    },
    {
      label: "سنوات خبرة",
      value: "5+",
      suffix: " سنة",
      icon: Clock,
    },
    {
      label: "رضا العملاء",
      value: "99%",
      icon: CheckCircle,
    },
  ];

  const inquiryTypes = [
    {
      value: "general",
      label: "استفسار عام",
      icon: MessageSquare,
    },
    {
      value: "products",
      label: "المنتجات",
      icon: Shield,
    },
    {
      value: "support",
      label: "الدعم الفني",
      icon: Users,
    },
    {
      value: "partnership",
      label: "الشراكة",
      icon: Building2,
    },
    {
      value: "wholesale",
      label: "البيع بالجملة",
      icon: Truck,
    },
    {
      value: "other",
      label: "أخرى",
      icon: MessageCircle,
    },
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      // Validation
      if (!formData.name?.trim()) throw new Error("يرجى إدخال الاسم");
      if (!formData.email?.trim())
        throw new Error("يرجى إدخال البريد الإلكتروني");
      if (!formData.subject?.trim()) throw new Error("يرجى إدخال الموضوع");
      if (!formData.message?.trim()) throw new Error("يرجى إدخال الرسالة");

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        throw new Error("يرجى إدخال بريد إلكتروني صحيح");
      }

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Show success after a short delay
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({
          name: "",
          email: "",
          company: "",
          subject: "",
          message: "",
          inquiryType: "general",
        });
        setTimeout(() => setIsSubmitted(false), 5000);
      }, 1000);
    } catch (error) {
      console.error("Submission error:", error);
      setIsSubmitting(false);
      setError(
        error.message || "فشل في إرسال الرسالة. يرجى المحاولة مرة أخرى.",
      );
    }
  };

  // Error state component
  if (error) {
    return (
      <div
        className="min-h-screen flex items-center justify-center p-6 transition-colors duration-300"
        style={{
          background: "var(--bg-primary)",
        }}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
          className="max-w-md w-full"
        >
          <div
            className="rounded-2xl p-8 shadow-lg text-center transition-colors duration-300"
            style={{
              background: "var(--bg-card)",
              border: "var(--glass-border)",
              boxShadow: "var(--shadow-xl)",
            }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center"
              style={{
                background: "var(--error-100)",
              }}
            >
              <AlertCircle className="w-10 h-10 text-error-600" />
            </motion.div>
            <h2 className="text-3xl font-bold mb-4 text-error-600">
              فشل الإرسال
            </h2>
            <p className="mb-4 leading-relaxed text-error-700">{error}</p>
            <p className="mb-6 text-sm text-error-600">
              يمكنك أيضًا التواصل معنا مباشرة على info@protacta.com
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setError("")}
                className="flex-1 px-6 py-3 rounded-xl font-semibold transition-all duration-300"
                style={{
                  background: "var(--bg-glass)",
                  border: "var(--glass-border)",
                  color: "var(--text-primary)",
                }}
              >
                حاول مرة أخرى
              </button>
              <button
                onClick={() => navigate("/")}
                className="flex-1 px-6 py-3 rounded-xl font-semibold text-white transition-all duration-300"
                style={{
                  background: "var(--gradient-primary)",
                  boxShadow: "var(--shadow-glow)",
                }}
              >
                العودة للرئيسية
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div
        className="min-h-screen flex items-center justify-center p-6 transition-colors duration-300"
        style={{
          background: "var(--bg-primary)",
        }}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
          className="max-w-md w-full"
        >
          <div
            className="rounded-2xl p-8 shadow-lg text-center transition-colors duration-300"
            style={{
              background: "var(--bg-card)",
              border: "var(--glass-border)",
              boxShadow: "var(--shadow-xl)",
            }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center"
              style={{
                background: "var(--gradient-primary)",
              }}
            >
              <CheckCircle className="w-10 h-10 text-white" />
            </motion.div>
            <h2
              className="text-3xl font-bold mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              تم الإرسال!
            </h2>
            <p
              className="mb-8 leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              شكراً لتواصلك معنا. سنرد عليك خلال 24 ساعة.
            </p>
            <button
              onClick={() => navigate("/")}
              className="w-full px-6 py-3 rounded-xl font-semibold text-white transition-all duration-300"
              style={{
                background: "var(--gradient-primary)",
                boxShadow: "var(--shadow-glow)",
              }}
            >
              العودة للرئيسية
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{
        background: "var(--bg-primary)",
        color: "var(--text-primary)",
      }}
    >
      {/* Hero Section */}
      <section
        className="relative py-24 lg:py-32 overflow-hidden transition-colors duration-300"
        style={{
          background: "var(--bg-primary)",
          color: "var(--text-primary)",
        }}
      >
        {/* Gradient Background */}
        <div
          className="absolute inset-0 transition-colors duration-300"
          style={{
            background: "var(--gradient-subtle)",
          }}
        />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 transition-colors duration-300"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, var(--border-primary) 1px, transparent 0)`,
            backgroundSize: "32px 32px",
            opacity: 0.1,
          }}
        />

        {/* Floating Animated Icons */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[
            {
              Icon: Shield,
              size: 48,
              x: "10%",
              y: "15%",
              delay: 0,
              duration: 20,
            },
            {
              Icon: PhoneCall,
              size: 42,
              x: "85%",
              y: "25%",
              delay: 1.5,
              duration: 22,
            },
            {
              Icon: MessageCircle,
              size: 36,
              x: "15%",
              y: "60%",
              delay: 0.8,
              duration: 24,
            },
            {
              Icon: Mail,
              size: 44,
              x: "80%",
              y: "75%",
              delay: 2,
              duration: 18,
            },
            {
              Icon: MapPin,
              size: 40,
              x: "45%",
              y: "10%",
              delay: 0.3,
              duration: 26,
            },
            {
              Icon: Users,
              size: 38,
              x: "25%",
              y: "85%",
              delay: 1.2,
              duration: 21,
            },
            {
              Icon: Clock,
              size: 34,
              x: "65%",
              y: "45%",
              delay: 0.6,
              duration: 23,
            },
            {
              Icon: CheckCircle,
              size: 32,
              x: "90%",
              y: "55%",
              delay: 1.8,
              duration: 19,
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="absolute transition-colors duration-300"
              style={{
                left: item.x,
                top: "-100px",
                color: "var(--primary-400)",
                opacity: 0.15,
              }}
              initial={{
                y: -100,
                rotate: 0,
                scale: 0.8,
              }}
              animate={{
                y: "120vh",
                rotate: 360,
                scale: [0.8, 1.1, 0.8],
              }}
              transition={{
                duration: item.duration,
                repeat: Infinity,
                delay: item.delay,
                ease: "linear",
                rotate: {
                  duration: item.duration * 0.5,
                  repeat: Infinity,
                  ease: "linear",
                },
                scale: {
                  duration: item.duration * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
              whileHover={{
                scale: 1.5,
                opacity: 0.3,
                color: "var(--accent-gold)",
                transition: { duration: 0.3 },
              }}
            >
              <item.Icon size={item.size} />
            </motion.div>
          ))}

          {/* Additional Floating Shapes */}
          {[
            { size: 12, x: "30%", y: "40%", delay: 0.4, duration: 15 },
            { size: 8, x: "70%", y: "20%", delay: 1.1, duration: 18 },
            { size: 16, x: "20%", y: "30%", delay: 0.7, duration: 22 },
            { size: 6, x: "60%", y: "80%", delay: 1.6, duration: 17 },
            { size: 14, x: "40%", y: "65%", delay: 0.9, duration: 20 },
          ].map((shape, i) => (
            <motion.div
              key={`shape-${i}`}
              className="absolute rounded-full transition-colors duration-300"
              style={{
                left: shape.x,
                top: "-50px",
                width: shape.size,
                height: shape.size,
                background: "var(--primary-300)",
                opacity: 0.1,
              }}
              initial={{ y: -50, x: 0 }}
              animate={{
                y: "110vh",
                x: [0, 20, -20, 0],
              }}
              transition={{
                duration: shape.duration,
                repeat: Infinity,
                delay: shape.delay,
                ease: "easeInOut",
                x: {
                  duration: shape.duration * 0.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
            />
          ))}

          {/* Animated Gradient Orbs */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full blur-3xl transition-colors duration-300"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.15, 0.1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              background: "var(--primary-500)",
              opacity: 0.1,
            }}
          />
          <motion.div
            className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full blur-2xl transition-colors duration-300"
            animate={{
              scale: [1.2, 1, 1.2],
              x: [0, 20, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              background: "var(--accent-gold)",
              opacity: 0.08,
            }}
          />
        </div>

        {/* Content Section */}
        <section className="relative z-10 text-center">
          {/* Badge */}
          <motion.div {...fadeInUp} className="mb-10 flex justify-center">
            <div
              className="px-6 py-2.5 text-sm font-semibold rounded-full border shadow-sm flex items-center gap-2 transition-colors duration-300"
              style={{
                background: "var(--primary-50)",
                color: "var(--primary-700)",
                borderColor: "var(--primary-200)",
              }}
            >
              <PhoneCall className="w-4 h-4" />
              تواصل معنا الآن
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-8 leading-tight transition-colors duration-300"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ color: "var(--text-primary)" }}
          >
            <motion.span
              className="block transition-colors duration-300"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
            >
              نحن هنا
            </motion.span>
            <motion.span
              className="block transition-colors duration-300"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 0.4,
                duration: 0.8,
                type: "spring",
                stiffness: 120,
              }}
              style={{
                background: "var(--gradient-primary)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              لدعم سلامتك
            </motion.span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            {...fadeInUp}
            transition={{ delay: 0.6 }}
            className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-10 transition-colors duration-300"
            style={{ color: "var(--text-secondary)" }}
          >
            استفسر عن المنتجات، اطلب عرض أسعار مخصص، أو شاركنا احتياجاتك –
            فريقنا المتخصص جاهز لتقديم حلول
            <span
              className="font-semibold transition-colors duration-300"
              style={{ color: "var(--primary-600)" }}
            >
              {" "}
              أمنية فورية وموثوقة
            </span>
            .
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <motion.div
              whileHover="hover"
              whileTap="tap"
              variants={buttonHover}
            >
              <button
                className="group relative overflow-hidden px-6 py-4 text-sm font-semibold rounded-2xl flex items-center gap-3 transition-all duration-300"
                style={{
                  background: "var(--gradient-primary)",
                  color: "var(--text-on-primary)",
                  boxShadow: "var(--shadow-lg)",
                }}
              >
                {/* Button Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                أرسل استفسارك
              </button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <button
                className="px-6 py-4 text-lg text-sm font-semibold rounded-2xl border-2 flex items-center gap-2 transition-all duration-300 backdrop-blur-sm"
                style={{
                  borderColor: "var(--primary-500)",
                  color: "var(--primary-600)",
                  background: "var(--bg-glass)",
                }}
              >
                <Phone className="w-4 h-4" />
                اتصل مباشرة
              </button>
            </motion.div>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            className="mt-16 flex flex-wrap justify-center gap-8 text-sm transition-colors duration-300"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1 }}
            style={{ color: "var(--text-tertiary)" }}
          >
            <div className="flex items-center gap-2 transition-colors duration-300">
              <CheckCircle
                className="w-5 h-5 transition-colors duration-300"
                style={{ color: "var(--success-500)" }}
              />
              رد خلال 24 ساعة
            </div>
            <div className="flex items-center gap-2 transition-colors duration-300">
              <Users
                className="w-5 h-5 transition-colors duration-300"
                style={{ color: "var(--primary-500)" }}
              />
              أكثر من 1000 عميل
            </div>
            <div className="flex items-center gap-2 transition-colors duration-300">
              <Shield
                className="w-5 h-5 transition-colors duration-300"
                style={{ color: "var(--primary-600)" }}
              />
              ضمان الجودة
            </div>
          </motion.div>
        </section>
      </section>
      {/* Contact Information & Map */}
      <section className="p-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {/* Contact Cards */}
            <div className="lg:col-span-2">
              <StaggerContainer className="grid md:grid-cols-2 gap-6">
                {contactInfo.map((c, i) => (
                  <ContactCard key={i} {...c} delay={i * 0.1} />
                ))}
              </StaggerContainer>
            </div>

            {/* Map Section */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <div
                className="rounded-2xl p-6 transition-all duration-300"
                style={{
                  background: "var(--bg-card)",
                  border: "var(--glass-border)",
                  boxShadow: "var(--shadow-md)",
                }}
              >
                <h3
                  className="text-xl font-bold mb-4 flex items-center gap-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  <MapPin
                    className="w-5 h-5"
                    style={{ color: "var(--primary-500)" }}
                  />
                  موقعنا
                </h3>
                <div
                  className="aspect-square rounded-xl overflow-hidden"
                  style={{
                    background: "var(--bg-secondary)",
                    width: "100%",
                    maxHeight: "250px",
                  }}
                >
                  <ModernMap />
                </div>
                <p
                  className="text-sm mt-4 text-center"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  كفرالدوار، البحيرة، مصر
                </p>
              </div>
            </motion.div>
          </div>

          {/* Company Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-12"
          >
            <div
              className="rounded-2xl p-8 text-white shadow-lg"
              style={{
                background: "var(--gradient-luxury)",
              }}
            >
              <h3 className="text-2xl text-white font-bold mb-8 flex items-center gap-3 justify-center">
                <Shield className="w-6 h-6 text-white" />
                إحصائيات بروتاكـتا
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {companyStats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                      className="text-center p-4 rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/15 transition-all duration-300"
                    >
                      <div className="flex justify-center items-center w-10 h-10 mx-auto mb-2 rounded-full bg-white/20">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="text-2xl font-bold text-white mb-1">
                        {stat.value}
                        {stat.suffix}
                      </div>
                      <div className="text-sm text-white/90">{stat.label}</div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div
              className="rounded-2xl p-8 transition-all duration-300"
              style={{
                background: "var(--bg-card)",
                border: "var(--glass-border)",
                boxShadow: "var(--shadow-xl)",
              }}
            >
              <div className="text-center mb-10">
                <h2
                  className="text-3xl font-bold mb-3"
                  style={{ color: "var(--text-primary)" }}
                >
                  أرسل لنا رسالة
                </h2>
                <p
                  className="text-lg max-w-2xl mx-auto"
                  style={{ color: "var(--text-secondary)" }}
                >
                  املأ النموذج أدناه وسنرد عليك خلال 24 ساعة
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="max-w-4xl mx-auto space-y-8"
              >
                {/* Inquiry Type Selection */}
                <div>
                  <label
                    className="block text-lg font-semibold mb-4 text-center"
                    style={{ color: "var(--text-primary)" }}
                  >
                    كيف يمكننا مساعدتك؟
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                    {inquiryTypes.map((type) => {
                      const Icon = type.icon;
                      return (
                        <label
                          key={type.value}
                          className="relative flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 group"
                          style={{
                            background:
                              formData.inquiryType === type.value
                                ? "var(--primary-50)"
                                : "var(--bg-glass)",
                            borderColor:
                              formData.inquiryType === type.value
                                ? "var(--primary-500)"
                                : "var(--border-primary)",
                            backdropFilter: "var(--backdrop-blur)",
                          }}
                        >
                          <input
                            type="radio"
                            name="inquiryType"
                            value={type.value}
                            checked={formData.inquiryType === type.value}
                            onChange={handleChange}
                            className="sr-only"
                          />

                          <div
                            className="mb-2 transition-all duration-300"
                            style={{
                              color:
                                formData.inquiryType === type.value
                                  ? "var(--primary-500)"
                                  : "var(--text-tertiary)",
                            }}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <span
                            className="text-xs font-medium text-center transition-colors"
                            style={{
                              color:
                                formData.inquiryType === type.value
                                  ? "var(--primary-700)"
                                  : "var(--text-primary)",
                            }}
                          >
                            {type.label}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold mb-2"
                      style={{ color: "var(--text-primary)" }}
                    >
                      الاسم الكامل <span className="text-error-500">*</span>
                    </label>
                    <div className="relative group">
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full pl-12 pr-4 py-3 rounded-xl transition-all duration-300 backdrop-blur-sm group-hover:shadow-md"
                        style={{
                          background: "var(--bg-glass)",
                          border: "var(--glass-border)",
                          color: "var(--text-primary)",
                        }}
                        placeholder="أحمد محمد"
                      />
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-tertiary group-hover:text-primary-500 transition-colors" />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold mb-2"
                      style={{ color: "var(--text-primary)" }}
                    >
                      البريد الإلكتروني{" "}
                      <span className="text-error-500">*</span>
                    </label>
                    <div className="relative group">
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full pl-12 pr-4 py-3 rounded-xl transition-all duration-300 backdrop-blur-sm group-hover:shadow-md"
                        style={{
                          background: "var(--bg-glass)",
                          border: "var(--glass-border)",
                          color: "var(--text-primary)",
                        }}
                        placeholder="ahmed@example.com"
                      />
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-tertiary group-hover:text-primary-500 transition-colors" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="company"
                      className="block text-sm font-semibold mb-2"
                      style={{ color: "var(--text-primary)" }}
                    >
                      الشركة / المؤسسة
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl transition-all duration-300 backdrop-blur-sm hover:shadow-md"
                      style={{
                        background: "var(--bg-glass)",
                        border: "var(--glass-border)",
                        color: "var(--text-primary)",
                      }}
                      placeholder="اسم الشركة"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-semibold mb-2"
                      style={{ color: "var(--text-primary)" }}
                    >
                      الموضوع <span className="text-error-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl transition-all duration-300 backdrop-blur-sm hover:shadow-md"
                      style={{
                        background: "var(--bg-glass)",
                        border: "var(--glass-border)",
                        color: "var(--text-primary)",
                      }}
                      placeholder="كيف يمكننا مساعدتك؟"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold mb-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    الرسالة <span className="text-error-500">*</span>
                  </label>
                  <div className="relative group">
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3 rounded-xl transition-all duration-300 backdrop-blur-sm group-hover:shadow-md resize-none"
                      style={{
                        background: "var(--bg-glass)",
                        border: "var(--glass-border)",
                        color: "var(--text-primary)",
                      }}
                      placeholder="أخبرنا عن متطلباتك، أسئلتك، أو كيف يمكننا مساعدتك في توفير حلول أمنية متكاملة..."
                    />
                    <MessageCircle className="absolute left-4 top-4 w-5 h-5 text-text-tertiary group-hover:text-primary-500 transition-colors" />
                  </div>
                </div>

                <motion.div
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="flex justify-center"
                >
                  <button
                    type="submit"
                    className="w-full md:w-auto min-w-[200px] px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2"
                    style={{
                      background: "var(--gradient-primary)",
                      color: "var(--text-on-primary)",
                      boxShadow: "var(--shadow-glow)",
                    }}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        جاري الإرسال...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        أرسل الرسالة
                      </>
                    )}
                  </button>
                </motion.div>

                <p
                  className="text-xs text-center"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  بمجرد إرسال هذا النموذج، فإنك توافق على
                  <a
                    href="/privacy"
                    className="hover:underline mx-1"
                    style={{ color: "var(--primary-500)" }}
                  >
                    &nbsp;سياسة الخصوصية
                  </a>
                  و
                  <a
                    href="/terms"
                    className="hover:underline mx-1"
                    style={{ color: "var(--primary-500)" }}
                  >
                    شروط الخدمة&nbsp;
                  </a>
                  الخاصة بنا.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-16 px-6"
        style={{
          background: "var(--gradient-primary)",
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            مستعد لتحسين أمنك؟
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-primary-100 mb-8 leading-relaxed"
          >
            انضم إلى آلاف العملاء الذين يثقون في بروتاكـتا لتوفير حلول أمنية
            متكاملة وعالية الجودة.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.a href="/products">
              <button className="px-8 py-3 rounded-xl font-semibold transition-all duration-300 bg-white text-primary-600 hover:bg-primary-50 group">
                عرض المنتجات
              </button>
            </motion.a>
            <motion.a href="/categories">
              <button className="px-8 py-3 rounded-xl font-semibold transition-all duration-300 border-2 border-white text-white hover:bg-white/20">
                تصفح الفئات
              </button>
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

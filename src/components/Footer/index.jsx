import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  Shield,
  Award,
  Truck,
  HeadphonesIcon,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";
import {
  StaggerContainer,
  StaggerItem,
  fadeInScale,
  buttonHover,
  iconHover,
  navItemHover,
  itemVariants,
  containerVariants,
} from "../../animations";

const currentYear = new Date().getFullYear();

export default function Footer() {
  const features = [
    {
      icon: Shield,
      title: "جودة مضمونة",
      description: "منتجاتنا تخضع لأعلى معايير الجودة والسلامة",
    },
    {
      icon: Award,
      title: "شهادات معتمدة",
      description: "جميع المنتجات معتمدة من هيئات السلامة العالمية",
    },
    {
      icon: Truck,
      title: "شحن سريع",
      description: "توصيل سريع لجميع أنحاء مصر خلال 2-3 أيام",
    },
    {
      icon: HeadphonesIcon,
      title: "دعم فني",
      description: "فريق دعم فني متاح على مدار الساعة",
    },
  ];

  const quickLinks = [
    { label: "الرئيسية", href: "/" },
    { label: "المدونة", href: "/blog" },
    { label: "العروض", href: "/sales" },
    { label: "اتصل بنا", href: "/contact" },
  ];

  const categories = [
    "خوذات السلامة",
    "نظارات الحماية",
    "قفازات العمل",
    "أحذية السلامة",
    "معدات الإطفاء",
    "صناديق الإسعافات",
    "ملابس عالية الوضوح",
    "معدات التنفس",
  ];

  const socialLinks = [
    {
      icon: Facebook,
      href: "#",
      label: "فيسبوك",
    },
    {
      icon: Twitter,
      href: "#",
      label: "تويتر",
    },
    {
      icon: Instagram,
      href: "#",
      label: "انستجرام",
    },
    {
      icon: Linkedin,
      href: "#",
      label: "لينكد إن",
    },
    {
      icon: Youtube,
      href: "#",
      label: "يوتيوب",
    },
  ];

  const legalLinks = [
    { label: "سياسة الخصوصية", href: "/privacy" },
    { label: "شروط الخدمة", href: "/terms" },
    { label: "سياسة الإرجاع", href: "/returns" },
    { label: "الأسئلة الشائعة", href: "/faqs" },
  ];

  return (
    <motion.footer
      className="relative overflow-hidden transition-colors duration-300"
      style={{
        background: "var(--bg-primary)",
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={containerVariants}
    >
      {/* Background Gradient */}
      <div
        className="absolute inset-0 transition-colors duration-300"
        style={{
          background: "var(--gradient-subtle)",
        }}
      />

      {/* Features Strip */}
      <motion.div
        className="relative transition-colors duration-300"
        style={{
          borderBottom: "var(--glass-border)",
        }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 py-8">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <StaggerItem key={index}>
                <motion.div
                  className="flex items-center space-x-4 space-x-reverse p-4 rounded-2xl group cursor-pointer transition-colors duration-300"
                  whileHover="hover"
                  whileTap="tap"
                  variants={navItemHover}
                  style={{
                    background: "var(--bg-glass)",
                    backdropFilter: "var(--backdrop-blur)",
                    border: "var(--glass-border)",
                  }}
                >
                  <motion.div
                    className="flex items-center justify-center w-12 h-12 rounded-xl transition-colors duration-300"
                    style={{
                      background: "var(--gradient-primary)",
                    }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <feature.icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <div className="flex-1">
                    <h4
                      className="font-bold transition-colors duration-300 group-hover:text-primary-500"
                      style={{
                        color: "var(--text-primary)",
                      }}
                    >
                      {feature.title}
                    </h4>
                    <p
                      className="text-sm mt-1 transition-colors duration-300"
                      style={{
                        color: "var(--text-tertiary)",
                      }}
                    >
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </motion.div>

      {/* Main Footer Content */}
      <div className="relative container mx-auto px-4 py-16 md:py-20">
        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-5 gap-10 lg:gap-14">
          {/* Brand & Description */}
          <StaggerItem className="xl:col-span-2">
            <motion.div variants={fadeInScale} className="space-y-6">
              {/* Logo */}
              <motion.div
                className="flex items-center space-x-3 space-x-reverse transition-colors duration-300"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <motion.a href="/">
                  <div className="relative w-12 h-12 rounded-2xl overflow-hidden">
                    <motion.img
                      src="/logo.png"
                      alt="بروتاكـتا"
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    />
                    <motion.div
                      className="absolute inset-0 transition-colors duration-300"
                      style={{
                        background: "var(--bg-glass)",
                      }}
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                  <div>
                    <h3
                      className="text-3xl font-bold transition-colors duration-300"
                      style={{
                        background: "var(--gradient-primary)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        color: "transparent",
                      }}
                    >
                      بروتاكـتا
                    </h3>
                    <p
                      className="text-sm mt-1 transition-colors duration-300"
                      style={{
                        color: "var(--text-tertiary)",
                      }}
                    >
                      السلامة أولاً
                    </p>
                  </div>
                </motion.a>
              </motion.div>

              {/* Description */}
              <motion.p
                className="leading-relaxed text-lg max-w-md transition-colors duration-300"
                style={{
                  color: "var(--text-secondary)",
                }}
                variants={itemVariants}
              >
                شريكك الموثوق في توفير معدات السلامة المهنية عالية الجودة. نلتزم
                بحماية العاملين في مختلف المجالات بأفضل الحلول الأمنية.
              </motion.p>

              {/* Social Links */}
              <motion.div
                className="flex space-x-3 space-x-reverse"
                variants={itemVariants}
              >
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="group p-3 rounded-xl transition-all duration-300"
                    variants={iconHover}
                    whileHover="hover"
                    whileTap="tap"
                    style={{
                      background: "var(--bg-glass)",
                      backdropFilter: "var(--backdrop-blur)",
                      border: "var(--glass-border)",
                    }}
                  >
                    <social.icon
                      className="w-5 h-5 transition-colors duration-300 group-hover:text-primary-500"
                      style={{
                        color: "var(--text-secondary)",
                      }}
                    />
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>
          </StaggerItem>

          {/* Quick Links */}
          <StaggerItem>
            <motion.div variants={fadeInScale} className="space-y-6">
              <h4
                className="text-xl font-bold flex items-center space-x-3 space-x-reverse transition-colors duration-300"
                style={{
                  color: "var(--text-primary)",
                }}
              >
                <div
                  className="w-1 h-8 rounded-full transition-colors duration-300"
                  style={{
                    background: "var(--gradient-primary)",
                  }}
                />
                <span>روابط سريعة</span>
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <motion.li key={index} variants={itemVariants}>
                    <motion.a
                      href={link.href}
                      className="flex items-center space-x-3 space-x-reverse transition-all duration-300 group py-2"
                      variants={navItemHover}
                      whileHover="hover"
                      style={{
                        color: "var(--text-secondary)",
                      }}
                    >
                      <motion.div
                        className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{
                          color: "var(--primary-500)",
                        }}
                        whileHover={{ x: -4 }}
                      >
                        <svg fill="currentColor" viewBox="0 0 24 24">
                          <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                        </svg>
                      </motion.div>
                      <span className="font-medium group-hover:text-primary-500 transition-colors duration-300">
                        {link.label}
                      </span>
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </StaggerItem>

          {/* Categories */}
          <StaggerItem>
            <motion.div variants={fadeInScale} className="space-y-6">
              <h4
                className="text-xl font-bold flex items-center space-x-3 space-x-reverse transition-colors duration-300"
                style={{
                  color: "var(--text-primary)",
                }}
              >
                <div
                  className="w-1 h-8 rounded-full transition-colors duration-300"
                  style={{
                    background: "var(--gradient-primary)",
                  }}
                />
                <span>فئات المنتجات</span>
              </h4>
              <ul className="space-y-3">
                {categories.map((category, index) => (
                  <motion.li key={index} variants={itemVariants}>
                    <motion.a
                      href={`/categories?filter=${category}`}
                      className="flex items-center space-x-3 space-x-reverse transition-all duration-300 group py-2"
                      whileHover={{ x: 6 }}
                      style={{
                        color: "var(--text-secondary)",
                      }}
                    >
                      <motion.div
                        className="w-5 h-5 transition-colors duration-300"
                        style={{
                          color: "var(--accent-gold)",
                        }}
                        whileHover={{ scale: 1.2, rotate: 15 }}
                      >
                        <svg
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </motion.div>
                      <span className="font-medium group-hover:text-accent-gold transition-colors duration-300">
                        {category}
                      </span>
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </StaggerItem>

          {/* Contact & Newsletter */}
          <StaggerItem>
            <motion.div variants={fadeInScale} className="space-y-8">
              <h4
                className="text-xl font-bold flex items-center space-x-3 space-x-reverse transition-colors duration-300"
                style={{
                  color: "var(--text-primary)",
                }}
              >
                <div
                  className="w-1 h-8 rounded-full transition-colors duration-300"
                  style={{
                    background: "var(--gradient-primary)",
                  }}
                />
                <span>تواصل معنا</span>
              </h4>

              <div className="space-y-4">
                {/* Address */}
                <motion.div
                  className="flex space-x-4 space-x-reverse group transition-colors duration-300"
                  whileHover={{ x: 6 }}
                  variants={itemVariants}
                >
                  <div
                    className="flex items-center justify-center w-12 h-12 rounded-xl transition-colors duration-300"
                    style={{
                      background: "var(--bg-glass)",
                      backdropFilter: "var(--backdrop-blur)",
                    }}
                  >
                    <MapPin
                      className="w-5 h-5 transition-colors duration-300"
                      style={{
                        color: "var(--primary-500)",
                      }}
                    />
                  </div>
                  <div>
                    <p
                      className="font-medium transition-colors duration-300"
                      style={{
                        color: "var(--text-primary)",
                      }}
                    >
                      العنوان
                    </p>
                    <p
                      className="text-sm mt-1 transition-colors duration-300"
                      style={{
                        color: "var(--text-tertiary)",
                      }}
                    >
                      كفر الدوار
                      <br />
                      محافظة البحيرة، مصر
                    </p>
                  </div>
                </motion.div>

                {/* Phone */}
                <motion.div
                  className="flex space-x-4 space-x-reverse group transition-colors duration-300"
                  whileHover={{ x: 6 }}
                  variants={itemVariants}
                >
                  <div
                    className="flex items-center justify-center w-12 h-12 rounded-xl transition-colors duration-300"
                    style={{
                      background: "var(--bg-glass)",
                      backdropFilter: "var(--backdrop-blur)",
                    }}
                  >
                    <Phone
                      className="w-5 h-5 transition-colors duration-300"
                      style={{
                        color: "var(--primary-500)",
                      }}
                    />
                  </div>
                  <div>
                    <p
                      className="font-medium transition-colors duration-300"
                      style={{
                        color: "var(--text-primary)",
                      }}
                    >
                      الهاتف
                    </p>
                    <p
                      className="text-sm mt-1 transition-colors duration-300"
                      style={{
                        color: "var(--text-tertiary)",
                      }}
                      dir="ltr"
                    >
                      +20 106 091 7992
                    </p>
                  </div>
                </motion.div>

                {/* Email */}
                <motion.div
                  className="flex space-x-4 space-x-reverse group transition-colors duration-300"
                  whileHover={{ x: 6 }}
                  variants={itemVariants}
                >
                  <div
                    className="flex items-center justify-center w-12 h-12 rounded-xl transition-colors duration-300"
                    style={{
                      background: "var(--bg-glass)",
                      backdropFilter: "var(--backdrop-blur)",
                    }}
                  >
                    <Mail
                      className="w-5 h-5 transition-colors duration-300"
                      style={{
                        color: "var(--primary-500)",
                      }}
                    />
                  </div>
                  <div>
                    <p
                      className="font-medium transition-colors duration-300"
                      style={{
                        color: "var(--text-primary)",
                      }}
                    >
                      البريد الإلكتروني
                    </p>
                    <p
                      className="text-sm mt-1 transition-colors duration-300"
                      style={{
                        color: "var(--text-tertiary)",
                      }}
                    >
                      support@protacta.com
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Newsletter */}
              <motion.div
                className="pt-6 transition-colors duration-300"
                style={{
                  borderTop: "var(--glass-border)",
                }}
                variants={itemVariants}
              >
                <h5
                  className="font-bold mb-4 transition-colors duration-300"
                  style={{
                    color: "var(--text-primary)",
                  }}
                >
                  النشرة البريدية
                </h5>
                <p
                  className="text-sm mb-4 transition-colors duration-300"
                  style={{
                    color: "var(--text-tertiary)",
                  }}
                >
                  اشترك لتصلك آخر العروض والمنتجات الجديدة
                </p>
                <form className="space-y-3">
                  <motion.input
                    type="email"
                    placeholder="بريدك الإلكتروني"
                    className="w-full px-4 py-3 rounded-xl transition-all duration-300"
                    whileFocus={{ scale: 1.02 }}
                    style={{
                      background: "var(--bg-glass)",
                      backdropFilter: "var(--backdrop-blur)",
                      border: "var(--glass-border)",
                      color: "var(--text-primary)",
                    }}
                  />
                  <motion.button
                    type="submit"
                    className="w-full flex items-center justify-center space-x-2 space-x-reverse py-3 px-6 rounded-xl font-bold text-white transition-all duration-300"
                    variants={buttonHover}
                    whileHover="hover"
                    whileTap="tap"
                    style={{
                      background: "var(--gradient-primary)",
                      boxShadow: "var(--shadow-glow)",
                    }}
                  >
                    <span>اشتراك</span>
                    <Send className="w-4 h-4" />
                  </motion.button>
                </form>
              </motion.div>
            </motion.div>
          </StaggerItem>
        </StaggerContainer>
      </div>

      {/* Bottom Bar */}
      <motion.div
        className="relative transition-colors duration-300"
        style={{
          background: "var(--bg-primary)",
          borderTop: "var(--glass-border)",
        }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            {/* Left side - Copyright */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <p
                className="text-center lg:text-right transition-colors duration-300"
                style={{
                  color: "var(--text-primary)",
                }}
              >
                © {currentYear}{" "}
                <span
                  className="font-bold transition-colors duration-300"
                  style={{
                    color: "var(--primary-500)",
                  }}
                >
                  بروتاكـتا
                </span>
                . جميع الحقوق محفوظة.
              </p>
            </motion.div>

            {/* Right side - Legal links */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="flex flex-wrap justify-center gap-6">
                {legalLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.href}
                    className="text-sm font-medium transition-colors duration-300 hover:text-primary-500"
                    style={{
                      color: "var(--text-secondary)",
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.footer>
  );
}

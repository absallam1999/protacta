import { motion } from 'framer-motion';
import {
  StaggerContainer,
  StaggerItem,
  fadeInScale,
  buttonHover,
  iconHover,
  navItemHover,
  itemVariants,
  containerVariants,
} from '../../animations';

const currentYear = new Date().getFullYear();

const getTheme = () => {
  return document.documentElement.getAttribute('data-theme') || 'light';
};

export default function Footer() {
  const theme = getTheme();

  const socialLinks = [
    { href: '#', label: 'تويتر', path: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z' },
    { href: '#', label: 'فيسبوك', path: 'M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54v-2.891h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562v1.875h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z' },
    { href: '#', label: 'انستجرام', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z' },
    { href: '#', label: 'لينكد إن', path: 'M19.959 0H4.041C1.811 0 .041 1.77.041 3.959v15.918C.041 22.13 1.811 24 4.041 24h15.918C22.189 24 24 22.13 24 19.959V3.959C24 1.77 22.189 0 19.959 0zM8.289 20.477H5.477V9.57h2.812v10.907zM6.883 8.358c-.9 0-1.63-.73-1.63-1.63 0-.9.73-1.63 1.63-1.63.9 0 1.63.73 1.63 1.63 0 .9-.73 1.63-1.63 1.63zm13.594 12.119h-2.812v-5.977c0-1.424-.025-3.254-1.982-3.254-1.984 0-2.289 1.55-2.289 3.154v6.077h-2.812V9.57h2.695v1.49h.039c.375-.71 1.29-1.46 2.654-1.46 2.842 0 3.37 1.87 3.37 4.302v4.975z' },
  ];

  const quickLinks = [
    { label: 'الرئيسية', href: '/' },
    { label: 'المنتجات', href: '/products' },
    { label: 'الفئات', href: '/categories' },
    { label: 'عن المتجر', href: '/about' },
    { label: 'اتصل بنا', href: '/contact' },
  ];

  const categories = [
    'خوذات السلامة',
    'نظارات الحماية',
    'قفازات العمل',
    'أحذية السلامة',
    'معدات الإطفاء',
    'صناديق الإسعافات',
    'ملابس عالية الوضوح',
    'معدات التنفس',
  ];

  const legalLinks = [
    { label: 'مركز المساعدة', href: '/help' },
    { label: 'سياسة الخصوصية', href: '/privacy' },
    { label: 'شروط الخدمة', href: '/terms' },
    { label: 'سياسة الكوكيز', href: '/cookies' },
  ];

  const paymentMethods = [
    { name: 'فيزا', color: 'from-blue-600 to-blue-800' },
    { name: 'ماستركارد', color: 'from-blue-600 to-blue-800' },
    { name: 'المحافظ الألكترونية', color: 'from-blue-600 to-blue-800' }
  ];

  return (
    <motion.footer
      className="bg-gradient-to-b from-bg-secondary to-bg-tertiary border-t border-border-primary/50"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={containerVariants}
    >
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16 md:py-20">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14">

          {/* Brand & Social */}
          <StaggerItem>
            <motion.div variants={fadeInScale} className="space-y-8">
              <motion.div whileHover={{ scale: 1.02 }}>
                <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary-600 via-primary-500 to-primary-700 bg-clip-text text-transparent">
                  بروتكتا
                </h3>
                <p className="text-text-secondary leading-relaxed mt-4 max-w-xs">
                  شريكك الموثوق لمعدات السلامة المهنية عالية الجودة. نحمي من يحمي المجتمع.
                </p>
              </motion.div>

              <div className="flex gap-3">
                {socialLinks.map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    aria-label={social.label}
                    className="group bg-bg-card/80 backdrop-blur-sm border border-border-glass p-3 rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
                    variants={iconHover}
                    whileHover="hover"
                    whileTap="tap"
                  >
                    <svg className="w-5 h-5 text-text-primary group-hover:text-primary-500 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                      <path d={social.path} />
                    </svg>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </StaggerItem>

          {/* Quick Links */}
          <StaggerItem>
            <motion.div variants={fadeInScale} className="space-y-6">
              <h4 className="text-xl font-bold text-text-primary flex items-center gap-3">
                <span className="w-1 h-8 bg-gradient-to-b from-primary-500 to-primary-700 rounded-full" />
                روابط سريعة
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link, i) => (
                  <motion.li key={i} variants={itemVariants}>
                    <motion.a
                      href={link.href}
                      className="flex items-center gap-3 text-text-secondary hover:text-primary-500 transition-all duration-300 group"
                      variants={navItemHover}
                      whileHover="hover"
                    >
                      <motion.div
                        className="w-4 h-4"
                        whileHover={{ x: 4 }}
                        transition={{ type: 'spring', stiffness: 400 }}
                      >
                        <svg fill="currentColor" viewBox="0 0 24 24" className="w-full h-full">
                          <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                        </svg>
                      </motion.div>
                      <span className="font-medium">{link.label}</span>
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </StaggerItem>

          {/* Categories */}
          <StaggerItem>
            <motion.div variants={fadeInScale} className="space-y-6">
              <h4 className="text-xl font-bold text-text-primary flex items-center gap-3">
                <span className="w-1 h-8 bg-gradient-to-b from-primary-500 to-primary-700 rounded-full" />
                فئات المنتجات
              </h4>
              <ul className="space-y-3">
                {categories.map((cat, i) => (
                  <motion.li key={i} variants={itemVariants}>
                    <motion.a
                      href="#"
                      className="flex items-center gap-3 text-text-secondary hover:text-accent-gold transition-all duration-300 group"
                      whileHover={{ x: 6 }}
                    >
                      <motion.div
                        className="w-5 h-5 text-accent-gold"
                        whileHover={{ scale: 1.2, rotate: 15 }}
                      >
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </motion.div>
                      <span className="font-medium">{cat}</span>
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </StaggerItem>

          {/* Contact & Newsletter */}
          <StaggerItem>
            <motion.div variants={fadeInScale} className="space-y-8">
              <h4 className="text-xl font-bold text-text-primary flex items-center gap-3">
                <span className="w-1 h-8 bg-gradient-to-b from-primary-500 to-primary-700 rounded-full" />
                تواصل معنا
              </h4>

              <div className="space-y-5">
                {/* Address */}
                <motion.div className="flex gap-4 group" whileHover={{ x: 6 }}>
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-500/20 to-primary-700/20 rounded-xl flex items-center justify-center backdrop-blur-sm border border-border-glass">
                    <svg className="w-5 h-5 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-text-primary">العنوان</p>
                    <p className="text-text-muted text-sm"> المحمودية<br />محافظة البحيرة، مصر</p>
                  </div>
                </motion.div>

                {/* Phone */}
                <motion.div className="flex gap-4 group" whileHover={{ x: 6 }}>
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-500/20 to-primary-700/20 rounded-xl flex items-center justify-center backdrop-blur-sm border border-border-glass">
                    <svg className="w-5 h-5 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-text-primary">الهاتف</p>
                    <p className="text-text-muted text-sm" style={{direction: 'ltr'}}>+20 106 091 7992</p>
                  </div>
                </motion.div>

                {/* Email */}
                <motion.div className="flex gap-4 group" whileHover={{ x: 6 }}>
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-500/20 to-primary-700/20 rounded-xl flex items-center justify-center backdrop-blur-sm border border-border-glass">
                    <svg className="w-5 h-5 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-text-primary">البريد</p>
                    <p className="text-text-muted text-sm">info@protacta.com</p>
                  </div>
                </motion.div>
              </div>

              {/* Newsletter */}
              <motion.div
                className="mt-8 pt-6 border-t border-border-primary/30"
                variants={itemVariants}
              >
                <h5 className="font-bold text-text-primary mb-4">اشترك في النشرة</h5>
                <form className="flex flex-col sm:flex-row gap-3">
                  <motion.input
                    type="email"
                    placeholder="بريدك الإلكتروني"
                    className="flex-1 px-4 py-3 rounded-xl bg-bg-card/70 backdrop-blur-sm border border-border-primary text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300"
                    whileFocus={{ scale: 1.02 }}
                  />
                  <motion.button
                    type="submit"
                    className="bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-bold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                    variants={buttonHover}
                    whileHover="hover"
                    whileTap="tap"
                  >
                    <span>اشتراك</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </motion.button>
                </form>
              </motion.div>
            </motion.div>
          </StaggerItem>
        </StaggerContainer>
      </div>

      {/* Bottom Bar */}
      <motion.div
        className="bg-bg-card/50 backdrop-blur-sm border-t border-border-primary/30"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <div className="container mx-auto px-4 py-6">
          <StaggerContainer className="flex flex-col lg:flex-row justify-between items-center gap-6 text-sm">
            <StaggerItem>
              <p className="text-text-muted text-center lg:text-right">
                © {currentYear} <span className="text-primary-500 font-medium">بروتكتا</span>. جميع الحقوق محفوظة.
              </p>
            </StaggerItem>

            <StaggerItem>
              <div className="flex flex-wrap justify-center gap-4">
                {legalLinks.map((link, i) => (
                  <motion.a
                    key={i}
                    href={link.href}
                    className="text-text-muted hover:text-primary-500 transition-colors duration-300"
                    variants={navItemHover}
                    whileHover="hover"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="flex items-center gap-3">
                <span className="text-text-muted">الدفع عبر:</span>
                {paymentMethods.map((method, i) => (
                  <motion.div
                    key={i}
                    className={`bg-gradient-to-r ${method.color} text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-md`}
                    whileHover={{ scale: 1.1, y: -2 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    {method.name}
                  </motion.div>
                ))}
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </motion.div>
    </motion.footer>
  );
}
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from '../../store/slices/themeSlice';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  ShoppingCart, 
  User, 
  Menu, 
  X,
  Moon,
  Sun,
  ChevronLeft,
  Home,
  Grid3X3,
  Package,
  Info,
  Phone
} from 'lucide-react';
import { fadeInScale, iconHover, navItemHover, itemVariants, containerVariants } from '../../animations';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const { theme } = useSelector(state => state.theme);
  const dispatch = useDispatch();

  const navItems = [
    { href: "/", label: "الرئيسية", icon: Home },
    { href: "/categories", label: "الفئات", icon: Grid3X3 },
    { href: "/products", label: "المنتجات", icon: Package },
    { href: "/about", label: "عن المتجر", icon: Info },
    { href: "/contact", label: "اتصل بنا", icon: Phone }
  ];

  return (
    <motion.header 
      className="bg-white dark:bg-gray-800 shadow-lg transition-colors duration-300 sticky top-0 z-50 border-b border-gray-200 dark:border-gray-700"
      initial="hidden"
      animate="visible"
      variants={AnimatePresence.heroSection}
    >
      <div className="container mx-auto px-4">
        {/* Main Navigation Bar */}
        <motion.div 
          className="flex items-center justify-between h-16"
          variants={containerVariants}
        >
          {/* Logo */}
          <motion.div 
            className="flex items-center"
            variants={itemVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <motion.h1 
              className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent dark:from-primary-400 dark:to-primary-600 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
             بروتكتا
            </motion.h1>
          </motion.div>

          {/* Search Bar */}
          <motion.div 
            className="flex-1 max-w-2xl mx-8"
            variants={itemVariants}
          >
            <motion.div 
              className="relative"
              initial="initial"
              animate={isSearchFocused ? "focused" : "initial"}
              variants={fadeInScale}
            >
              <input
                type="text"
                placeholder="ابحث عن المنتجات..."
                className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 placeholder-gray-500 dark:placeholder-gray-400"
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
              />
              <motion.button 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400"
                variants={iconHover}
                whileHover="hover"
                whileTap="tap"
              >
                <Search className="w-5 h-5" />
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Action Icons */}
          <motion.div 
            className="flex items-center space-x-3 space-x-reverse"
            variants={itemVariants}
          >
            {/* Theme Toggle */}
            <motion.button
              onClick={() => dispatch(toggleTheme())}
              className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 text-gray-700 dark:text-gray-300"
              variants={iconHover}
              whileHover="hover"
              whileTap="tap"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={theme}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 180 }}
                  transition={{ duration: 0.2 }}
                >
                  {theme === 'light' ? (
                    <Moon className="w-5 h-5" />
                  ) : (
                    <Sun className="w-5 h-5" />
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.button>
            
            {/* Shopping Cart */}
            <motion.button 
              className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 text-gray-700 dark:text-gray-300 relative"
              variants={iconHover}
              whileHover="hover"
              whileTap="tap"
            >
              <ShoppingCart className="w-5 h-5" />
              <motion.span 
                className="absolute -top-1 -left-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 15 }}
              >
                3
              </motion.span>
            </motion.button>

            {/* User Profile */}
            <motion.button 
              className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 text-gray-700 dark:text-gray-300"
              variants={iconHover}
              whileHover="hover"
              whileTap="tap"
            >
              <User className="w-5 h-5" />
            </motion.button>

            {/* Mobile Menu Toggle */}
            <motion.button
              className="lg:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 text-gray-700 dark:text-gray-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              variants={iconHover}
              whileHover="hover"
              whileTap="tap"
            >
              <AnimatePresence mode="wait">
                {isMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 90 }}
                  >
                    <X className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ scale: 0, rotate: 90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: -90 }}
                  >
                    <Menu className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Desktop Navigation Menu */}
        <motion.nav 
          className="border-t border-gray-200 dark:border-gray-700 hidden lg:block"
          initial="visible"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div 
            className="flex items-center justify-between py-3"
            variants={containerVariants}
          >
            <motion.div 
              className="flex items-center space-x-8 space-x-reverse"
              variants={containerVariants}
            >
              {navItems.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 relative py-2 group flex items-center space-x-2 space-x-reverse"
                  variants={navItemHover}
                  whileHover="hover"
                  whileTap="tap"
                >
                  <item.icon className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity duration-200" />
                  <span className="font-medium">{item.label}</span>
                  <motion.div
                    className="absolute bottom-0 right-0 w-0 h-0.5 bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-400 dark:to-primary-600"
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
                </motion.a>
              ))}
            </motion.div>

            {/* Additional Navigation Items */}
            <motion.div 
              className="flex items-center space-x-6 space-x-reverse text-sm"
              variants={containerVariants}
            >
              <motion.a
                href="/sale"
                className="text-red-600 dark:text-red-400 font-semibold bg-red-50 dark:bg-red-900/20 px-3 py-1 rounded-full"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                عروض خاصة
              </motion.a>
              <motion.a
                href="/new"
                className="text-green-600 dark:text-green-400 font-semibold bg-green-50 dark:bg-green-900/20 px-3 py-1 rounded-full"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                منتجات جديدة
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.nav>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              className="lg:hidden border-t border-gray-200 dark:border-gray-700 overflow-hidden bg-white dark:bg-gray-800"
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
            >
              <motion.div className="py-4 space-y-2 px-4">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 py-3 px-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 group"
                    variants={navItemVariants}
                    whileHover={{ 
                      x: 8,
                      backgroundColor: theme === 'light' ? 'var(--gray-50)' : 'var(--gray-700)'
                    }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <item.icon className="w-5 h-5 opacity-60 group-hover:opacity-100 transition-opacity duration-200" />
                      <span className="font-medium">{item.label}</span>
                    </div>
                    <motion.div
                      whileHover={{ x: -4 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronLeft className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity duration-200" />
                    </motion.div>
                  </motion.a>
                ))}
                
                {/* Mobile Additional Items */}
                <motion.div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-2 space-y-2">
                  <motion.a
                    href="/sale"
                    className="flex items-center justify-center text-red-600 dark:text-red-400 font-semibold bg-red-50 dark:bg-red-900/20 py-2 px-4 rounded-xl"
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    🎁 عروض خاصة
                  </motion.a>
                  <motion.a
                    href="/new"
                    className="flex items-center justify-center text-green-600 dark:text-green-400 font-semibold bg-green-50 dark:bg-green-900/20 py-2 px-4 rounded-xl"
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    🆕 منتجات جديدة
                  </motion.a>
                </motion.div>
              </motion.div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Navbar;
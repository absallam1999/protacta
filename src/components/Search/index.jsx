import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Clock, TrendingUp, Package } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const SearchOverlay = ({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState([
    "أجهزة حماية",
    "كاميرات مراقبة",
    "أنظمة إنذار",
  ]);
  const [popularSearches, setPopularSearches] = useState([
    "أنظمة حماية المنزل",
    "كاميرات IP",
    "أجهزة استشعار",
    "أنظمة مراقبة",
  ]);

  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      // Prevent body scroll
      document.body.style.overflow = "hidden";
      // Focus input
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      // Restore body scroll
      document.body.style.overflow = "unset";
      setSearchQuery("");
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Add to recent searches
      if (!recentSearches.includes(searchQuery)) {
        setRecentSearches((prev) => [searchQuery, ...prev.slice(0, 4)]);
      }
      // Perform search
      console.log("Searching for:", searchQuery);
      onClose();
    }
  };

  const handleQuickSearch = (query) => {
    setSearchQuery(query);
    // Perform search immediately
    console.log("Quick search for:", query);
    onClose();
  };

  const overlayVariants = {
    hidden: {
      opacity: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  const contentVariants = {
    hidden: {
      scale: 0.9,
      opacity: 0,
      y: 20,
      transition: {
        duration: 0.3,
      },
    },
    visible: {
      scale: 1,
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100]"
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={overlayVariants}
          style={{
            background: "var(--bg-overlay)",
            backdropFilter: "var(--backdrop-blur-lg)",
          }}
        >
          {/* Close Button */}
          <motion.button
            onClick={onClose}
            className="absolute top-6 left-6 z-10 group"
            whileHover="hover"
            whileTap="tap"
            initial="initial"
            animate="animate"
            variants={{
              initial: { scale: 1, rotate: 0 },
              hover: { scale: 1.1, rotate: 180 },
              tap: { scale: 0.9 },
            }}
            transition={{
              duration: 0.3,
              ease: [0.4, 0, 0.2, 1],
            }}
          >
            {/* Glass morphism background */}
            <motion.div
              className="p-3 rounded-2xl relative overflow-hidden"
              style={{
                background: "var(--bg-glass)",
                backdropFilter: "var(--backdrop-blur-lg)",
                border: "var(--glass-border)",
                boxShadow: "var(--shadow-lg)",
              }}
              variants={{
                initial: {
                  background: "var(--bg-glass)",
                  boxShadow: "var(--shadow-md)",
                },
                hover: {
                  background: "var(--gradient-glass)",
                  boxShadow: "var(--shadow-glow)",
                },
              }}
              transition={{ duration: 0.3 }}
            >
              {/* Animated X icon */}
              <motion.div
                className="relative z-10"
                variants={{
                  initial: { scale: 1, rotate: 0 },
                  hover: { scale: 1.1, rotate: 90 },
                }}
                transition={{ duration: 0.2 }}
              >
                <X className="w-6 h-6 text-text-inverse group-hover:text-white transition-colors duration-200" />
              </motion.div>

              {/* Hover glow effect */}
              <motion.div
                className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-gold/10 opacity-0 group-hover:opacity-100 pointer-events-none"
                variants={{
                  initial: { opacity: 0 },
                  hover: { opacity: 1 },
                }}
                transition={{ duration: 0.3 }}
              />

              {/* Ripple effect on click */}
              <motion.div
                className="absolute inset-0 rounded-2xl bg-white/20 opacity-0"
                variants={{
                  tap: {
                    opacity: 1,
                    scale: 1.2,
                  },
                }}
                transition={{ duration: 0.2 }}
              />
            </motion.div>
          </motion.button>

          {/* Search content */}
          <motion.div
            className="h-full flex flex-col items-center justify-start pt-20 px-6"
            variants={contentVariants}
          >
            <div className="w-full max-w-2xl">
              {/* Search form */}
              <motion.form
                onSubmit={handleSearch}
                className="relative mb-12"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.4 }}
              >
                <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-text-tertiary" />
                <input
                  ref={inputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث عن المنتجات، الفئات، العروض..."
                  className="w-full p-4 pr-12 text-xl rounded-2xl border-2 border-transparent focus:border-primary-500 transition-all duration-200 bg-bg-card text-text-primary placeholder-text-tertiary"
                  style={{
                    background: "var(--bg-card)",
                    backdropFilter: "var(--backdrop-blur)",
                    boxShadow: "var(--shadow-xl)",
                  }}
                />
              </motion.form>

              {/* Recent Searches */}
              {recentSearches.length > 0 && !searchQuery && (
                <motion.div
                  className="mb-8"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                >
                  <div
                    className="flex items-center text-black space-x-2 space-x-reverse mb-4 text-text-secondary"
                    style={{ color: "var(--primary-500)" }}
                  >
                    <Clock className="w-5 h-5" />
                    <h3 className="font-semibold">البحوث الحديثة</h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {recentSearches.map((search, index) => (
                      <motion.button
                        key={search}
                        onClick={() => handleQuickSearch(search)}
                        className="px-4 py-2 text-white rounded-xl text-sm transition-all duration-200 hover:scale-105 group"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        style={{
                          background: "var(--bg-glass)",
                          backdropFilter: "var(--backdrop-blur)",
                          border: "var(--glass-border)",
                          boxShadow: "var(--shadow-sm)",
                        }}
                      >
                        <span className="group-hover:text-primary-500 transition-colors duration-200">
                          {search}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Popular Searches */}
              {!searchQuery && (
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                >
                  <div
                    className="flex items-center space-x-2 space-x-reverse mb-4 text-text-secondary"
                    style={{ color: "var(--primary-500)" }}
                  >
                    <TrendingUp className="w-5 h-5" />
                    <h3 className="font-semibold">الأكثر بحثاً</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {popularSearches.map((search, index) => (
                      <motion.button
                        key={search}
                        onClick={() => handleQuickSearch(search)}
                        className="p-4 rounded-xl text-right text-white transition-all duration-200 hover:scale-105 group flex items-center space-x-3 space-x-reverse"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        style={{
                          background: "var(--bg-glass)",
                          backdropFilter: "var(--backdrop-blur)",
                          border: "var(--glass-border)",
                          boxShadow: "var(--shadow-md)",
                        }}
                      >
                        <Package className="w-4 h-4 text-primary-500 group-hover:scale-110 transition-transform duration-200" />
                        <span className="flex-1 group-hover:text-primary-500 transition-colors duration-200">
                          {search}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Search Results Preview */}
              {searchQuery && (
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.4 }}
                >
                  <div className="text-center text-text-secondary mb-4 text-white">
                    نتائج البحث عن: "
                    <span
                      className="text-primary-500 font-semibold"
                      style={{ color: "var(--primary-500)" }}
                    >
                      {searchQuery}
                    </span>
                    "
                  </div>
                  <div className="grid gap-3">
                    {[1, 2, 3].map((item) => (
                      <motion.div
                        key={item}
                        className="p-4 rounded-xl text-right cursor-pointer hover:scale-105 transition-all duration-200"
                        whileHover={{ scale: 1.02 }}
                        style={{
                          background: "var(--bg-glass)",
                          //   color: 'var(--primary-300)',
                          backdropFilter: "var(--backdrop-blur)",
                          border: "var(--glass-border)",
                          boxShadow: "var(--shadow-md)",
                        }}
                      >
                        <div
                          className="font-semibold mb-1"
                          style={{ color: "var(--primary-500)" }}
                        >
                          منتج {item} - {searchQuery}
                        </div>
                        <div className="text-sm text-white">
                          وصف مختصر للمنتج الذي يتطابق مع بحثك
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchOverlay;

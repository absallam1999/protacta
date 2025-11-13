import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import {
  ArrowLeft,
  Shield,
  HardHat,
  Glasses,
  Headphones,
  Zap,
  Star,
  Clock,
  Users,
  Award,
  ShoppingCart,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  ShieldCheck,
  Flame,
  Grid,
  List,
  Check,
  TrendingUp,
  Building,
  Factory,
  Construction,
} from "lucide-react";

// Section Container
const SectionContainer = ({ children, className = "" }) => (
  <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
    {children}
  </div>
);

// Hero Section
const HeroSection = () => {
  const stats = [
    { number: "1000+", label: "عميل واثق", icon: Users },
    { number: "5+", label: "سنة خبرة", icon: Award },
    { number: "98%", label: "رضا العملاء", icon: Star },
    { number: "24/7", label: "دعم فني", icon: Clock },
  ];

  // Mouse move effect for background
  const handleMouseMove = (e) => {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden transition-colors duration-300"
      style={{ background: "var(--bg-primary)" }}
      onMouseMove={handleMouseMove}
    >
      {/* Minimal Modern Grid */}
      <div className="absolute inset-0 transition-colors duration-300">
        {/* Subtle Dot Grid */}
        <div
          className="absolute inset-0 transition-colors duration-300"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, var(--border-primary) 1px, transparent 0)`,
            backgroundSize: "50px 50px",
            opacity: 0.015,
          }}
        />

        {/* Animated Safety Lines */}
        <motion.div
          className="absolute inset-0 transition-colors duration-300"
          style={{
            backgroundImage: `
        linear-gradient(90deg, transparent 49%, var(--primary-300) 50%, transparent 51%)
      `,
            backgroundSize: "100px 100px",
            opacity: 0.008,
          }}
          animate={{
            backgroundPosition: ["0px 0px", "100px 100px"],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Floating Protection Icons */}
        <div className="absolute inset-0">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute opacity-[0.01] transition-colors duration-300"
              style={{
                left: `${15 + ((i * 12) % 75)}%`,
                top: `${20 + ((i * 10) % 70)}%`,
                color: "var(--primary-400)",
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 20 + i * 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Shield className="w-8 h-8" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Mouse-reactive Gradient Orbs */}
        <motion.div
          className="absolute -top-20 -left-20 w-80 h-80 rounded-full blur-3xl transition-colors duration-300"
          style={{ background: "var(--primary-400)", opacity: 0.1 }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full blur-3xl transition-colors duration-300"
          style={{ background: "var(--accent-gold)", opacity: 0.08 }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />

        {/* Mouse-reactive Safety Icons */}
        <div className="absolute inset-0">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute opacity-5 transition-colors duration-300"
              style={{
                left: `${10 + i * 12}%`,
                top: `${20 + (i % 3) * 25}%`,
                color: "var(--primary-500)",
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.03, 0.08, 0.03],
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            >
              <Shield className="w-8 h-8" />
            </motion.div>
          ))}
        </div>

        {/* Floating Particles */}
        <FloatingParticles />
      </div>

      <SectionContainer className="py-16 lg:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 relative group/content"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 transition-all duration-300 font-medium backdrop-blur-sm border"
                style={{
                  background: "var(--primary-50)",
                  borderColor: "var(--primary-200)",
                  color: "var(--primary-700)",
                }}
                whileHover={{
                  scale: 1.05,
                  background: "var(--primary-100)",
                }}
                whileTap={{ scale: 0.98 }}
              >
                <Zap className="w-4 h-4" />
                <span>السلامة أولاً</span>
              </motion.div>
            </motion.div>

            {/* Headline */}
            <motion.div className="space-y-4 relative">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight tracking-tight transition-colors duration-300"
                style={{ color: "var(--text-primary)" }}
              >
                <motion.span
                  className="block hover:text-primary-600 transition-colors duration-300 cursor-default"
                  whileHover={{ x: 10 }}
                >
                  حماية
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 group-hover/word:w-full transition-all duration-500"></span>
                </motion.span>
                <motion.span
                  className="block text-transparent bg-clip-text transition-all duration-500 cursor-default"
                  style={{
                    color: "var(--primary-700)",
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  استثنائية
                </motion.span>
                <motion.span
                  className="block hover:text-primary-600 transition-colors duration-300 cursor-default"
                  whileHover={{ x: -10 }}
                >
                  لبيئات العمل
                  <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-primary-500 group-hover/word:w-full transition-all duration-500"></span>
                </motion.span>
              </motion.h1>

              {/* Animated Underline */}
              <motion.div
                className="h-1 rounded-full opacity-50"
                style={{ background: "var(--gradient-primary)" }}
                initial={{ width: 0 }}
                animate={{ width: "200px" }}
                transition={{ delay: 0.8, duration: 1 }}
              />
            </motion.div>

            {/* Description with Enhanced Hover */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg sm:text-xl max-w-xl leading-relaxed font-light transition-colors duration-300 group/desc cursor-default"
              style={{ color: "var(--text-secondary)" }}
            >
              <span className="group-hover/desc:text-primary-600 transition-colors duration-300">
                بروتاكـتا توفر أحدث حلول السلامة الشخصية بجودة عالمية
              </span>{" "}
              <span className="group-hover/desc:text-gray-700 dark:group-hover/desc:text-gray-300 transition-colors duration-300">
                لحماية العاملين في مختلف المجالات الصناعية والإنشائية
              </span>
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-2 gap-4 relative"
            >
              {/* Stats Background Glow */}
              <div
                className="absolute -inset-4 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: "var(--gradient-subtle)" }}
              />

              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="rounded-2xl p-4 backdrop-blur-sm border transition-all duration-300 group/stat cursor-pointer transition-colors duration-300"
                  style={{
                    background: "var(--bg-card)",
                    borderColor: "var(--border-primary)",
                  }}
                  whileHover={{
                    scale: 1.05,
                    y: -5,
                    borderColor: "var(--primary-300)",
                  }}
                >
                  <div className="text-center space-y-2">
                    <motion.div
                      className="w-10 h-10 mx-auto rounded-xl flex items-center justify-center transition-colors duration-300 relative overflow-hidden"
                      style={{
                        background: "var(--primary-100)",
                      }}
                      whileHover={{
                        rotate: 360,
                        background: "var(--primary-200)",
                      }}
                      transition={{ duration: 0.6 }}
                    >
                      <stat.icon
                        className="w-5 h-5 transition-colors duration-300"
                        style={{ color: "var(--primary-600)" }}
                      />
                    </motion.div>
                    <motion.div
                      className="text-xl font-bold drop-shadow-sm transition-colors duration-300"
                      style={{ color: "var(--text-primary)" }}
                      whileHover={{ scale: 1.1 }}
                    >
                      {stat.number}
                    </motion.div>
                    <div
                      className="text-sm font-medium transition-colors duration-300"
                      style={{ color: "var(--text-tertiary)" }}
                    >
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 pt-4 relative"
            >
              {/* Buttons Container Glow */}
              <div
                className="absolute -inset-4 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: "var(--gradient-subtle)" }}
              />

              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <motion.button
                  className="group relative overflow-hidden font-semibold px-8 py-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-0 transition-colors duration-300 flex items-center gap-3"
                  style={{
                    background: "var(--gradient-primary)",
                    color: "var(--text-on-primary)",
                  }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>تسوق الآن</span>
                  <motion.div
                    whileHover={{ x: -5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </motion.div>

                  {/* Button Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                </motion.button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <motion.button
                  className="group relative overflow-hidden font-semibold px-8 py-6 rounded-2xl transition-all duration-300 border-2 backdrop-blur-sm transition-colors duration-300 flex items-center gap-2"
                  style={{
                    borderColor: "var(--primary-500)",
                    color: "var(--primary-500)",
                  }}
                  whileHover={{
                    y: -2,
                    background: "var(--primary-500)",
                    color: "var(--text-on-primary)",
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>استكشاف الفئات</span>
                  <motion.div
                    whileHover={{ x: -5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </motion.div>

                  {/* Button Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-500/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                </motion.button>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Hero Visuals */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 gap-6 relative group/visual"
          >
            {/* Background Glow for Visual Section */}
            <div
              className="absolute -inset-8 rounded-3xl blur-xl opacity-0 group-hover/visual:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{ background: "var(--gradient-subtle)" }}
            />

            {[
              {
                icon: HardHat,
                label: "خوذات الأمان",
                description: "حماية متكاملة للرأس",
              },
              {
                icon: Glasses,
                label: "نظارات الوقاية",
                description: "رؤية آمنة وواضحة",
              },
              {
                icon: Shield,
                label: "أقنعة التنفس",
                description: "تنفس نظيف وآمن",
              },
              {
                icon: ShieldCheck,
                label: "قفازات واقية",
                description: "حماية كاملة لليدين",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="group relative"
              >
                {/* Card Glow Effect */}
                <div
                  className="absolute -inset-2 rounded-3xl opacity-0 group-hover:opacity-100 blur-lg transition-all duration-500 pointer-events-none"
                  style={{ background: "var(--gradient-primary)" }}
                />

                <motion.div
                  className="relative rounded-2xl p-6 backdrop-blur-sm border text-center transition-all duration-500 cursor-pointer transition-colors duration-300"
                  style={{
                    background: "var(--bg-card)",
                    borderColor: "var(--border-primary)",
                  }}
                  whileHover={{
                    y: -8,
                    scale: 1.05,
                    borderColor: "var(--primary-300)",
                  }}
                >
                  {/* Animated Icon Container */}
                  <motion.div
                    className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 shadow-lg relative overflow-hidden transition-colors duration-300"
                    style={{ background: "var(--gradient-primary)" }}
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 10 }}
                  >
                    <item.icon className="w-8 h-8 text-white relative z-10" />
                  </motion.div>

                  <motion.h3
                    className="font-bold text-base mb-2 transition-colors duration-300"
                    style={{ color: "var(--text-primary)" }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {item.label}
                  </motion.h3>
                  <motion.p
                    className="text-xs font-medium transition-colors duration-300"
                    style={{ color: "var(--text-tertiary)" }}
                    whileHover={{ scale: 1.02 }}
                  >
                    {item.description}
                  </motion.p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </SectionContainer>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer group/scroll"
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div
          className="w-6 h-10 rounded-full flex justify-center backdrop-blur-sm border transition-colors duration-300 group-hover/scroll:border-primary-500"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-primary)",
          }}
        >
          <motion.div
            className="w-1 h-3 rounded-full mt-2 transition-colors duration-300 group-hover/scroll:bg-primary-500"
            style={{ background: "var(--text-tertiary)" }}
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        {/* Scroll Text */}
        <motion.div
          className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 text-xs opacity-0 group-hover/scroll:opacity-100 transition-opacity duration-300"
          style={{ color: "var(--text-tertiary)" }}
        >
          اكتشف المزيد
        </motion.div>
      </motion.div>
    </section>
  );
};

// Floating Particles Component
const FloatingParticles = () => {
  const particles = Array.from({ length: 15 });

  return (
    <div className="absolute inset-0 pointer-events-none">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full transition-colors duration-300"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: "var(--primary-400)",
            opacity: 0.3,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
};

// Categories Section with Dark/Light Mode Integration
const CategoriesSection = () => {
  const categories = [
    {
      id: "head-protection",
      name: "حماية الرأس",
      description: "خوذات واقية بمواصفات عالمية للحماية من الصدمات والسقوط",
      productCount: 24,
      featuredCount: 8,
      gradient: "from-blue-500 to-blue-600",
      darkGradient: "from-blue-400 to-blue-500",
      bgGradient:
        "from-blue-50 to-blue-100 dark:from-blue-950/50 dark:to-blue-900/30",
      icon: HardHat,
    },
    {
      id: "eye-protection",
      name: "حماية العين",
      description: "نظارات واقية من الشظايا والمواد الكيميائية والأشعة الضارة",
      productCount: 18,
      featuredCount: 6,
      gradient: "from-emerald-500 to-emerald-600",
      darkGradient: "from-emerald-400 to-emerald-500",
      bgGradient:
        "from-emerald-50 to-emerald-100 dark:from-emerald-950/50 dark:to-emerald-900/30",
      icon: Glasses,
    },
    {
      id: "hearing-protection",
      name: "حماية السمع",
      description: "سدادات وأغطية أذن واقية من الضوضاء العالية في بيئات العمل",
      productCount: 15,
      featuredCount: 5,
      gradient: "from-purple-500 to-purple-600",
      darkGradient: "from-purple-400 to-purple-500",
      bgGradient:
        "from-purple-50 to-purple-100 dark:from-purple-950/50 dark:to-purple-900/30",
      icon: Headphones,
    },
    {
      id: "respiratory-protection",
      name: "حماية الجهاز التنفسي",
      description:
        "أقنعة تنفس وكمامات للحماية من الغبار والأبخرة والمواد الضارة",
      productCount: 32,
      featuredCount: 12,
      gradient: "from-primary-500 to-primary-600",
      darkGradient: "from-primary-400 to-primary-500",
      bgGradient:
        "from-primary-50 to-primary-100 dark:from-primary-950/50 dark:to-primary-900/30",
      icon: Shield,
    },
  ];

  return (
    <section
      className="relative py-20 lg:py-28 overflow-hidden transition-colors duration-300"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 transition-colors duration-300">
        <div
          className="absolute inset-0 transition-colors duration-300"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, var(--border-primary) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
            opacity: 0.03,
          }}
        />
      </div>

      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 -left-20 w-60 h-60 rounded-full blur-3xl transition-colors duration-300"
          style={{ background: "var(--primary-400)", opacity: 0.1 }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full blur-3xl transition-colors duration-300"
          style={{ background: "var(--accent-gold)", opacity: 0.08 }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      <SectionContainer className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge
            className="mb-4 px-4 py-2 transition-all duration-300 hover:scale-105 font-medium backdrop-blur-sm border transition-colors duration-300"
            style={{
              background: "var(--primary-50)",
              borderColor: "var(--primary-200)",
              color: "var(--primary-700)",
            }}
          >
            <Shield className="w-4 h-4 ml-2" />
            فئات المنتجات
          </Badge>
          <h2
            className="text-4xl lg:text-5xl font-bold mb-6 transition-colors duration-300"
            style={{ color: "var(--text-primary)" }}
          >
            حلول{" "}
            <span
              className="text-transparent bg-clip-text transition-colors duration-300"
              style={{ color: "var(--primary-700)" }}
            >
              شاملة للسلامة
            </span>
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto leading-relaxed transition-colors duration-300"
            style={{ color: "var(--text-secondary)" }}
          >
            اكتشف مجموعتنا الكاملة من معدات السلامة الشخصية المصممة لحمايتك في
            مختلف بيئات العمل
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              {/* Glow Effect */}
              <div
                className="absolute -inset-2 rounded-3xl opacity-0 group-hover:opacity-100 blur-lg transition-all duration-500 pointer-events-none"
                style={{ background: "var(--gradient-primary)" }}
              />

              <Card
                className="relative rounded-3xl overflow-hidden h-full border backdrop-blur-sm transition-all duration-500 shadow-lg hover:shadow-2xl transition-colors duration-300"
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border-primary)",
                }}
              >
                {/* Animated Background Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.bgGradient} opacity-50 group-hover:opacity-70 transition-all duration-500`}
                />

                {/* Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 transition-colors duration-300" />

                <div className="relative z-10 p-6 h-full flex flex-col">
                  {/* Icon with Modern Hover Effect */}
                  <div className="mb-4 relative">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 10,
                      }}
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.gradient} dark:${category.darkGradient} p-4 flex items-center justify-center shadow-lg relative overflow-hidden group/icon`}
                    >
                      {/* Icon Background Animation */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover/icon:opacity-100 transition-opacity duration-300" />
                      <category.icon className="w-8 h-8 text-white relative z-10" />

                      {/* Pulse Effect */}
                      <div className="absolute inset-0 rounded-2xl border-2 border-white/30 opacity-0 group-hover/icon:opacity-100 group-hover/icon:animate-ping" />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="flex-grow space-y-4">
                    <motion.h3
                      className="text-xl font-bold transition-colors duration-300 group-hover:text-primary-600"
                      style={{ color: "var(--text-primary)" }}
                      whileHover={{ x: -5 }}
                    >
                      {category.name}
                    </motion.h3>

                    <p
                      className="text-sm leading-relaxed transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-gray-300"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {category.description}
                    </p>

                    {/* Stats */}
                    <motion.div
                      className="flex items-center justify-between text-xs transition-colors duration-300"
                      style={{ color: "var(--text-muted)" }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <span
                        className="flex items-center gap-2 font-medium px-3 py-1.5 rounded-full backdrop-blur-sm border transition-all duration-300"
                        style={{
                          background: "var(--bg-secondary)",
                          borderColor: "var(--border-primary)",
                        }}
                      >
                        <div
                          className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.gradient}`}
                        />
                        {category.productCount} منتج
                      </span>
                      <span
                        className="flex items-center gap-2 font-medium px-3 py-1.5 rounded-full backdrop-blur-sm border transition-all duration-300"
                        style={{
                          background: "var(--bg-secondary)",
                          borderColor: "var(--border-primary)",
                        }}
                      >
                        <Star className="w-3 h-3 text-amber-500" />
                        {category.featuredCount} متميز
                      </span>
                    </motion.div>
                  </div>

                  {/* Action Button */}
                  <motion.div
                    className="pt-4 mt-4 border-t transition-colors duration-300 group-hover:border-primary-200"
                    style={{ borderColor: "var(--border-primary)" }}
                    whileHover={{ y: -2 }}
                  >
                    <Button
                      asChild
                      variant="outline"
                      className="w-full group/btn relative overflow-hidden transition-all duration-500 hover:shadow-lg border-2 font-medium transition-colors duration-300"
                      style={{
                        borderColor: "var(--border-primary)",
                        color: "var(--text-primary)",
                        background: "var(--bg-card)",
                      }}
                    >
                      <Link
                        to={`/categories/${category.id}`}
                        className="flex items-center justify-center gap-3 relative z-10"
                      >
                        <span>استكشاف الفئة</span>
                        <motion.div
                          whileHover={{ x: -5 }}
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 10,
                          }}
                        >
                          <ArrowLeft className="w-4 h-4" />
                        </motion.div>

                        {/* Button Shine Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700" />
                      </Link>
                    </Button>
                  </motion.div>
                </div>

                {/* Corner Accents */}
                <div
                  className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 transition-colors duration-300"
                  style={{ borderColor: "var(--primary-500)", opacity: 0.5 }}
                />
                <div
                  className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 transition-colors duration-300"
                  style={{ borderColor: "var(--primary-500)", opacity: 0.5 }}
                />
              </Card>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Button
              asChild
              size="lg"
              className="group relative overflow-hidden font-semibold px-8 py-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 border-0 transition-colors duration-300"
              style={{
                background: "var(--gradient-primary)",
                color: "var(--text-on-primary)",
              }}
            >
              <Link
                to="/categories"
                className="flex items-center gap-3 relative z-10"
              >
                <span>عرض جميع الفئات</span>
                <motion.div
                  whileHover={{ x: -5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <ArrowLeft className="w-5 h-5" />
                </motion.div>

                {/* Button Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </SectionContainer>
    </section>
  );
};

// Products Section
const ProductsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("featured");

  const categories = [
    { id: "all", name: "جميع المنتجات", count: 156 },
    { id: "head-protection", name: "حماية الرأس", count: 32 },
    { id: "eye-protection", name: "حماية العين", count: 28 },
    { id: "respiratory-protection", name: "حماية التنفس", count: 32 },
  ];

  const products = [
    {
      id: 1,
      name: "خوذة برو ماكس - خوذة سلامة صناعية متطورة",
      price: 899,
      originalPrice: 1200,
      category: "head-protection",
      rating: 4.8,
      reviewCount: 124,
      inStock: true,
      isNew: true,
      isFeatured: true,
      description: "خوذة واقية بمواصفات أوروبية مع حماية للذقن وتهوية مدمجة",
    },
    {
      id: 2,
      name: "نظارات UV+ للحماية من الأشعة فوق البنفسجية",
      price: 399,
      originalPrice: 600,
      category: "eye-protection",
      rating: 4.6,
      reviewCount: 89,
      inStock: true,
      isNew: true,
      isFeatured: false,
      description: "نظارات واقية من الأشعة فوق البنفسجية والمواد الكيميائية",
    },
    {
      id: 3,
      name: "قناع تنفس N95 متقدم",
      price: 249,
      originalPrice: 350,
      category: "respiratory-protection",
      rating: 4.9,
      reviewCount: 67,
      inStock: true,
      isNew: false,
      isFeatured: true,
      description: "قناع تنفس بفلترة 95% للحماية من الجسيمات الدقيقة",
    },
    {
      id: 4,
      name: "خوذة السلامة الذكية",
      price: 1299,
      originalPrice: 1600,
      category: "head-protection",
      rating: 5.0,
      reviewCount: 203,
      inStock: false,
      isNew: true,
      isFeatured: true,
      description: "خوذة ذكية مزودة بتقنيات متطورة للسلامة الصناعية",
    },
  ];

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  // Product Card Component
  const ProductCard = ({ product, viewMode }) => {
    if (viewMode === "list") {
      return (
        <Card
          className="p-6 rounded-2xl border transition-all duration-500 hover:shadow-xl transition-colors duration-300"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-primary)",
          }}
        >
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div
              className="w-full md:w-48 h-48 rounded-2xl flex items-center justify-center transition-colors duration-300"
              style={{ background: "var(--bg-secondary)" }}
            >
              <Shield
                className="w-12 h-12 transition-colors duration-300"
                style={{ color: "var(--text-tertiary)" }}
              />
            </div>
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <h3
                    className="text-xl font-bold mb-2 transition-colors duration-300"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {product.name}
                  </h3>
                  <p
                    className="mb-3 transition-colors duration-300"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {product.description}
                  </p>
                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating)
                              ? "text-amber-500 fill-amber-500"
                              : "text-gray-300 dark:text-gray-600"
                          }`}
                        />
                      ))}
                    </div>
                    <span
                      className="text-sm transition-colors duration-300"
                      style={{ color: "var(--text-muted)" }}
                    >
                      ({product.reviewCount})
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-3">
                  <div className="flex items-center gap-2">
                    <span
                      className="text-2xl font-bold transition-colors duration-300"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {product.price} ج.م
                    </span>
                    {product.originalPrice > product.price && (
                      <span
                        className="text-sm line-through transition-colors duration-300"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {product.originalPrice} ج.م
                      </span>
                    )}
                  </div>
                  <Button
                    className={`transition-colors duration-300 ${
                      product.inStock
                        ? "bg-primary-700 hover:bg-primary-600 text-white"
                        : "bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                    }`}
                    disabled={!product.inStock}
                  >
                    <ShoppingCart className="w-4 h-4 ml-2" />
                    {product.inStock ? "أضف للسلة" : "غير متوفر"}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      );
    }

    // Grid View
    return (
      <Card
        className="rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border transition-colors duration-300 group"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border-primary)",
        }}
      >
        <div
          className="relative h-48 flex items-center justify-center transition-colors duration-300"
          style={{ background: "var(--bg-secondary)" }}
        >
          <Shield
            className="w-16 h-16 transition-colors duration-300 group-hover:scale-110 transition-transform duration-300"
            style={{ color: "var(--text-tertiary)" }}
          />

          {/* Badges */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            {product.isNew && (
              <Badge
                className="text-xs border-0 transition-colors duration-300"
                style={{
                  background: "var(--success-500)",
                  color: "var(--text-on-primary)",
                }}
              >
                جديد
              </Badge>
            )}
            {product.isFeatured && (
              <Badge
                className="text-xs border-0 transition-colors duration-300"
                style={{
                  background: "var(--accent-gold)",
                  color: "var(--text-primary)",
                }}
              >
                متميز
              </Badge>
            )}
          </div>

          {!product.inStock && (
            <div
              className="absolute inset-0 flex items-center justify-center rounded-t-3xl transition-colors duration-300"
              style={{ background: "rgba(0,0,0,0.6)" }}
            >
              <span
                className="font-bold text-lg transition-colors duration-300"
                style={{ color: "var(--text-on-primary)" }}
              >
                نفد المخزون
              </span>
            </div>
          )}
        </div>

        <div className="p-6">
          <h3
            className="font-bold mb-2 line-clamp-2 transition-colors duration-300"
            style={{ color: "var(--text-primary)" }}
          >
            {product.name}
          </h3>

          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating)
                      ? "text-amber-500 fill-amber-500"
                      : "text-gray-300 dark:text-gray-600"
                  }`}
                />
              ))}
            </div>
            <span
              className="text-xs transition-colors duration-300"
              style={{ color: "var(--text-muted)" }}
            >
              ({product.reviewCount})
            </span>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <span
              className="text-xl font-bold transition-colors duration-300"
              style={{ color: "var(--text-primary)" }}
            >
              {product.price} ج.م
            </span>
            {product.originalPrice > product.price && (
              <span
                className="text-sm line-through transition-colors duration-300"
                style={{ color: "var(--text-muted)" }}
              >
                {product.originalPrice} ج.م
              </span>
            )}
          </div>

          <Button
            className={`w-full transition-colors duration-300 ${
              product.inStock
                ? "bg-primary-700 hover:bg-primary-600 text-white"
                : "bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed"
            }`}
            disabled={!product.inStock}
          >
            <ShoppingCart className="w-4 h-4 ml-2" />
            {product.inStock ? "أضف للسلة" : "غير متوفر"}
          </Button>
        </div>
      </Card>
    );
  };

  return (
    <section
      className="py-20 lg:py-28 transition-colors duration-300"
      style={{ background: "var(--bg-primary)" }}
    >
      <SectionContainer>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge
            className="mb-4 px-4 py-2 border transition-colors duration-300 font-medium"
            style={{
              background: "var(--success-100)",
              borderColor: "var(--success-200)",
              color: "var(--success-700)",
            }}
          >
            <Sparkles className="w-4 h-4 ml-2" />
            منتجات مميزة
          </Badge>
          <h2
            className="text-4xl lg:text-5xl font-bold mb-6 transition-colors duration-300"
            style={{ color: "var(--text-primary)" }}
          >
            اكتشف{" "}
            <span
              className="text-transparent bg-clip-text transition-colors duration-300"
              style={{ color: "var(--primary-700)" }}
            >
              منتجاتنا
            </span>
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto transition-colors duration-300"
            style={{ color: "var(--text-secondary)" }}
          >
            تصفح مجموعتنا المميزة من معدات السلامة واختر ما يناسب احتياجاتك
          </p>
        </motion.div>

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-12 p-6 rounded-2xl border transition-colors duration-300"
          style={{
            background: "var(--bg-secondary)",
            borderColor: "var(--border-primary)",
          }}
        >
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 border transition-colors duration-300 ${
                  selectedCategory === category.id
                    ? "bg-primary-700 text-white border-primary-500"
                    : "bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-primary-300 dark:hover:border-primary-500"
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {/* View Mode Toggle */}
            <div
              className="flex items-center gap-1 p-1 rounded-xl transition-colors duration-300"
              style={{ background: "var(--bg-card)" }}
            >
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  viewMode === "grid"
                    ? "bg-primary-700 text-white"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  viewMode === "list"
                    ? "bg-primary-700 text-white"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 rounded-xl text-sm border transition-colors duration-300"
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-primary)",
                color: "var(--text-primary)",
              }}
            >
              <option value="featured">المميزة أولاً</option>
              <option value="newest">الأحدث أولاً</option>
              <option value="price-low">السعر: من الأقل للأعلى</option>
              <option value="price-high">السعر: من الأعلى للأقل</option>
            </select>
          </div>
        </motion.div>

        {/* Products Grid/List */}
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
              : "space-y-6"
          }
        >
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={viewMode === "grid" ? { y: -8 } : {}}
            >
              <ProductCard product={product} viewMode={viewMode} />
            </motion.div>
          ))}
        </div>

        {/* Enhanced View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            asChild
            variant="outline"
            size="lg"
            className="group font-semibold px-8 py-6 rounded-2xl transition-colors duration-300"
            style={{
              borderColor: "var(--border-primary)",
              color: "var(--text-primary)",
              background: "var(--bg-card)",
            }}
          >
            <Link to="/products" className="flex items-center gap-3">
              <span>عرض جميع المنتجات</span>
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
            </Link>
          </Button>
        </motion.div>
      </SectionContainer>
    </section>
  );
};

// Business Solutions Section
const BusinessSolutionsSection = () => {
  const solutions = [
    {
      icon: Building,
      title: "حلول للقطاع الصناعي",
      description: "معدات سلامة متخصصة للمصانع والمنشآت الصناعية",
      features: ["خوذات السلامة", "ملابس واقية", "أحذية السلامة"],
    },
    {
      icon: Construction,
      title: "حلول للإنشاءات",
      description: "معدات حماية شاملة لمواقع البناء والتشييد",
      features: ["معدات الارتفاع", "حماية السمع", "نظارات الوقاية"],
    },
    {
      icon: Factory,
      title: "حلول للمختبرات",
      description: "معدات سلامة متطورة للمختبرات والمراكز البحثية",
      features: ["كمامات متخصصة", "قفازات واقية", "نظارات السلامة"],
    },
  ];

  return (
    <section
      className="py-20 lg:py-28 transition-colors duration-300"
      style={{ background: "var(--bg-secondary)" }}
    >
      <SectionContainer>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge
            className="mb-4 px-4 py-2 border transition-colors duration-300 font-medium"
            style={{
              background: "var(--primary-50)",
              borderColor: "var(--primary-200)",
              color: "var(--primary-700)",
            }}
          >
            <TrendingUp className="w-4 h-4 ml-2" />
            حلول متخصصة
          </Badge>
          <h2
            className="text-4xl lg:text-5xl font-bold mb-6 transition-colors duration-300"
            style={{ color: "var(--text-primary)" }}
          >
            حلول{" "}
            <span
              className="text-transparent bg-clip-text transition-colors duration-300"
              style={{ color: "var(--primary-700)" }}
            >
              متكاملة
            </span>{" "}
            لمختلف القطاعات
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto transition-colors duration-300"
            style={{ color: "var(--text-secondary)" }}
          >
            نقدم حلول سلامة مخصصة تلبي احتياجات مختلف القطاعات الصناعية
            والإنشائية
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <Card
                className="p-8 rounded-3xl border transition-all duration-500 hover:shadow-2xl transition-colors duration-300"
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border-primary)",
                }}
              >
                <div
                  className="w-16 h-16 rounded-2xl p-4 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 transition-colors duration-300"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  <solution.icon className="w-8 h-8 text-white" />
                </div>

                <h3
                  className="text-xl font-bold mb-4 transition-colors duration-300"
                  style={{ color: "var(--text-primary)" }}
                >
                  {solution.title}
                </h3>

                <p
                  className="mb-6 transition-colors duration-300"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {solution.description}
                </p>

                <ul className="space-y-2">
                  {solution.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-sm transition-colors duration-300"
                      style={{ color: "var(--text-tertiary)" }}
                    >
                      <Check className="w-4 h-4 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </SectionContainer>
    </section>
  );
};

// CTA Section
const CTASection = () => {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-gray-900 via-primary-900 to-gray-900 dark:from-gray-950 dark:via-primary-950 dark:to-gray-950 text-white">
      <SectionContainer>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            مستعدون لحمايتك
          </h2>
          <p className="text-lg text-gray-300 mb-12">
            تواصل مع فريقنا للحصول على استشارة مجانية حول أفضل حلول السلامة
            لعملك
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="group px-8 py-6 text-lg bg-white text-primary-600 hover:bg-gray-100"
            >
              <Link to="/contact">
                تواصل معنا
                <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary-600 px-8 py-6 text-lg"
            >
              <Link to="/quote">
                اطلب عرض سعر
                <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
              </Link>
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-gray-300 text-sm">
            <a
              href="tel:+201060917992"
              className="flex items-center gap-2 hover:text-white transition-all"
            >
              <Phone className="w-4 h-4" />
              <span style={{ direction: "ltr" }}>+2 010 609 179 92</span>
            </a>
            <a
              href="mailto:support@protacta.com"
              className="flex items-center gap-2 hover:text-white transition-all"
            >
              <Mail className="w-4 h-4" /> support@protacta.com
            </a>
            <a
              href="https://maps.google.com/"
              className="flex items-center gap-2 hover:text-white transition-all"
            >
              <MapPin className="w-4 h-4" /> كفر الدوار, محافظة البحيرة, مصر
            </a>
          </div>
        </motion.div>
      </SectionContainer>
    </section>
  );
};

// Main Home Page Component
export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center"
          >
            <Shield className="w-8 h-8 text-white" />
          </motion.div>
          <p className="text-gray-600 dark:text-gray-400">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
    >
      <HeroSection />
      <CategoriesSection />
      <ProductsSection />
      <BusinessSolutionsSection />
      <CTASection />
    </div>
  );
}

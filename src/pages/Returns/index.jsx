import { motion } from "framer-motion";
import {
  PageAnimation,
  fadeInUp,
  StaggerContainer,
  StaggerItem,
} from "../../animations";
import {
  RefreshCw,
  Package,
  Truck,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";

export default function ReturnsPage() {
  const returnSteps = [
    {
      icon: Package,
      title: "تفقد المنتج",
      description: "تأكد من أن المنتج غير مستخدم وبحالة الأصلية",
    },
    {
      icon: RefreshCw,
      title: "طلب الإرجاع",
      description: "اتصل بنا خلال 14 يوم من الاستلام لطلب الإرجاع",
    },
    {
      icon: Truck,
      title: "الشحن",
      description: "سنزودك بتعليمات الشحن لإرجاع المنتج",
    },
    {
      icon: CheckCircle,
      title: "المعالجة",
      description: "معالجة طلبك واسترداد المبلغ خلال 7 أيام عمل",
    },
  ];

  const returnConditions = [
    {
      type: "قابل للإرجاع",
      conditions: [
        "المنتج غير مستخدم",
        "في العبوة الأصلية",
        "خلال 14 يوم من الاستلام",
        "جميع الملحقات موجودة",
      ],
      icon: CheckCircle,
      color: "var(--success-500)",
    },
    {
      type: "غير قابل للإرجاع",
      conditions: [
        "المنتج المستخدم",
        "منتجات السلامة المفتوحة",
        "بعد 14 يوم من الاستلام",
        "المنتجات التالفة بسبب سوء الاستخدام",
      ],
      icon: XCircle,
      color: "var(--error-500)",
    },
  ];

  return (
    <PageAnimation
      className="min-h-screen transition-colors duration-300"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Hero Section */}
      <section
        className="relative py-20 md:py-28 overflow-hidden transition-colors duration-300"
        style={{ background: "var(--gradient-subtle)" }}
      >
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 transition-colors duration-300"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, var(--border-primary) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
              opacity: 0.03,
            }}
          />
        </div>

        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <motion.div
            className="text-center"
            variants={fadeInUp}
            initial="initial"
            animate="animate"
          >
            <motion.div
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-8 transition-colors duration-300 border"
              style={{
                background: "var(--primary-50)",
                borderColor: "var(--primary-200)",
                color: "var(--primary-700)",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <RefreshCw className="w-5 h-5" />
              <span className="font-semibold text-sm">
                سياسة الإرجاع والاستبدال
              </span>
            </motion.div>

            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 transition-colors duration-300"
              style={{ color: "var(--text-primary)" }}
            >
              سياسة{" "}
              <span
                style={{
                  background: "var(--gradient-primary)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                الإرجاع
              </span>
            </h1>

            <p
              className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed mb-8 transition-colors duration-300"
              style={{ color: "var(--text-secondary)" }}
            >
              نضمن لك رضا كامل عن مشترياتك مع سياسة إرجاع مرنة وعادلة
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section
        className="py-20 transition-colors duration-300"
        style={{ background: "var(--bg-primary)" }}
      >
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Return Steps */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2
              className="text-3xl font-bold text-center mb-12 transition-colors duration-300"
              style={{ color: "var(--text-primary)" }}
            >
              خطوات الإرجاع البسيطة
            </h2>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {returnSteps.map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <StaggerItem key={index}>
                    <motion.div
                      className="text-center p-6 rounded-2xl border transition-all duration-500"
                      style={{
                        background: "var(--bg-card)",
                        borderColor: "var(--border-primary)",
                      }}
                      whileHover={{ y: -5, scale: 1.02 }}
                    >
                      <div
                        className="w-12 h-12 mx-auto mb-4 rounded-xl flex items-center justify-center transition-colors duration-300"
                        style={{ background: "var(--primary-100)" }}
                      >
                        <IconComponent
                          className="w-6 h-6"
                          style={{ color: "var(--primary-600)" }}
                        />
                      </div>
                      <div
                        className="w-8 h-8 mx-auto mb-3 rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-300"
                        style={{
                          background: "var(--primary-500)",
                          color: "var(--text-on-primary)",
                        }}
                      >
                        {index + 1}
                      </div>
                      <h3
                        className="font-bold mb-2 transition-colors duration-300"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {step.title}
                      </h3>
                      <p
                        className="text-sm transition-colors duration-300"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {step.description}
                      </p>
                    </motion.div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </motion.div>

          {/* Return Conditions */}
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {returnConditions.map((condition, index) => {
              const IconComponent = condition.icon;
              return (
                <motion.div
                  key={index}
                  className="rounded-2xl p-8 border transition-all duration-300"
                  style={{
                    background: "var(--bg-card)",
                    borderColor: "var(--border-primary)",
                  }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <IconComponent
                      className="w-8 h-8"
                      style={{ color: condition.color }}
                    />
                    <h3
                      className="text-2xl font-bold transition-colors duration-300"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {condition.type}
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {condition.conditions.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="flex items-center gap-3 transition-colors duration-300"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ background: condition.color }}
                        ></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Additional Information */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            {[
              {
                icon: Clock,
                title: "فترة الإرجاع",
                content:
                  "14 يوم من تاريخ استلام المنتج. بالنسبة للمنتجات المعيبة، فترة الإرجاع 30 يوم.",
              },
              {
                icon: Truck,
                title: "تكاليف الشحن",
                content:
                  "نحن نتحمل تكاليف الشحن للإرجاع في حالة المنتجات المعيبة أو الخطأ من جهتنا.",
              },
              {
                icon: RefreshCw,
                title: "طرق الاسترداد",
                content:
                  "يتم استرداد المبلغ بنفس طريقة الدفع الأصلية خلال 7 أيام عمل من استلام المنتج المرتجع.",
              },
            ].map((item, index) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={index}
                  className="rounded-2xl p-8 border transition-all duration-300 hover:shadow-md"
                  style={{
                    background: "var(--bg-card)",
                    borderColor: "var(--border-primary)",
                  }}
                  whileHover={{ x: 10 }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300"
                      style={{ background: "var(--primary-100)" }}
                    >
                      <IconComponent
                        className="w-6 h-6"
                        style={{ color: "var(--primary-600)" }}
                      />
                    </div>
                    <h3
                      className="text-xl font-bold transition-colors duration-300"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p
                    className="leading-relaxed transition-colors duration-300"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {item.content}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Contact CTA */}
          <motion.div
            className="mt-16 p-8 rounded-2xl border text-center"
            style={{
              background: "var(--gradient-overlay)",
              borderColor: "var(--border-primary)",
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <RefreshCw
              className="w-12 h-12 mx-auto mb-4"
              style={{ color: "var(--primary-500)" }}
            />
            <h3
              className="text-2xl font-bold mb-4 transition-colors duration-300"
              style={{ color: "var(--text-primary)" }}
            >
              تحتاج إلى مساعدة في الإرجاع؟
            </h3>
            <p
              className="mb-6 transition-colors duration-300"
              style={{ color: "var(--text-secondary)" }}
            >
              فريق خدمة العملاء جاهز لمساعدتك في عملية الإرجاع والاستبدال
            </p>
            <motion.a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold transition-all duration-300"
              style={{
                background: "var(--gradient-primary)",
                color: "var(--text-on-primary)",
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Package className="w-5 h-5" />
              بدء عملية الإرجاع
            </motion.a>
          </motion.div>
        </div>
      </section>
    </PageAnimation>
  );
}

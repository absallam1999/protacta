import { motion } from "framer-motion";
import {
  PageAnimation,
  fadeInUp,
  StaggerContainer,
  StaggerItem,
} from "../../animations";
import {
  FileText,
  Scale,
  ShoppingCart,
  Shield,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

export default function TermsPage() {
  const importantPoints = [
    {
      icon: ShoppingCart,
      title: "الطلبات والدفع",
      description: "جميع الطلبات تخضع للتوفّر ويجب دفعها بالكامل قبل الشحن",
    },
    {
      icon: Shield,
      title: "الضمان والاسترجاع",
      description: "منتجاتنا مغطاة بضمان المصنع مع سياسة استرجاع خلال 14 يوم",
    },
    {
      icon: AlertTriangle,
      title: "المسؤولية",
      description:
        "المستخدم مسؤول عن الاستخدام الصحيح لمنتجات السلامة حسب التعليمات",
    },
  ];

  const termsSections = [
    {
      title: "القبول والشروط",
      content: `باستخدامك لموقع بروتاكـتا، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى عدم استخدام موقعنا أو خدماتنا.`,
    },
    {
      title: "المنتجات والأسعار",
      content: `جميع المنتجات المعروضة على الموقع تخضع للتوفّر. نحتفظ بالحق في تعديل الأسعار في أي وقت دون إشعار مسبق. الأسعار المعروضة تشمل الضريبة المضافة حسب القانون المصري.`,
    },
    {
      title: "الطلبات والشحن",
      content: `يتم تأكيد الطلب عند استلام الدفع الكامل. مدة الشحن تتراوح بين 2-7 أيام عمل حسب الموقع. نحن غير مسؤولين عن التأخيرات الناتجة عن ظروف خارجة عن إرادتنا.`,
    },
    {
      title: "الضمان والاسترجاع",
      content: `جميع المنتجات مغطاة بضمان المصنع. يمكنك إرجاع المنتجات غير المستخدمة خلال 14 يوم من الاستلام بشروط. المنتجات المستخدمة أو التالفة بسبب سوء الاستخدام غير قابلة للإرجاع.`,
    },
    {
      title: "الملكية الفكرية",
      content: `جميع المحتويات على الموقع بما في ذلك النصوص، الصور، الشعارات، والتصاميم محمية بحقوق الملكية الفكرية ولا يجوز استخدامها دون إذن كتابي مسبق.`,
    },
    {
      title: "تعديل الشروط",
      content: `نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت. سيتم إشعار المستخدمين بالتغييرات الجوهرية عبر البريد الإلكتروني أو من خلال الإعلان على الموقع.`,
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
              <Scale className="w-5 h-5" />
              <span className="font-semibold text-sm">الشروط والأحكام</span>
            </motion.div>

            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 transition-colors duration-300"
              style={{ color: "var(--text-primary)" }}
            >
              الشروط{" "}
              <span
                style={{
                  background: "var(--gradient-primary)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                والأحكام
              </span>
            </h1>

            <p
              className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed mb-8 transition-colors duration-300"
              style={{ color: "var(--text-secondary)" }}
            >
              يرجى قراءة الشروط والأحكام بعناية قبل استخدام موقع بروتاكـتا
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section
        className="py-20 transition-colors duration-300"
        style={{ background: "var(--bg-primary)" }}
      >
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Important Points */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {importantPoints.map((point, index) => {
              const IconComponent = point.icon;
              return (
                <StaggerItem key={index}>
                  <motion.div
                    className="text-center p-8 rounded-2xl border transition-all duration-500 hover:shadow-lg"
                    style={{
                      background: "var(--bg-card)",
                      borderColor: "var(--border-primary)",
                    }}
                    whileHover={{ y: -5 }}
                  >
                    <div
                      className="w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center transition-colors duration-300"
                      style={{ background: "var(--primary-100)" }}
                    >
                      <IconComponent
                        className="w-8 h-8"
                        style={{ color: "var(--primary-600)" }}
                      />
                    </div>
                    <h3
                      className="text-xl font-bold mb-4 transition-colors duration-300"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {point.title}
                    </h3>
                    <p
                      className="transition-colors duration-300"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {point.description}
                    </p>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          {/* Terms Sections */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {termsSections.map((section, index) => (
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
                    <CheckCircle
                      className="w-6 h-6"
                      style={{ color: "var(--primary-600)" }}
                    />
                  </div>
                  <h3
                    className="text-2xl font-bold transition-colors duration-300"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {section.title}
                  </h3>
                </div>
                <p
                  className="leading-relaxed transition-colors duration-300"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {section.content}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </PageAnimation>
  );
}

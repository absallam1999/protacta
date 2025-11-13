import { motion } from "framer-motion";
import {
  PageAnimation,
  fadeInUp,
  StaggerContainer,
  StaggerItem,
} from "../../animations";
import { Shield, Lock, Eye, UserCheck, Database, FileText } from "lucide-react";

export default function PrivacyPage() {
  const privacySections = [
    {
      icon: UserCheck,
      title: "جمع المعلومات",
      content:
        "نقوم بجمع المعلومات الضرورية فقط لتقديم خدمة أفضل وتحسين تجربة المستخدم.",
    },
    {
      icon: Lock,
      title: "حماية البيانات",
      content: "بياناتك محمية بأحدث تقنيات التشفير ولا نشاركها مع أطراف ثالثة.",
    },
    {
      icon: Eye,
      title: "الشفافية",
      content:
        "نحن شفافون تماماً حول كيفية استخدام بياناتك ويمكنك التحكم فيها في أي وقت.",
    },
  ];

  const dataCollection = [
    {
      category: "المعلومات الشخصية",
      items: ["الاسم الكامل", "البريد الإلكتروني", "رقم الهاتف", "العنوان"],
    },
    {
      category: "معلومات الدفع",
      items: ["طريقة الدفع", "عنوان الشحن", "تفاصيل الفاتورة"],
    },
    {
      category: "معلومات التصفح",
      items: ["عنوان IP", "نوع المتصفح", "الصفحات المزورة", "وقت الزيارة"],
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
              <Shield className="w-5 h-5" />
              <span className="font-semibold text-sm">سياسة الخصوصية</span>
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
                الخصوصية
              </span>
            </h1>

            <p
              className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed mb-8 transition-colors duration-300"
              style={{ color: "var(--text-secondary)" }}
            >
              نحن نحمي خصوصيتك ونسعى دائماً لتوفير بيئة آمنة لبياناتك الشخصية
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
          {/* Privacy Principles */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {privacySections.map((section, index) => {
              const IconComponent = section.icon;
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
                      {section.title}
                    </h3>
                    <p
                      className="transition-colors duration-300"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {section.content}
                    </p>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          {/* Data Collection Section */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <Database
                className="w-8 h-8"
                style={{ color: "var(--primary-500)" }}
              />
              <h2
                className="text-3xl font-bold transition-colors duration-300"
                style={{ color: "var(--text-primary)" }}
              >
                البيانات التي نجمعها
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {dataCollection.map((category, index) => (
                <motion.div
                  key={index}
                  className="rounded-2xl p-6 border transition-all duration-300"
                  style={{
                    background: "var(--bg-card)",
                    borderColor: "var(--border-primary)",
                  }}
                  whileHover={{ scale: 1.02 }}
                >
                  <h3
                    className="font-bold text-lg mb-4 transition-colors duration-300"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {category.category}
                  </h3>
                  <ul className="space-y-2">
                    {category.items.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="flex items-center gap-2 text-sm transition-colors duration-300"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <div className="w-2 h-2 rounded-full bg-primary-500"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Detailed Policy Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            {[
              {
                title: "كيف نستخدم معلوماتك",
                content:
                  "نستخدم معلوماتك لتقديم الخدمات المطلوبة، تحسين تجربة المستخدم، التواصل معك بشأن الطلبات والعروض، وتحسين خدماتنا بشكل مستمر.",
              },
              {
                title: "حماية البيانات",
                content:
                  "نستخدم أحدث تقنيات التشفير لحماية بياناتك الشخصية. جميع المعاملات محمية بنظام SSL مشفر، ولا يتم تخزين بيانات الدفع الحساسة على خوادمنا.",
              },
              {
                title: "مشاركة المعلومات",
                content:
                  "لا نبيع أو نؤجر أو نشارك معلوماتك الشخصية مع أطراف ثالثة إلا عندما يكون ذلك ضرورياً لتقديم الخدمة أو بموافقتك الصريحة.",
              },
              {
                title: "حقوقك",
                content:
                  "لديك الحق في الوصول إلى بياناتك الشخصية، تصحيحها، حذفها، أو تقييد معالجتها. يمكنك ممارسة هذه الحقوق من خلال التواصل معنا.",
              },
              {
                title: "التحديثات",
                content:
                  "قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر. سنقوم بإعلامك بأي تغييرات جوهرية عبر البريد الإلكتروني أو من خلال إشعار بارز على موقعنا.",
              },
            ].map((section, index) => (
              <motion.div
                key={index}
                className="rounded-2xl p-8 border transition-all duration-300 hover:shadow-md"
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border-primary)",
                }}
                whileHover={{ x: 10 }}
              >
                <h3
                  className="text-2xl font-bold mb-4 transition-colors duration-300"
                  style={{ color: "var(--text-primary)" }}
                >
                  {section.title}
                </h3>
                <p
                  className="leading-relaxed transition-colors duration-300"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {section.content}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Section */}
          <motion.div
            className="mt-16 p-8 rounded-2xl border text-center"
            style={{
              background: "var(--gradient-overlay)",
              borderColor: "var(--border-primary)",
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <FileText
              className="w-12 h-12 mx-auto mb-4"
              style={{ color: "var(--primary-500)" }}
            />
            <h3
              className="text-2xl font-bold mb-4 transition-colors duration-300"
              style={{ color: "var(--text-primary)" }}
            >
              لديك أسئلة حول الخصوصية؟
            </h3>
            <p
              className="mb-6 transition-colors duration-300"
              style={{ color: "var(--text-secondary)" }}
            >
              نحن هنا للإجابة على جميع استفساراتك حول حماية البيانات والخصوصية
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
              <Shield className="w-5 h-5" />
              تواصل معنا
            </motion.a>
          </motion.div>
        </div>
      </section>
    </PageAnimation>
  );
}

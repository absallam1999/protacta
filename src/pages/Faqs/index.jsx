import { motion, AnimatePresence } from "framer-motion";
import {
  PageAnimation,
  fadeInUp,
  StaggerContainer,
  StaggerItem,
} from "../../animations";
import {
  ChevronDown,
  HelpCircle,
  ShoppingCart,
  Truck,
  Shield,
  CreditCard,
  Package,
  User,
  Settings,
  Star,
  Clock,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function FAQsPage() {
  const [openCategory, setOpenCategory] = useState("ordering");
  const [openItems, setOpenItems] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState("");

  const toggleItem = (id) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id);
    } else {
      newOpenItems.add(id);
    }
    setOpenItems(newOpenItems);
  };

  const faqCategories = [
    {
      id: "ordering",
      name: "الطلبات والشراء",
      icon: ShoppingCart,
      questions: [
        {
          id: "order-1",
          question: "كيف يمكنني الطلب من بروتاكـتا؟",
          answer:
            "يمكنك الطلب عبر موقعنا الإلكتروني بخطوات بسيطة: اختر المنتجات، أضفها للسلة، املأ معلومات الشحن والدفع، ثم تأكيد الطلب. يمكنك أيضاً الطلب عبر الهاتف على الرقم +201060917992 من الساعة 9 صباحاً حتى 11 مساءً.",
        },
        {
          id: "order-2",
          question: "ما هي طرق الدفع المتاحة؟",
          answer:
            "نقبل التحويل البنكي، وبطاقات الائتمان وعبر بوابات الدفع الإلكتروني الآمنة. جميع معاملات الدفع الإلكتروني مشفرة وآمنة 100%.",
        },
        {
          id: "order-3",
          question: "هل يمكنني تعديل طلبي بعد التأكيد؟",
          answer:
            "نعم، يمكنك تعديل الطلب خلال ساعتين من التأكيد. بعد ذلك، يرجى التواصل مع خدمة العملاء فوراً على الرقم +201060917992 وسنحاول مساعدتك في تعديل الطلب إن أمكن.",
        },
        {
          id: "order-4",
          question: "كيف يمكنني تتبع طلبي؟",
          answer:
            "بعد تأكيد الطلب، ستتلقى رسالة بريد إلكتروني او رسالو على واتساب تحتوي على رقم التتبع مع تحديثات مباشرة عن حالة الشحن.",
        },
        {
          id: "order-5",
          question: "هل يمكنني إلغاء الطلب؟",
          answer:
            "نعم، يمكنك إلغاء الطلب خلال 24 ساعة من تأكيده دون أي رسوم. بعد هذه المدة، يرجى التواصل مع خدمة العملاء وسنقوم بمعالجة طلب الإلغاء خلال 24 ساعة عمل.",
        },
      ],
    },
    {
      id: "shipping",
      name: "الشحن والتوصيل",
      icon: Truck,
      questions: [
        {
          id: "ship-1",
          question: "ما هي مدة التوصيل؟",
          answer:
            "مدة التوصيل تتراوح بين 2-7 أيام عمل حسب الموقع. في القاهرة الكبرى 2-3 أيام، المحافظات 3-7 أيام. يتم تأكيد موعد التوصيل النهائي عند معالجة الطلب.",
        },
        {
          id: "ship-2",
          question: "ما هي تكلفة الشحن؟",
          answer:
            "الشحن مجاني للطلبات فوق 1000 جنيه. للطلبات الأقل، تتراوح تكلفة الشحن بين 30-80 جنيه حسب الموقع. يمكنك حساب تكلفة الشحن الدقيقة أثناء عملية الشراء.",
        },
        {
          id: "ship-3",
          question: "هل تقدمون شحن سريع؟",
          answer:
            "نعم، نقدم خدمة الشحن السريع خلال 24 ساعة في القاهرة الكبرى بتكلفة إضافية 50 جنيهاً. هذه الخدمة متاحة للطلبات قبل الساعة 12 ظهراً.",
        },
        {
          id: "ship-4",
          question: "هل تقدمون الشحن الدولي؟",
          answer:
            "حالياً نقدم خدمات الشحن داخل مصر فقط. نحن نعمل على توسعة خدماتنا لتشمل الدول العربية قريباً.",
        },
        {
          id: "ship-5",
          question: "ماذا لو لم أكن في المنزل وقت التوصيل؟",
          answer:
            "سيتصل بك مندوب التوصيل قبل الوصول. إذا لم تكن متاحاً، يمكنك تحديد موعد آخر أو استلام الطلب خلال 3 أيام عمل.",
        },
      ],
    },
    {
      id: "products",
      name: "المنتجات والجودة",
      icon: Package,
      questions: [
        {
          id: "prod-1",
          question: "هل منتجاتكم أصلية ومعتمدة؟",
          answer:
            "نعم، جميع منتجاتنا أصلية 100% ومعتمدة من الجهات المختصة محلياً ودولياً. نحن نوفر شهادات الجودة مع كل منتج وضمان من الشركة المصنعة.",
        },
        {
          id: "prod-2",
          question: "ما هي فترة ضمان المنتجات؟",
          answer:
            "تختلف فترة الضمان حسب نوع المنتج، وتتراوح بين 6 أشهر إلى 3 سنوات. تفاصيل الضمان مرفقة مع كل منتج ويمكنك الاطلاع عليها في صفحة المنتج.",
        },
        {
          id: "prod-3",
          question: "هل تقدمون منتجات مخصصة للشركات؟",
          answer:
            "نعم، نوفر حلولاً مخصصة للشركات والمصانع بأسعار تنافسية وخدمة شاملة تشمل التدريب والدعم الفني. اتصل بقسم المبيعات الشركة على الرقم +201060917992.",
        },
        {
          id: "prod-4",
          question: "كيف يمكنني معرفة توفر المنتج؟",
          answer:
            "جميع المنتجات المعروضة على الموقع متوفرة حالياً. إذا كان المنتج غير متوفر، سيظهر لك خيار 'الإشعار عند التوفر' حيث يمكنك إدخال بريدك الإلكتروني ليصلك تنبيه عند توفر المنتج.",
        },
        {
          id: "prod-5",
          question: "هل تقدمون عينات من المنتجات؟",
          answer:
            "نعم، نقدم عينات مجانية لبعض المنتجات للعملاء الجدد. للاستفادة من هذه الخدمة، اتصل بفريق المبيعات على الرقم +201060917992.",
        },
      ],
    },
    {
      id: "warranty",
      name: "الضمان والإرجاع",
      icon: Shield,
      questions: [
        {
          id: "return-1",
          question: "ما هي سياسة الإرجاع والاستبدال؟",
          answer:
            "يمكنك إرجاع المنتجات غير المستخدمة خلال 14 يوم من الاستلام. المنتجات المعيوبة يمكن إرجاعها خلال 30 يوم. يجب أن تكون المنتجات في حالتها الأصلية مع جميع الملحقات والتغليف.",
        },
        {
          id: "return-2",
          question: "كيف يمكنني المطالبة بالضمان؟",
          answer:
            "اتصل بنا عبر الهاتف أو البريد الإلكتروني مع تقديم فاتورة الشراء وصور للمشكلة. سنقوم بمعالجة طلبك خلال 48 ساعة وسنوجهك لأقرب مركز صيانة معتمد.",
        },
        {
          id: "return-3",
          question: "من يتحمل تكاليف الشحن في حالة الإرجاع؟",
          answer:
            "نحن نتحمل تكاليف الشحن في حالة المنتجات المعيوبة أو الخطأ من جهتنا. في حالات أخرى، يتحمل العميل تكاليف الشحن. يمكنك إرجاع المنتجات في أي فرع من فروعنا مجاناً.",
        },
        {
          id: "return-4",
          question: "ما هي مدة معالجة طلبات الإرجاع؟",
          answer:
            "تتم معالجة طلبات الإرجاع خلال 3-5 أيام عمل من استلام المنتج. سيتم إعادة المبلغ خلال 7-10 أيام عمل إلى نفس طريقة الدفع الأصلية.",
        },
        {
          id: "return-5",
          question: "هل يمكنني استبدال المنتج بآخر؟",
          answer:
            "نعم، يمكنك استبدال المنتج بآخر خلال 14 يوم من الاستلام بشرط أن يكون بنفس القيمة أو أعلى. الفرق في القيمة يتم دفعه أو استرداده حسب الحالة.",
        },
      ],
    },
    {
      id: "account",
      name: "الحساب والمعلومات",
      icon: User,
      questions: [
        {
          id: "acc-1",
          question: "كيف يمكنني إنشاء حساب؟",
          answer:
            "يمكنك إنشاء حساب بسهولة عن طريق النقر على 'تسجيل حساب' في أعلى الموقع وإدخال بريدك الإلكتروني وكلمة المرور. يمكنك أيضاً التسجيل باستخدام حساب Google أو Facebook.",
        },
        {
          id: "acc-2",
          question: "ماذا أفعل إذا نسيت كلمة المرور؟",
          answer:
            "انقر على 'نسيت كلمة المرور' في صفحة تسجيل الدخول وأدخل بريدك الإلكتروني. سنرسل لك رابطاً لإعادة تعيين كلمة المرور خلال دقائق.",
        },
        {
          id: "acc-3",
          question: "كيف يمكنني تحديث معلومات الحساب؟",
          answer:
            "يمكنك تحديث معلوماتك الشخصية وعناوين الشحن من خلال الدخول إلى حسابك والنقر على 'معلوماتي' أو 'إعدادات الحساب'.",
        },
        {
          id: "acc-4",
          question: "هل يمكنني حذف حسابي؟",
          answer:
            "نعم، يمكنك طلب حذف حسابك من خلال إعدادات الحساب. يرجى ملاحظة أن هذا الإجراء نهائي وسيتم حذف جميع بياناتك الشخصية وفقاً لسياسة الخصوصية.",
        },
      ],
    },
    {
      id: "technical",
      name: "الدعم الفني",
      icon: Settings,
      questions: [
        {
          id: "tech-1",
          question: "ما هي ساعات عمل خدمة العملاء؟",
          answer:
            "خدمة العملاء متاحة من الساعة 9 صباحاً حتى 11 مساءً طوال أيام الأسبوع، بما في ذلك العطلات الرسمية. يمكنك التواصل عبر الهاتف أو البريد الإلكتروني أو الدردشة المباشرة.",
        },
        {
          id: "tech-2",
          question: "كيف يمكنني الإبلاغ عن مشكلة فنية في الموقع؟",
          answer:
            "إذا واجهت أي مشكلة فنية، يرجى التواصل معنا على البريد الإلكتروني support@protakta.com مع وصف للمشكلة وصور إن أمكن. سنقوم بحلها في أقرب وقت ممكن.",
        },
        {
          id: "tech-3",
          question: "هل تطبيقكم متاح على متاجر التطبيقات؟",
          answer:
            "نعم، تطبيق بروتاكـتا متاح للتحميل مجاناً من متجر App Store وGoogle Play. يمكنك التسجيل باستخدام نفس بيانات حسابك على الموقع.",
        },
        {
          id: "tech-4",
          question: "ما هي متصفحات الإنترنت المدعومة؟",
          answer:
            "يدعم موقعنا أحدث إصدارات Chrome, Firefox, Safari, Edge. نوصي بتحديث المتصفح إلى أحدث إصدار للحصول على أفضل تجربة استخدام.",
        },
      ],
    },
  ];

  // Filter questions based on search term
  const filteredCategories = faqCategories
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (q) =>
          q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
          q.answer.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    }))
    .filter((category) => category.questions.length > 0);

  // Get current category - fix the issue here
  const getCurrentCategory = () => {
    // If there are filtered categories, try to find the currently open category
    const current = filteredCategories.find((cat) => cat.id === openCategory);
    // If current category is not found in filtered results, use the first available category
    return current || filteredCategories[0];
  };

  const currentCategory = getCurrentCategory();

  // Reset openCategory when search results change and current category is not available
  useEffect(() => {
    if (
      filteredCategories.length > 0 &&
      !filteredCategories.find((cat) => cat.id === openCategory)
    ) {
      setOpenCategory(filteredCategories[0].id);
    }
  }, [filteredCategories, openCategory]);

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
              <HelpCircle className="w-5 h-5" />
              <span className="font-semibold text-sm">الأسئلة الشائعة</span>
            </motion.div>

            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 transition-colors duration-300"
              style={{ color: "var(--text-primary)" }}
            >
              الأسئلة{" "}
              <span
                style={{
                  background: "var(--gradient-primary)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                الشائعة
              </span>
            </h1>

            <p
              className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed mb-8 transition-colors duration-300"
              style={{ color: "var(--text-secondary)" }}
            >
              كل ما تحتاج معرفته عن التسوق والدفع والشحن والضمان في بروتاكـتا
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
          {/* Search Bar */}
          <motion.div
            className="max-w-2xl mx-auto mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="relative">
              <input
                type="text"
                placeholder="ابحث في الأسئلة الشائعة..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-4 pr-12 rounded-2xl border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border-primary)",
                  color: "var(--text-primary)",
                }}
              />
              <HelpCircle
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5"
                style={{ color: "var(--text-tertiary)" }}
              />
            </div>
            {searchTerm && (
              <motion.p
                className="text-center mt-4 transition-colors duration-300"
                style={{ color: "var(--text-secondary)" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                تم العثور على {currentCategory?.questions?.length || 0} نتيجة
                {filteredCategories.length > 1 &&
                  ` في ${filteredCategories.length} فئة`}
              </motion.p>
            )}
          </motion.div>

          {/* Category Tabs */}
          {filteredCategories.length > 0 && (
            <motion.div
              className="flex flex-wrap gap-4 justify-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {filteredCategories.map((category) => {
                const IconComponent = category.icon;
                const isActive = openCategory === category.id;

                return (
                  <motion.button
                    key={category.id}
                    onClick={() => setOpenCategory(category.id)}
                    className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-semibold transition-all duration-300 border ${
                      isActive
                        ? "text-white shadow-lg"
                        : "hover:bg-bg-secondary"
                    }`}
                    style={{
                      background: isActive
                        ? "var(--gradient-primary)"
                        : "var(--bg-card)",
                      borderColor: isActive
                        ? "var(--primary-500)"
                        : "var(--border-primary)",
                      color: isActive
                        ? "var(--text-on-primary)"
                        : "var(--text-primary)",
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <IconComponent className="w-5 h-5" />
                    {category.name}
                    <span
                      className="text-xs px-2 py-1 rounded-full"
                      style={{
                        background: isActive
                          ? "rgba(255,255,255,0.2)"
                          : "var(--primary-100)",
                        color: isActive
                          ? "var(--text-on-primary)"
                          : "var(--primary-800)",
                      }}
                    >
                      {category.questions.length}
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>
          )}

          {/* FAQ Items */}
          {currentCategory &&
          currentCategory.questions &&
          currentCategory.questions.length > 0 ? (
            <StaggerContainer className="space-y-4">
              {currentCategory.questions.map((faq, index) => (
                <StaggerItem key={faq.id}>
                  <motion.div
                    className="rounded-2xl border transition-all duration-300 overflow-hidden"
                    style={{
                      background: "var(--bg-card)",
                      borderColor: "var(--border-primary)",
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <button
                      onClick={() => toggleItem(faq.id)}
                      className="w-full text-right p-6 flex items-center justify-between gap-4 transition-colors duration-300 hover:bg-bg-secondary"
                      style={{
                        background: "var(--bg-card)",
                        color: "var(--text-primary)",
                      }}
                    >
                      <span className="font-semibold text-lg flex-1">
                        {faq.question}
                      </span>
                      <motion.div
                        animate={{ rotate: openItems.has(faq.id) ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown
                          className="w-5 h-5 transition-colors duration-300"
                          style={{ color: "var(--text-tertiary)" }}
                        />
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {openItems.has(faq.id) && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div
                            className="px-6 pb-6 border-t"
                            style={{ borderColor: "var(--border-primary)" }}
                          >
                            <p
                              className="pt-4 leading-relaxed transition-colors duration-300"
                              style={{ color: "var(--text-secondary)" }}
                            >
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          ) : filteredCategories.length === 0 ? (
            // No Results Message
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <HelpCircle
                className="w-16 h-16 mx-auto mb-4"
                style={{ color: "var(--text-tertiary)" }}
              />
              <h3
                className="text-2xl font-bold mb-2 transition-colors duration-300"
                style={{ color: "var(--text-primary)" }}
              >
                لم نعثر على نتائج
              </h3>
              <p
                className="transition-colors duration-300"
                style={{ color: "var(--text-secondary)" }}
              >
                حاول استخدام كلمات بحث أخرى أو تصفح الفئات المختلفة
              </p>
            </motion.div>
          ) : null}

          {/* Contact CTA */}
          <motion.div
            className="mt-16 p-8 rounded-2xl border text-center"
            style={{
              background: "var(--gradient-overlay)",
              borderColor: "var(--border-primary)",
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="flex justify-center gap-4 mb-6">
              <HelpCircle
                className="w-8 h-8"
                style={{ color: "var(--primary-500)" }}
              />
            </div>
            <h3
              className="text-2xl font-bold mb-4 transition-colors duration-300"
              style={{ color: "var(--text-primary)" }}
            >
              لم تجد إجابتك؟
            </h3>
            <p
              className="mb-6 max-w-2xl mx-auto transition-colors duration-300"
              style={{ color: "var(--text-secondary)" }}
            >
              فريق الدعم لدينا جاهز للإجابة على جميع استفساراتك على مدار الساعة.
              نحن هنا لمساعدتك في أي وقت ومن خلال قنوات متعددة للتواصل.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
                <CreditCard className="w-5 h-5" />
                تواصل معنا
              </motion.a>
              <motion.a
                href="tel:+201060917992"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold transition-all duration-300 border"
                style={{
                  borderColor: "var(--primary-500)",
                  color: "var(--primary-500)",
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span style={{ direction: "ltr" }}>+20 106 091 7992</span>
              </motion.a>
              <motion.a
                href="mailto:support@protakta.com"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold transition-all duration-300 border"
                style={{
                  borderColor: "var(--primary-500)",
                  color: "var(--primary-500)",
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                support@protakta.com
              </motion.a>
            </div>
            <div className="mt-6 flex flex-wrap gap-6 justify-center text-sm">
              <div className="flex items-center gap-2">
                <Clock
                  className="w-4 h-4"
                  style={{ color: "var(--primary-500)" }}
                />
                <span style={{ color: "var(--text-secondary)" }}>
                  خدمة العملاء: 9 ص - 11 م
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Star
                  className="w-4 h-4"
                  style={{ color: "var(--primary-500)" }}
                />
                <span style={{ color: "var(--text-secondary)" }}>
                  متوسط وقت الرد: أقل من 5 دقائق
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageAnimation>
  );
}

'use client';

import { motion } from 'framer-motion';
import { useAppStore } from '@/store/app-store';
import {
  FileText, Download, Eye, Globe, Shield, Zap, Star, Users, Award, ChevronLeft,
  Layout, Palette, Sparkles, CheckCircle2, ArrowRight, Monitor, Smartphone, Tablet
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

export function LandingPage() {
  const { setCurrentPage, setAuthMode } = useAppStore();

  const handleGetStarted = () => {
    setAuthMode('register');
    setCurrentPage('auth');
  };

  const handleLogin = () => {
    setAuthMode('login');
    setCurrentPage('auth');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <Navbar onGetStarted={handleGetStarted} onLogin={handleLogin} />

      {/* Hero Section */}
      <HeroSection onGetStarted={handleGetStarted} />

      {/* Templates Preview */}
      <TemplatesSection />

      {/* Features */}
      <FeaturesSection />

      {/* Stats */}
      <StatsSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* CTA */}
      <CTASection onGetStarted={handleGetStarted} />

      {/* Footer */}
      <Footer />
    </div>
  );
}

function Navbar({ onGetStarted, onLogin }: { onGetStarted: () => void; onLogin: () => void }) {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky top-0 z-50 glass border-b border-white/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#0F4C81] to-[#42A5F5] rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">سيرة برو</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-[#0F4C81] transition-colors">المميزات</a>
            <a href="#templates" className="text-sm text-muted-foreground hover:text-[#0F4C81] transition-colors">القوالب</a>
            <a href="#testimonials" className="text-sm text-muted-foreground hover:text-[#0F4C81] transition-colors">آراء المستخدمين</a>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={onLogin} className="text-[#0F4C81] hover:bg-[#0F4C81]/10">
              تسجيل الدخول
            </Button>
            <Button
              onClick={onGetStarted}
              className="bg-gradient-to-r from-[#0F4C81] to-[#1E88E5] text-white rounded-xl hover:shadow-lg hover:shadow-[#0F4C81]/25 transition-all"
            >
              ابدأ مجاناً
            </Button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

function HeroSection({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#0F4C81]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#42A5F5]/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#1E88E5]/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center lg:text-right"
          >
            <div className="inline-flex items-center gap-2 bg-[#0F4C81]/10 text-[#0F4C81] rounded-full px-4 py-2 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              منصة متكاملة لإنشاء السير الذاتية
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              أنشئ سيرتك الذاتية
              <span className="gradient-text block mt-2">الاحترافية</span>
              <span className="block text-3xl sm:text-4xl lg:text-5xl mt-2 text-muted-foreground">خلال دقائق</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0 lg:mr-0">
              منصة احترافية لإنشاء السير الذاتية بتصاميم عصرية مع معاينة مباشرة وتصدير PDF
              بجودة عالية. دعم كامل للعربية والإنجليزية.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                onClick={onGetStarted}
                className="bg-gradient-to-r from-[#0F4C81] to-[#1E88E5] text-white rounded-2xl px-8 h-14 text-lg hover:shadow-xl hover:shadow-[#0F4C81]/25 transition-all group"
              >
                ابدأ الآن مجاناً
                <ChevronLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-2xl px-8 h-14 text-lg border-[#0F4C81]/20 text-[#0F4C81] hover:bg-[#0F4C81]/5"
              >
                <Eye className="w-5 h-5 ml-2" />
                شاهد العرض
              </Button>
            </div>

            <div className="flex items-center gap-6 mt-8 justify-center lg:justify-start">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span className="text-sm text-muted-foreground">مجاني بالكامل</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span className="text-sm text-muted-foreground">بدون تسجيل</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span className="text-sm text-muted-foreground">تصدير PDF</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              {/* Mock CV Preview */}
              <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-100 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="flex gap-4">
                  <div className="w-24 h-24 bg-gradient-to-br from-[#0F4C81] to-[#42A5F5] rounded-xl flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">م.أ</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-[#1F2937]">محمد أحمد العلي</h3>
                    <p className="text-[#0F4C81] text-sm font-medium">ممرض متخصص - Bachelor of Nursing</p>
                    <div className="mt-2 space-y-1">
                      <p className="text-xs text-gray-500">+966 50 123 4567</p>
                      <p className="text-xs text-gray-500">mohammed@email.com</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 space-y-3">
                  <div>
                    <div className="h-2 bg-[#0F4C81] rounded-full w-16 mb-2" />
                    <div className="h-1.5 bg-gray-100 rounded-full w-full" />
                    <div className="h-1.5 bg-gray-100 rounded-full w-4/5 mt-1" />
                  </div>
                  <div>
                    <div className="h-2 bg-[#1E88E5] rounded-full w-20 mb-2" />
                    <div className="h-1.5 bg-gray-100 rounded-full w-full" />
                    <div className="h-1.5 bg-gray-100 rounded-full w-3/4 mt-1" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <div className="h-1.5 bg-[#0F4C81]/20 rounded-full w-full" />
                      <div className="h-1.5 bg-[#0F4C81]/20 rounded-full w-4/5 mt-1" />
                    </div>
                    <div>
                      <div className="h-1.5 bg-[#42A5F5]/20 rounded-full w-full" />
                      <div className="h-1.5 bg-[#42A5F5]/20 rounded-full w-3/4 mt-1" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -left-4 bg-white rounded-xl shadow-lg px-3 py-2 flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-[#0F4C81]" />
                <span className="text-xs font-medium">PDF جاهز</span>
              </motion.div>

              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg px-3 py-2 flex items-center gap-2"
              >
                <Globe className="w-4 h-4 text-[#1E88E5]" />
                <span className="text-xs font-medium">عربي + إنجليزي</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TemplatesSection() {
  const templates = [
    {
      name: 'Medical Infographic',
      nameAr: 'الإنفوجرافيك الطبي',
      color: 'from-[#0F4C81] to-[#1E88E5]',
      popular: true,
    },
    {
      name: 'Professional Classic',
      nameAr: 'الكلاسيكي الاحترافي',
      color: 'from-[#1E3A5F] to-[#4A90D9]',
      popular: false,
    },
    {
      name: 'Modern Minimal',
      nameAr: 'العصري البسيط',
      color: 'from-[#2C3E50] to-[#3498DB]',
      popular: false,
    },
    {
      name: 'Creative Bold',
      nameAr: 'الإبداعي الجريء',
      color: 'from-[#0D47A1] to-[#42A5F5]',
      popular: false,
    },
  ];

  return (
    <section id="templates" className="py-20 bg-white/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeInUp} className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            قوالب <span className="gradient-text">احترافية</span> متنوعة
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            اختر من بين مجموعة من القوالب المصممة بعناية لتناسب مختلف المجالات والتخصصات
          </p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {templates.map((template, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <Card className="group cursor-pointer border-0 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className={`h-48 bg-gradient-to-br ${template.color} p-6 flex items-end`}>
                  <div className="w-full">
                    {template.popular && (
                      <div className="inline-block bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-lg mb-2">
                        الأكثر شعبية
                      </div>
                    )}
                    <div className="bg-white/20 rounded-lg p-3 backdrop-blur-sm">
                      <div className="h-2 bg-white/60 rounded-full w-2/3 mb-2" />
                      <div className="h-1.5 bg-white/40 rounded-full w-full mb-1" />
                      <div className="h-1.5 bg-white/40 rounded-full w-4/5" />
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold text-sm">{template.nameAr}</h3>
                  <p className="text-xs text-muted-foreground">{template.name}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: <Layout className="w-6 h-6" />,
      title: 'محرر مباشر',
      description: 'عدّل سيرتك الذاتية وشاهد التغييرات فوراً في الوقت الفعلي بدون أي تأخير',
    },
    {
      icon: <Download className="w-6 h-6" />,
      title: 'تصدير PDF احترافي',
      description: 'صمم سيرتك الذاتية بصيغة PDF جاهزة للطباعة بحجم A4 وجودة 300 DPI',
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'عربي وإنجليزي',
      description: 'دعم كامل للغة العربية RTL والإنجليزية LTR مع إمكانية التبديل السريع',
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: 'قوالب متعددة',
      description: 'اختر من بين قوالب احترافية مصممة بعناية لتناسب مختلف التخصصات والمجالات',
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'حفظ آمن',
      description: 'يتم حفظ بياناتك بشكل آمن ومشفر تلقائياً حتى لا تفقد أي تعديل قمت به',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'سريع وسهل',
      description: 'أنشئ سيرتك الذاتية الاحترافية خلال دقائق فقط بدون أي خبرة تقنية مطلوبة',
    },
  ];

  return (
    <section id="features" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeInUp} className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            مميزات <span className="gradient-text">استثنائية</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            كل ما تحتاجه لإنشاء سيرة ذاتية احترافية في مكان واحد
          </p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <Card className="group h-full border-0 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#0F4C81]/10 to-[#42A5F5]/10 rounded-2xl flex items-center justify-center mb-4 text-[#0F4C81] group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    { value: '50,000+', label: 'سيرة ذاتية تم إنشاؤها', icon: <FileText className="w-5 h-5" /> },
    { value: '25,000+', label: 'مستخدم نشط', icon: <Users className="w-5 h-5" /> },
    { value: '4.9/5', label: 'تقييم المستخدمين', icon: <Star className="w-5 h-5" /> },
    { value: '99.9%', label: 'وقت التشغيل', icon: <Award className="w-5 h-5" /> },
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-[#0F4C81] to-[#1E88E5] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-40 h-40 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center text-white"
            >
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                {stat.icon}
              </div>
              <div className="text-3xl sm:text-4xl font-bold mb-1">{stat.value}</div>
              <div className="text-white/70 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      name: 'سارة المنصور',
      role: 'ممرضة متخصصة',
      text: 'منصة رائعة! أنشأت سيرتي الذاتية خلال 10 دقائق وحصلت على الوظيفة التي أحلم بها. التصميم الطبي احترافي جداً.',
      rating: 5,
    },
    {
      name: 'أحمد الراشد',
      role: 'مهندس برمجيات',
      text: 'أفضل منشئ سيرة ذاتية استخدمته. دعم اللغة العربية ممتاز والتصدير PDF بجودة عالية جداً.',
      rating: 5,
    },
    {
      name: 'نورة العتيبي',
      role: 'طبيبة أطفال',
      text: 'القالب الطبي الإنفاوجرافيك رائع ومميز. أنصح به بشدة لكل من يعمل في المجال الطبي.',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-white/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeInUp} className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            ماذا يقول <span className="gradient-text">مستخدمونا</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            آلاف المستخدمين الراضين عن تجربتهم مع سيرة برو
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <Card className="h-full border-0 shadow-md hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{testimonial.text}</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#0F4C81] to-[#42A5F5] rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">{testimonial.name[0]}</span>
                    </div>
                    <div>
                      <p className="font-bold text-sm">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-br from-[#0F4C81] to-[#1E88E5] rounded-3xl p-12 relative overflow-hidden"
        >
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -translate-x-1/3 translate-y-1/3" />
          </div>

          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              ابدأ في إنشاء سيرتك الذاتية الآن
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
              انضم لآلاف المستخدمين الذين أنشأوا سيرهم الذاتية الاحترافية معنا
            </p>
            <Button
              size="lg"
              onClick={onGetStarted}
              className="bg-white text-[#0F4C81] rounded-2xl px-8 h-14 text-lg font-bold hover:bg-gray-100 hover:shadow-xl transition-all group"
            >
              ابدأ مجاناً الآن
              <ChevronLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#0F4C81] to-[#42A5F5] rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">سيرة برو</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              منصة متكاملة لإنشاء السير الذاتية الاحترافية بتصاميم عصرية وجودة عالية.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">الرئيسية</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">المميزات</a></li>
              <li><a href="#templates" className="hover:text-white transition-colors">القوالب</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">آراء المستخدمين</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">الدعم</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">مركز المساعدة</a></li>
              <li><a href="#" className="hover:text-white transition-colors">تواصل معنا</a></li>
              <li><a href="#" className="hover:text-white transition-colors">الأسئلة الشائعة</a></li>
              <li><a href="#" className="hover:text-white transition-colors">الشروط والأحكام</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">التوافق</h4>
            <div className="flex gap-3">
              <Monitor className="w-8 h-8 text-gray-400 hover:text-white transition-colors" />
              <Smartphone className="w-8 h-8 text-gray-400 hover:text-white transition-colors" />
              <Tablet className="w-8 h-8 text-gray-400 hover:text-white transition-colors" />
            </div>
            <p className="text-gray-400 text-sm mt-3">متوافق مع جميع الأجهزة والمتصفحات</p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} سيرة برو | SeerahPro. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/app-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { FileText, Mail, Lock, User, ArrowRight, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export function AuthPage() {
  const { authMode, setAuthMode, setCurrentPage, login } = useAppStore();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (authMode === 'register') {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        const data = await res.json();
        if (!res.ok) {
          toast.error(data.error || 'حدث خطأ');
          return;
        }
        login(data.user);
        toast.success('تم إنشاء الحساب بنجاح!');
      } else if (authMode === 'login') {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: form.email, password: form.password }),
        });
        const data = await res.json();
        if (!res.ok) {
          toast.error(data.error || 'بيانات الدخول غير صحيحة');
          return;
        }
        login(data.user);
        toast.success('تم تسجيل الدخول بنجاح!');
      } else {
        toast.success('تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني');
      }
    } catch {
      toast.error('حدث خطأ في الاتصال');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F8FBFF] to-[#E8F4FD] p-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#0F4C81]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#42A5F5]/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative"
      >
        {/* Back button */}
        <Button
          variant="ghost"
          onClick={() => setCurrentPage('landing')}
          className="mb-4 text-muted-foreground hover:text-[#0F4C81]"
        >
          <ArrowRight className="w-4 h-4 ml-2" />
          العودة للرئيسية
        </Button>

        <Card className="border-0 shadow-2xl rounded-3xl overflow-hidden">
          <CardHeader className="text-center pb-2 pt-8">
            <div className="w-16 h-16 bg-gradient-to-br from-[#0F4C81] to-[#42A5F5] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold gradient-text">CV Master Pro</h1>
            <p className="text-muted-foreground text-sm mt-1">
              {authMode === 'login' && 'تسجيل الدخول إلى حسابك'}
              {authMode === 'register' && 'إنشاء حساب جديد'}
              {authMode === 'forgot' && 'إعادة تعيين كلمة المرور'}
            </p>
          </CardHeader>

          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence mode="wait">
                {authMode === 'register' && (
                  <motion.div
                    key="name"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <Label htmlFor="name" className="text-sm font-medium">الاسم الكامل</Label>
                    <div className="relative mt-1">
                      <User className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="name"
                        placeholder="أدخل اسمك الكامل"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="pr-10 rounded-xl h-12 border-gray-200 focus:border-[#0F4C81]"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div>
                <Label htmlFor="email" className="text-sm font-medium">البريد الإلكتروني</Label>
                <div className="relative mt-1">
                  <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="example@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="pr-10 rounded-xl h-12 border-gray-200 focus:border-[#0F4C81]"
                    dir="ltr"
                  />
                </div>
              </div>

              {authMode !== 'forgot' && (
                <div>
                  <Label htmlFor="password" className="text-sm font-medium">كلمة المرور</Label>
                  <div className="relative mt-1">
                    <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="أدخل كلمة المرور"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      className="pr-10 pl-10 rounded-xl h-12 border-gray-200 focus:border-[#0F4C81]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-[#0F4C81]"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              {authMode === 'login' && (
                <div className="text-left">
                  <button
                    type="button"
                    onClick={() => setAuthMode('forgot')}
                    className="text-xs text-[#0F4C81] hover:underline"
                  >
                    نسيت كلمة المرور؟
                  </button>
                </div>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#0F4C81] to-[#1E88E5] text-white rounded-xl h-12 text-base font-medium hover:shadow-lg hover:shadow-[#0F4C81]/25 transition-all"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    {authMode === 'login' && 'تسجيل الدخول'}
                    {authMode === 'register' && 'إنشاء حساب'}
                    {authMode === 'forgot' && 'إرسال رابط إعادة التعيين'}
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm">
              {authMode === 'login' && (
                <p className="text-muted-foreground">
                  ليس لديك حساب؟{' '}
                  <button onClick={() => setAuthMode('register')} className="text-[#0F4C81] font-medium hover:underline">
                    إنشاء حساب
                  </button>
                </p>
              )}
              {authMode === 'register' && (
                <p className="text-muted-foreground">
                  لديك حساب بالفعل؟{' '}
                  <button onClick={() => setAuthMode('login')} className="text-[#0F4C81] font-medium hover:underline">
                    تسجيل الدخول
                  </button>
                </p>
              )}
              {authMode === 'forgot' && (
                <p className="text-muted-foreground">
                  <button onClick={() => setAuthMode('login')} className="text-[#0F4C81] font-medium hover:underline">
                    العودة لتسجيل الدخول
                  </button>
                </p>
              )}
            </div>

            {/* Demo mode */}
            <div className="mt-4 pt-4 border-t border-gray-100">
              <Button
                variant="outline"
                className="w-full rounded-xl h-10 text-sm border-[#0F4C81]/20 text-[#0F4C81] hover:bg-[#0F4C81]/5"
                onClick={() => {
                  login({ id: 'demo-user', email: 'demo@cvpro.com', name: 'مستخدم تجريبي', image: null });
                  toast.success('تم تسجيل الدخول بحساب تجريبي');
                }}
              >
                تجربة سريعة بدون تسجيل
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

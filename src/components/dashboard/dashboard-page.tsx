'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/app-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import {
  FileText, Plus, Search, Trash2, Copy, Pencil, LogOut, MoreVertical,
  Clock, LayoutGrid, List, FilePlus2, X, Check, ChevronDown
} from 'lucide-react';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription,
} from '@/components/ui/dialog';
import { toast } from 'sonner';
import type { ResumeData } from '@/types/resume';
import { defaultResumeData } from '@/types/resume';

export function DashboardPage() {
  const {
    user, logout, setCurrentPage, resumes, setResumes, addResume,
    updateResume, deleteResume, startNewResume, setCurrentResumeData,
    setCurrentResumeId, setResumeTitle, setSelectedTemplate,
  } = useAppStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showNewDialog, setShowNewDialog] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTemplate, setNewTemplate] = useState('medical-infographic');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');

  const loadResumes = async () => {
    try {
      const res = await fetch('/api/resume', {
        headers: { 'x-user-id': user?.id || '' },
      });
      if (res.ok) {
        const data = await res.json();
        const parsed = data.map((r: Record<string, unknown>) => ({
          ...r,
          data: typeof r.data === 'string' ? JSON.parse(r.data) : r.data,
        }));
        setResumes(parsed);
      }
    } catch {
      // Silent fail for demo
    }
  };

  useEffect(() => {
    loadResumes();
  }, []);

  const filteredResumes = resumes.filter((r) =>
    r.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateResume = async () => {
    const title = newTitle || 'سيرة ذاتية جديدة';
    startNewResume(title);
    setSelectedTemplate(newTemplate);
    setShowNewDialog(false);
    setNewTitle('');

    // Save to database immediately
    try {
      const res = await fetch('/api/resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-user-id': user?.id || '' },
        body: JSON.stringify({ title, template: newTemplate, data: defaultResumeData }),
      });
      if (res.ok) {
        const newResume = await res.json();
        addResume({ ...newResume, data: defaultResumeData });
        setCurrentResumeId(newResume.id);
      }
    } catch {
      // Fallback for demo
      const newResume = {
        id: Date.now().toString(),
        title,
        template: newTemplate,
        data: defaultResumeData,
        userId: user?.id || '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      addResume(newResume);
      setCurrentResumeId(newResume.id);
    }
  };

  const handleOpenResume = (resume: typeof resumes[0]) => {
    setCurrentResumeId(resume.id);
    setCurrentResumeData(resume.data);
    setResumeTitle(resume.title);
    setSelectedTemplate(resume.template);
    setCurrentPage('builder');
  };

  const handleCopyResume = async (resume: typeof resumes[0]) => {
    try {
      const res = await fetch('/api/resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-user-id': user?.id || '' },
        body: JSON.stringify({
          title: `${resume.title} (نسخة)`,
          template: resume.template,
          data: resume.data,
        }),
      });
      if (res.ok) {
        const newResume = await res.json();
        addResume({ ...newResume, data: resume.data });
        toast.success('تم نسخ السيرة الذاتية');
      }
    } catch {
      // Demo fallback
      addResume({
        id: Date.now().toString(),
        title: `${resume.title} (نسخة)`,
        template: resume.template,
        data: resume.data,
        userId: user?.id || '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      toast.success('تم نسخ السيرة الذاتية');
    }
  };

  const handleDeleteResume = async (id: string) => {
    try {
      await fetch(`/api/resume/${id}`, {
        method: 'DELETE',
        headers: { 'x-user-id': user?.id || '' },
      });
    } catch {
      // Silent
    }
    deleteResume(id);
    toast.success('تم حذف السيرة الذاتية');
  };

  const handleRenameResume = async (id: string, title: string) => {
    try {
      await fetch(`/api/resume/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'x-user-id': user?.id || '' },
        body: JSON.stringify({ title }),
      });
    } catch {
      // Silent
    }
    updateResume(id, { title });
    setEditingId(null);
    toast.success('تم إعادة التسمية');
  };

  const templates = [
    { id: 'medical-infographic', name: 'الإنفوجرافيك الطبي', color: 'from-[#0F4C81] to-[#1E88E5]' },
    { id: 'professional-classic', name: 'الكلاسيكي الاحترافي', color: 'from-[#1E3A5F] to-[#4A90D9]' },
    { id: 'modern-minimal', name: 'العصري البسيط', color: 'from-[#2C3E50] to-[#3498DB]' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FBFF] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-[#0F4C81] to-[#42A5F5] rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <span className="text-lg sm:text-xl font-bold gradient-text">سيرة برو</span>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              <div className="hidden sm:flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-[#0F4C81] to-[#42A5F5] rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">{user?.name?.[0] || 'م'}</span>
                </div>
                <span className="text-sm font-medium">{user?.name || 'مستخدم'}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={logout} className="text-muted-foreground hover:text-red-500 h-8 sm:h-9">
                <LogOut className="w-4 h-4 sm:ml-1" />
                <span className="hidden sm:inline">خروج</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 w-full">
        {/* Stats Bar */}
        <div className="grid grid-cols-4 gap-2 sm:gap-4 mb-4 sm:mb-8">
          <Card className="border-0 shadow-md rounded-xl sm:rounded-2xl">
            <CardContent className="p-2 sm:p-4 text-center">
              <p className="text-lg sm:text-2xl font-bold text-[#0F4C81]">{resumes.length}</p>
              <p className="text-[10px] sm:text-xs text-muted-foreground">سير ذاتية</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-md rounded-xl sm:rounded-2xl">
            <CardContent className="p-2 sm:p-4 text-center">
              <p className="text-lg sm:text-2xl font-bold text-[#1E88E5]">{templates.length}</p>
              <p className="text-[10px] sm:text-xs text-muted-foreground">قالب متاح</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-md rounded-xl sm:rounded-2xl">
            <CardContent className="p-2 sm:p-4 text-center">
              <p className="text-lg sm:text-2xl font-bold text-[#42A5F5]">PDF</p>
              <p className="text-[10px] sm:text-xs text-muted-foreground">تصدير متاح</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-md rounded-xl sm:rounded-2xl">
            <CardContent className="p-2 sm:p-4 text-center">
              <p className="text-lg sm:text-2xl font-bold text-green-500">مجاني</p>
              <p className="text-[10px] sm:text-xs text-muted-foreground">بالكامل</p>
            </CardContent>
          </Card>
        </div>

        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6 items-start sm:items-center justify-between">
          <div className="flex items-center gap-3 flex-1 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-80">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="بحث في السير الذاتية..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-10 rounded-xl h-10 border-gray-200 bg-white"
              />
            </div>
            <div className="flex items-center border border-gray-200 rounded-xl bg-white overflow-hidden">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className={`rounded-none h-10 w-10 p-0 ${viewMode === 'grid' ? 'bg-[#0F4C81] text-white' : ''}`}
              >
                <LayoutGrid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className={`rounded-none h-10 w-10 p-0 ${viewMode === 'list' ? 'bg-[#0F4C81] text-white' : ''}`}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <Dialog open={showNewDialog} onOpenChange={setShowNewDialog}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-[#0F4C81] to-[#1E88E5] text-white rounded-xl h-10 hover:shadow-lg hover:shadow-[#0F4C81]/25 transition-all">
                <Plus className="w-4 h-4 ml-2" />
                إنشاء سيرة ذاتية
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md rounded-2xl">
              <DialogHeader>
                <DialogTitle className="gradient-text text-xl">إنشاء سيرة ذاتية جديدة</DialogTitle>
                <DialogDescription className="text-muted-foreground text-sm">أدخل عنوان السيرة الذاتية واختر القالب المناسب</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">عنوان السيرة الذاتية</label>
                  <Input
                    placeholder="مثال: سيرة ذاتية - ممرض متخصص"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="rounded-xl h-12"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">اختر القالب</label>
                  <div className="grid gap-3">
                    {templates.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setNewTemplate(t.id)}
                        className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-right ${
                          newTemplate === t.id
                            ? 'border-[#0F4C81] bg-[#0F4C81]/5'
                            : 'border-gray-100 hover:border-gray-200'
                        }`}
                      >
                        <div className={`w-10 h-10 bg-gradient-to-br ${t.color} rounded-lg`} />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{t.name}</p>
                        </div>
                        {newTemplate === t.id && (
                          <Check className="w-4 h-4 text-[#0F4C81]" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
                <Button
                  onClick={handleCreateResume}
                  className="w-full bg-gradient-to-r from-[#0F4C81] to-[#1E88E5] text-white rounded-xl h-12 hover:shadow-lg hover:shadow-[#0F4C81]/25"
                >
                  <FilePlus2 className="w-4 h-4 ml-2" />
                  إنشاء السيرة الذاتية
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Resume List */}
        {filteredResumes.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 bg-[#0F4C81]/10 rounded-3xl flex items-center justify-center mx-auto mb-4">
              <FileText className="w-10 h-10 text-[#0F4C81]/50" />
            </div>
            <h3 className="text-xl font-bold mb-2">لا توجد سير ذاتية بعد</h3>
            <p className="text-muted-foreground mb-6">ابدأ بإنشاء سيرتك الذاتية الأولى الآن</p>
            <Button
              onClick={() => setShowNewDialog(true)}
              className="bg-gradient-to-r from-[#0F4C81] to-[#1E88E5] text-white rounded-xl px-6"
            >
              <Plus className="w-4 h-4 ml-2" />
              إنشاء سيرة ذاتية
            </Button>
          </motion.div>
        ) : (
          <div className={viewMode === 'grid' ? 'grid sm:grid-cols-2 lg:grid-cols-3 gap-4' : 'space-y-3'}>
            <AnimatePresence>
              {filteredResumes.map((resume, index) => (
                <motion.div
                  key={resume.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card
                    className="group border-0 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer rounded-2xl overflow-hidden"
                    onClick={() => handleOpenResume(resume)}
                  >
                    {viewMode === 'grid' ? (
                      <>
                        <div className={`h-32 bg-gradient-to-br ${
                          resume.template === 'medical-infographic' ? 'from-[#0F4C81] to-[#1E88E5]' :
                          resume.template === 'professional-classic' ? 'from-[#1E3A5F] to-[#4A90D9]' :
                          'from-[#2C3E50] to-[#3498DB]'
                        } p-4 flex items-end`}>
                          <div className="bg-white/20 rounded-lg p-2 backdrop-blur-sm w-full">
                            <div className="h-1.5 bg-white/60 rounded-full w-1/2 mb-1.5" />
                            <div className="h-1 bg-white/40 rounded-full w-full mb-1" />
                            <div className="h-1 bg-white/40 rounded-full w-3/4" />
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1 min-w-0">
                              {editingId === resume.id ? (
                                <div className="flex items-center gap-2">
                                  <Input
                                    value={editingTitle}
                                    onChange={(e) => setEditingTitle(e.target.value)}
                                    className="h-8 text-sm rounded-lg"
                                    onClick={(e) => e.stopPropagation()}
                                    autoFocus
                                  />
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleRenameResume(resume.id, editingTitle);
                                    }}
                                    className="h-8 w-8 p-0"
                                  >
                                    <Check className="w-3 h-3 text-green-500" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setEditingId(null);
                                    }}
                                    className="h-8 w-8 p-0"
                                  >
                                    <X className="w-3 h-3 text-red-500" />
                                  </Button>
                                </div>
                              ) : (
                                <h3 className="font-bold text-sm truncate">{resume.title}</h3>
                              )}
                              <p className="text-xs text-muted-foreground mt-1">
                                <Clock className="w-3 h-3 inline ml-1" />
                                {new Date(resume.updatedAt).toLocaleDateString('ar-SA')}
                              </p>
                            </div>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={(e) => {
                                  e.stopPropagation();
                                  setEditingId(resume.id);
                                  setEditingTitle(resume.title);
                                }}>
                                  <Pencil className="w-4 h-4 ml-2" />
                                  إعادة تسمية
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={(e) => {
                                  e.stopPropagation();
                                  handleCopyResume(resume);
                                }}>
                                  <Copy className="w-4 h-4 ml-2" />
                                  نسخ
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  className="text-red-500 focus:text-red-500"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteResume(resume.id);
                                  }}
                                >
                                  <Trash2 className="w-4 h-4 ml-2" />
                                  حذف
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </CardContent>
                      </>
                    ) : (
                      <CardContent className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 bg-gradient-to-br ${
                            resume.template === 'medical-infographic' ? 'from-[#0F4C81] to-[#1E88E5]' :
                            'from-[#2C3E50] to-[#3498DB]'
                          } rounded-lg flex items-center justify-center`}>
                            <FileText className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-sm">{resume.title}</h3>
                            <p className="text-xs text-muted-foreground">
                              {new Date(resume.updatedAt).toLocaleDateString('ar-SA')}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); handleCopyResume(resume); }}>
                            <Copy className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-500" onClick={(e) => { e.stopPropagation(); handleDeleteResume(resume.id); }}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    )}
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-4 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} سيرة برو | SeerahPro. جميع الحقوق محفوظة.
        </div>
      </footer>
    </div>
  );
}

'use client';

import { useState, useRef } from 'react';
import { useAppStore } from '@/store/app-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
  ArrowRight, Save, Download, Image, Eye, EyeOff, Plus, Trash2,
  User, Briefcase, GraduationCap, Wrench, Globe, Award, Heart, MessageSquare, Sparkles,
  FileText, ChevronLeft, ChevronDown
} from 'lucide-react';
import { toast } from 'sonner';
import { MedicalInfographicTemplate } from '@/components/templates/medical-infographic';
import { ResumeExporter } from '@/components/builder/resume-exporter';
import type { Experience, Education, Skill, Language, Course } from '@/types/resume';
import { proficiencyLabels } from '@/types/resume';

export function BuilderPage() {
  const {
    currentResumeData, updateResumeField, resumeTitle, setResumeTitle,
    selectedTemplate, setCurrentPage, user, currentResumeId, setCurrentResumeId,
    addResume, updateResume,
  } = useAppStore();

  const [showPreview, setShowPreview] = useState(true);
  const [activeTab, setActiveTab] = useState('personal');
  const [showExport, setShowExport] = useState(false);
  const resumeRef = useRef<HTMLDivElement>(null);

  const handleSave = async () => {
    try {
      if (currentResumeId) {
        await fetch(`/api/resume/${currentResumeId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', 'x-user-id': user?.id || '' },
          body: JSON.stringify({ title: resumeTitle, data: currentResumeData }),
        });
        updateResume(currentResumeId, { title: resumeTitle, data: currentResumeData });
      } else {
        const res = await fetch('/api/resume', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-user-id': user?.id || '' },
          body: JSON.stringify({ title: resumeTitle, template: selectedTemplate, data: currentResumeData }),
        });
        if (res.ok) {
          const newResume = await res.json();
          addResume({ ...newResume, data: currentResumeData });
          setCurrentResumeId(newResume.id);
        }
      }
      toast.success('تم الحفظ بنجاح');
    } catch {
      toast.error('حدث خطأ أثناء الحفظ');
    }
  };

  const sections = [
    { id: 'personal', label: 'المعلومات الشخصية', icon: <User className="w-4 h-4" /> },
    { id: 'summary', label: 'النبذة الشخصية', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'experience', label: 'الخبرات المهنية', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'education', label: 'التعليم', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'skills', label: 'المهارات', icon: <Wrench className="w-4 h-4" /> },
    { id: 'languages', label: 'اللغات', icon: <Globe className="w-4 h-4" /> },
    { id: 'courses', label: 'الدورات والشهادات', icon: <Award className="w-4 h-4" /> },
    { id: 'vision', label: 'الرؤية المهنية', icon: <Heart className="w-4 h-4" /> },
    { id: 'motto', label: 'الشعار الشخصي', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'closing', label: 'كلمة أخيرة', icon: <FileText className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#F8FBFF] flex flex-col">
      {/* Builder Header */}
      <header className="sticky top-0 z-50 glass border-b border-white/20">
        <div className="px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
              <Button variant="ghost" size="sm" onClick={async () => {
                await handleSave();
                setCurrentPage('dashboard');
              }} className="text-muted-foreground shrink-0 h-8 w-8 sm:w-auto sm:h-9 p-0 sm:p-2">
                <ArrowRight className="w-4 h-4 sm:ml-1" />
                <span className="hidden sm:inline">لوحة التحكم</span>
              </Button>
              <Separator orientation="vertical" className="h-6 hidden sm:block" />
              <Input
                value={resumeTitle}
                onChange={(e) => setResumeTitle(e.target.value)}
                className="h-8 text-sm font-medium border-0 bg-transparent focus:bg-white focus:border focus:border-gray-200 rounded-lg min-w-0 flex-1 sm:flex-none sm:w-48"
              />
            </div>

            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              {/* Mobile preview toggle */}
              <Button variant="ghost" size="sm" onClick={() => setShowPreview(!showPreview)} className="h-8 w-8 sm:h-9 sm:w-auto p-0 sm:p-2">
                {showPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                <span className="hidden sm:inline sm:mr-1">{showPreview ? 'إخفاء المعاينة' : 'عرض المعاينة'}</span>
              </Button>
              <Button variant="ghost" size="sm" onClick={handleSave} className="text-[#0F4C81] h-8 w-8 sm:h-9 sm:w-auto p-0 sm:p-2">
                <Save className="w-4 h-4" />
                <span className="hidden sm:inline sm:mr-1">حفظ</span>
              </Button>
              <Button
                size="sm"
                onClick={() => setShowExport(true)}
                className="bg-gradient-to-r from-[#0F4C81] to-[#1E88E5] text-white rounded-xl h-8 sm:h-9 px-3 sm:px-4"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline sm:mr-1">تصدير</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Builder Content */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Editor Panel */}
        <div className={`flex-1 ${showPreview ? 'lg:w-1/2' : 'w-full'} overflow-y-auto`}>
          <div className="max-w-2xl mx-auto p-3 sm:p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <div className="overflow-x-auto -mx-3 px-3 sm:mx-0 sm:px-0">
                <TabsList className="w-max min-w-full flex gap-1 bg-white rounded-2xl p-1.5 sm:p-2 shadow-md mb-4 sm:mb-6 h-auto">
                  {sections.map((section) => (
                    <TabsTrigger
                      key={section.id}
                      value={section.id}
                      className="flex items-center gap-1 text-[10px] sm:text-xs rounded-xl px-2 sm:px-3 py-1.5 sm:py-2 data-[state=active]:bg-[#0F4C81] data-[state=active]:text-white whitespace-nowrap"
                    >
                      {section.icon}
                      <span className="hidden xs:inline sm:inline">{section.label}</span>
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              <TabsContent value="personal">
                <PersonalInfoEditor />
              </TabsContent>
              <TabsContent value="summary">
                <SummaryEditor />
              </TabsContent>
              <TabsContent value="experience">
                <ExperienceEditor />
              </TabsContent>
              <TabsContent value="education">
                <EducationEditor />
              </TabsContent>
              <TabsContent value="skills">
                <SkillsEditor />
              </TabsContent>
              <TabsContent value="languages">
                <LanguagesEditor />
              </TabsContent>
              <TabsContent value="courses">
                <CoursesEditor />
              </TabsContent>
              <TabsContent value="vision">
                <VisionEditor />
              </TabsContent>
              <TabsContent value="motto">
                <MottoEditor />
              </TabsContent>
              <TabsContent value="closing">
                <ClosingEditor />
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Preview Panel - Desktop */}
        {showPreview && (
          <div className="hidden lg:block lg:w-1/2 border-r border-gray-200 bg-gray-100 overflow-y-auto">
            <div className="p-6 flex justify-center">
              <div className="transform scale-[0.6] origin-top-right">
                <div ref={resumeRef}>
                  <MedicalInfographicTemplate data={currentResumeData} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Preview Panel - Mobile (Full screen overlay) */}
        {showPreview && (
          <div className="lg:hidden fixed inset-0 z-40 bg-gray-100 overflow-y-auto pt-14">
            <div className="p-2 sm:p-4 flex justify-center">
              <div className="transform scale-[0.4] sm:scale-[0.55] origin-top-right">
                <div ref={resumeRef}>
                  <MedicalInfographicTemplate data={currentResumeData} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Export Dialog */}
      {showExport && (
        <ResumeExporter
          onClose={() => setShowExport(false)}
          resumeRef={resumeRef}
        />
      )}
    </div>
  );
}

// --- Editor Components ---

function PersonalInfoEditor() {
  const { currentResumeData, updateResumeField } = useAppStore();
  const pi = currentResumeData.personalInfo;

  const update = (field: string, value: string) => {
    updateResumeField('personalInfo', { ...pi, [field]: value });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      update('photo', ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  return (
    <Card className="border-0 shadow-md rounded-2xl">
      <CardContent className="p-4 sm:p-6 space-y-4">
        <h3 className="text-base sm:text-lg font-bold flex items-center gap-2">
          <User className="w-5 h-5 text-[#0F4C81]" />
          المعلومات الشخصية
        </h3>

        {/* Photo Upload */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="relative shrink-0">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-gray-100 flex items-center justify-center border-2 border-dashed border-gray-300">
              {pi.photo ? (
                <img src={pi.photo} alt="صورة شخصية" className="w-full h-full object-cover" />
              ) : (
                <User className="w-7 h-7 sm:w-8 sm:h-8 text-gray-400" />
              )}
            </div>
            <label className="absolute -bottom-1 -left-1 w-6 h-6 bg-[#0F4C81] rounded-full flex items-center justify-center cursor-pointer">
              <Plus className="w-3 h-3 text-white" />
              <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
            </label>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium">الصورة الشخصية</p>
            <p className="text-xs text-muted-foreground">اضغط على + لرفع صورة</p>
            {pi.photo && (
              <Button variant="ghost" size="sm" className="text-red-500 text-xs h-6 mt-1" onClick={() => update('photo', '')}>
                إزالة الصورة
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div>
            <Label className="text-sm">الاسم الكامل (عربي)</Label>
            <Input value={pi.fullName} onChange={(e) => update('fullName', e.target.value)} placeholder="محمد أحمد" className="mt-1 rounded-xl h-11" />
          </div>
          <div>
            <Label className="text-sm">Full Name (English)</Label>
            <Input value={pi.fullNameEn} onChange={(e) => update('fullNameEn', e.target.value)} placeholder="Mohammed Ahmed" className="mt-1 rounded-xl h-11" dir="ltr" />
          </div>
          <div>
            <Label className="text-sm">المسمى الوظيفي (عربي)</Label>
            <Input value={pi.jobTitle} onChange={(e) => update('jobTitle', e.target.value)} placeholder="ممرض متخصص" className="mt-1 rounded-xl h-11" />
          </div>
          <div>
            <Label className="text-sm">Job Title (English)</Label>
            <Input value={pi.jobTitleEn} onChange={(e) => update('jobTitleEn', e.target.value)} placeholder="Registered Nurse" className="mt-1 rounded-xl h-11" dir="ltr" />
          </div>
          <div>
            <Label className="text-sm">الجنسية</Label>
            <Input value={pi.nationality} onChange={(e) => update('nationality', e.target.value)} placeholder="سعودي" className="mt-1 rounded-xl h-11" />
          </div>
          <div>
            <Label className="text-sm">رقم الهاتف</Label>
            <Input value={pi.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+966 50 123 4567" className="mt-1 rounded-xl h-11" dir="ltr" />
          </div>
          <div>
            <Label className="text-sm">البريد الإلكتروني</Label>
            <Input value={pi.email} onChange={(e) => update('email', e.target.value)} placeholder="email@example.com" className="mt-1 rounded-xl h-11" dir="ltr" />
          </div>
          <div>
            <Label className="text-sm">العنوان</Label>
            <Input value={pi.address} onChange={(e) => update('address', e.target.value)} placeholder="الرياض، المملكة العربية السعودية" className="mt-1 rounded-xl h-11" />
          </div>
          <div>
            <Label className="text-sm">الموقع الإلكتروني</Label>
            <Input value={pi.website} onChange={(e) => update('website', e.target.value)} placeholder="www.example.com" className="mt-1 rounded-xl h-11" dir="ltr" />
          </div>
          <div>
            <Label className="text-sm">LinkedIn</Label>
            <Input value={pi.linkedin} onChange={(e) => update('linkedin', e.target.value)} placeholder="linkedin.com/in/username" className="mt-1 rounded-xl h-11" dir="ltr" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function SummaryEditor() {
  const { currentResumeData, updateResumeField } = useAppStore();

  return (
    <Card className="border-0 shadow-md rounded-2xl">
      <CardContent className="p-6 space-y-4">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-[#0F4C81]" />
          النبذة الشخصية
        </h3>
        <Textarea
          value={currentResumeData.summary}
          onChange={(e) => updateResumeField('summary', e.target.value)}
          placeholder="اكتب نبذة مختصرة عن نفسك وخبراتك المهنية..."
          className="min-h-[150px] rounded-xl resize-y"
        />
      </CardContent>
    </Card>
  );
}

function ExperienceEditor() {
  const { currentResumeData, updateResumeField } = useAppStore();
  const experiences = currentResumeData.experiences;

  const addExperience = () => {
    const newExp: Experience = {
      id: Date.now().toString(),
      organization: '',
      jobTitle: '',
      description: '',
      startDate: '',
      endDate: '',
      current: false,
    };
    updateResumeField('experiences', [...experiences, newExp]);
  };

  const updateExperience = (id: string, field: string, value: string | boolean) => {
    updateResumeField('experiences', experiences.map((e) =>
      e.id === id ? { ...e, [field]: value } : e
    ));
  };

  const removeExperience = (id: string) => {
    updateResumeField('experiences', experiences.filter((e) => e.id !== id));
  };

  return (
    <Card className="border-0 shadow-md rounded-2xl">
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-[#0F4C81]" />
            الخبرات المهنية
          </h3>
          <Button onClick={addExperience} size="sm" variant="outline" className="rounded-xl border-[#0F4C81]/20 text-[#0F4C81]">
            <Plus className="w-4 h-4 ml-1" />
            إضافة خبرة
          </Button>
        </div>

        {experiences.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Briefcase className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p className="text-sm">لم تتم إضافة خبرات بعد</p>
          </div>
        )}

        {experiences.map((exp, index) => (
          <div key={exp.id} className="border border-gray-100 rounded-xl p-4 space-y-3 bg-gray-50/50">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#0F4C81]">خبرة {index + 1}</span>
              <Button variant="ghost" size="sm" onClick={() => removeExperience(exp.id)} className="text-red-500 h-7 w-7 p-0">
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs">الجهة</Label>
                <Input value={exp.organization} onChange={(e) => updateExperience(exp.id, 'organization', e.target.value)} placeholder="اسم الجهة" className="mt-1 rounded-xl h-10 text-sm" />
              </div>
              <div>
                <Label className="text-xs">المسمى الوظيفي</Label>
                <Input value={exp.jobTitle} onChange={(e) => updateExperience(exp.id, 'jobTitle', e.target.value)} placeholder="المسمى الوظيفي" className="mt-1 rounded-xl h-10 text-sm" />
              </div>
              <div>
                <Label className="text-xs">تاريخ البداية</Label>
                <Input value={exp.startDate} onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)} placeholder="يناير 2020" className="mt-1 rounded-xl h-10 text-sm" />
              </div>
              <div>
                <Label className="text-xs">تاريخ النهاية</Label>
                <Input value={exp.endDate} onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)} placeholder="ديسمبر 2023" className="mt-1 rounded-xl h-10 text-sm" />
              </div>
            </div>
            <div>
              <Label className="text-xs">الوصف</Label>
              <Textarea
                value={exp.description}
                onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                placeholder="وصف المهام والمسؤوليات..."
                className="mt-1 rounded-xl min-h-[80px] text-sm resize-y"
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function EducationEditor() {
  const { currentResumeData, updateResumeField } = useAppStore();
  const education = currentResumeData.education;

  const addEducation = () => {
    const newEdu: Education = {
      id: Date.now().toString(),
      degree: '',
      major: '',
      university: '',
      grade: '',
      graduationYear: '',
    };
    updateResumeField('education', [...education, newEdu]);
  };

  const updateEducation = (id: string, field: string, value: string) => {
    updateResumeField('education', education.map((e) =>
      e.id === id ? { ...e, [field]: value } : e
    ));
  };

  const removeEducation = (id: string) => {
    updateResumeField('education', education.filter((e) => e.id !== id));
  };

  return (
    <Card className="border-0 shadow-md rounded-2xl">
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-[#0F4C81]" />
            التعليم
          </h3>
          <Button onClick={addEducation} size="sm" variant="outline" className="rounded-xl border-[#0F4C81]/20 text-[#0F4C81]">
            <Plus className="w-4 h-4 ml-1" />
            إضافة مؤهل
          </Button>
        </div>

        {education.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <GraduationCap className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p className="text-sm">لم تتم إضافة مؤهلات بعد</p>
          </div>
        )}

        {education.map((edu, index) => (
          <div key={edu.id} className="border border-gray-100 rounded-xl p-4 space-y-3 bg-gray-50/50">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#0F4C81]">مؤهل {index + 1}</span>
              <Button variant="ghost" size="sm" onClick={() => removeEducation(edu.id)} className="text-red-500 h-7 w-7 p-0">
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs">المؤهل</Label>
                <Input value={edu.degree} onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)} placeholder="بكالوريوس" className="mt-1 rounded-xl h-10 text-sm" />
              </div>
              <div>
                <Label className="text-xs">التخصص</Label>
                <Input value={edu.major} onChange={(e) => updateEducation(edu.id, 'major', e.target.value)} placeholder="التمريض" className="mt-1 rounded-xl h-10 text-sm" />
              </div>
              <div>
                <Label className="text-xs">الجامعة</Label>
                <Input value={edu.university} onChange={(e) => updateEducation(edu.id, 'university', e.target.value)} placeholder="جامعة الملك سعود" className="mt-1 rounded-xl h-10 text-sm" />
              </div>
              <div>
                <Label className="text-xs">التقدير</Label>
                <Input value={edu.grade} onChange={(e) => updateEducation(edu.id, 'grade', e.target.value)} placeholder="ممتاز" className="mt-1 rounded-xl h-10 text-sm" />
              </div>
              <div>
                <Label className="text-xs">سنة التخرج</Label>
                <Input value={edu.graduationYear} onChange={(e) => updateEducation(edu.id, 'graduationYear', e.target.value)} placeholder="2020" className="mt-1 rounded-xl h-10 text-sm" />
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function SkillsEditor() {
  const { currentResumeData, updateResumeField } = useAppStore();
  const skills = currentResumeData.skills;

  const addSkill = () => {
    const newSkill: Skill = {
      id: Date.now().toString(),
      name: '',
      level: 70,
    };
    updateResumeField('skills', [...skills, newSkill]);
  };

  const updateSkill = (id: string, field: string, value: string | number) => {
    updateResumeField('skills', skills.map((s) =>
      s.id === id ? { ...s, [field]: value } : s
    ));
  };

  const removeSkill = (id: string) => {
    updateResumeField('skills', skills.filter((s) => s.id !== id));
  };

  return (
    <Card className="border-0 shadow-md rounded-2xl">
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Wrench className="w-5 h-5 text-[#0F4C81]" />
            المهارات
          </h3>
          <Button onClick={addSkill} size="sm" variant="outline" className="rounded-xl border-[#0F4C81]/20 text-[#0F4C81]">
            <Plus className="w-4 h-4 ml-1" />
            إضافة مهارة
          </Button>
        </div>

        {skills.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Wrench className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p className="text-sm">لم تتم إضافة مهارات بعد</p>
          </div>
        )}

        {skills.map((skill) => (
          <div key={skill.id} className="border border-gray-100 rounded-xl p-4 bg-gray-50/50 space-y-3">
            <div className="flex items-center gap-3">
              <Input
                value={skill.name}
                onChange={(e) => updateSkill(skill.id, 'name', e.target.value)}
                placeholder="اسم المهارة"
                className="flex-1 rounded-xl h-10 text-sm"
              />
              <Button variant="ghost" size="sm" onClick={() => removeSkill(skill.id)} className="text-red-500 h-10 w-10 p-0">
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground w-8">0%</span>
              <input
                type="range"
                min="0"
                max="100"
                value={skill.level}
                onChange={(e) => updateSkill(skill.id, 'level', parseInt(e.target.value))}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#0F4C81]"
              />
              <span className="text-xs font-medium w-10 text-left">{skill.level}%</span>
            </div>
            <Progress value={skill.level} className="h-2" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function LanguagesEditor() {
  const { currentResumeData, updateResumeField } = useAppStore();
  const languages = currentResumeData.languages;

  const addLanguage = () => {
    const newLang: Language = {
      id: Date.now().toString(),
      name: '',
      proficiency: 'intermediate',
    };
    updateResumeField('languages', [...languages, newLang]);
  };

  const updateLanguage = (id: string, field: string, value: string) => {
    updateResumeField('languages', languages.map((l) =>
      l.id === id ? { ...l, [field]: value } : l
    ));
  };

  const removeLanguage = (id: string) => {
    updateResumeField('languages', languages.filter((l) => l.id !== id));
  };

  const proficiencyOptions: Language['proficiency'][] = ['native', 'fluent', 'advanced', 'intermediate', 'basic'];

  return (
    <Card className="border-0 shadow-md rounded-2xl">
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Globe className="w-5 h-5 text-[#0F4C81]" />
            اللغات
          </h3>
          <Button onClick={addLanguage} size="sm" variant="outline" className="rounded-xl border-[#0F4C81]/20 text-[#0F4C81]">
            <Plus className="w-4 h-4 ml-1" />
            إضافة لغة
          </Button>
        </div>

        {languages.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Globe className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p className="text-sm">لم تتم إضافة لغات بعد</p>
          </div>
        )}

        {languages.map((lang) => (
          <div key={lang.id} className="flex items-center gap-3 border border-gray-100 rounded-xl p-3 bg-gray-50/50">
            <Input
              value={lang.name}
              onChange={(e) => updateLanguage(lang.id, 'name', e.target.value)}
              placeholder="اللغة"
              className="flex-1 rounded-xl h-10 text-sm"
            />
            <select
              value={lang.proficiency}
              onChange={(e) => updateLanguage(lang.id, 'proficiency', e.target.value)}
              className="h-10 rounded-xl border border-gray-200 px-3 text-sm bg-white"
            >
              {proficiencyOptions.map((p) => (
                <option key={p} value={p}>{proficiencyLabels[p]}</option>
              ))}
            </select>
            <Button variant="ghost" size="sm" onClick={() => removeLanguage(lang.id)} className="text-red-500 h-10 w-10 p-0">
              <Trash2 className="w-3.5 h-3.5" />
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function CoursesEditor() {
  const { currentResumeData, updateResumeField } = useAppStore();
  const courses = currentResumeData.courses;

  const addCourse = () => {
    const newCourse: Course = {
      id: Date.now().toString(),
      certificate: '',
      organization: '',
      date: '',
    };
    updateResumeField('courses', [...courses, newCourse]);
  };

  const updateCourse = (id: string, field: string, value: string) => {
    updateResumeField('courses', courses.map((c) =>
      c.id === id ? { ...c, [field]: value } : c
    ));
  };

  const removeCourse = (id: string) => {
    updateResumeField('courses', courses.filter((c) => c.id !== id));
  };

  return (
    <Card className="border-0 shadow-md rounded-2xl">
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Award className="w-5 h-5 text-[#0F4C81]" />
            الدورات والشهادات
          </h3>
          <Button onClick={addCourse} size="sm" variant="outline" className="rounded-xl border-[#0F4C81]/20 text-[#0F4C81]">
            <Plus className="w-4 h-4 ml-1" />
            إضافة شهادة
          </Button>
        </div>

        {courses.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Award className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p className="text-sm">لم تتم إضافة شهادات بعد</p>
          </div>
        )}

        {courses.map((course, index) => (
          <div key={course.id} className="border border-gray-100 rounded-xl p-4 space-y-3 bg-gray-50/50">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#0F4C81]">شهادة {index + 1}</span>
              <Button variant="ghost" size="sm" onClick={() => removeCourse(course.id)} className="text-red-500 h-7 w-7 p-0">
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs">الشهادة</Label>
                <Input value={course.certificate} onChange={(e) => updateCourse(course.id, 'certificate', e.target.value)} placeholder="اسم الشهادة" className="mt-1 rounded-xl h-10 text-sm" />
              </div>
              <div>
                <Label className="text-xs">الجهة</Label>
                <Input value={course.organization} onChange={(e) => updateCourse(course.id, 'organization', e.target.value)} placeholder="الجهة المانحة" className="mt-1 rounded-xl h-10 text-sm" />
              </div>
              <div>
                <Label className="text-xs">التاريخ</Label>
                <Input value={course.date} onChange={(e) => updateCourse(course.id, 'date', e.target.value)} placeholder="يناير 2023" className="mt-1 rounded-xl h-10 text-sm" />
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function VisionEditor() {
  const { currentResumeData, updateResumeField } = useAppStore();

  return (
    <Card className="border-0 shadow-md rounded-2xl">
      <CardContent className="p-6 space-y-4">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Heart className="w-5 h-5 text-[#0F4C81]" />
          الرؤية المهنية
        </h3>
        <Textarea
          value={currentResumeData.vision}
          onChange={(e) => updateResumeField('vision', e.target.value)}
          placeholder="اكتب رؤيتك المهنية وطموحاتك المستقبلية..."
          className="min-h-[120px] rounded-xl resize-y"
        />
      </CardContent>
    </Card>
  );
}

function MottoEditor() {
  const { currentResumeData, updateResumeField } = useAppStore();

  return (
    <Card className="border-0 shadow-md rounded-2xl">
      <CardContent className="p-6 space-y-4">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#0F4C81]" />
          الشعار الشخصي
        </h3>
        <Textarea
          value={currentResumeData.personalMotto}
          onChange={(e) => updateResumeField('personalMotto', e.target.value)}
          placeholder="اكتب شعارك الشخصي أو مقولتك المفضلة..."
          className="min-h-[80px] rounded-xl resize-y"
        />
      </CardContent>
    </Card>
  );
}

function ClosingEditor() {
  const { currentResumeData, updateResumeField } = useAppStore();

  return (
    <Card className="border-0 shadow-md rounded-2xl">
      <CardContent className="p-6 space-y-4">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#0F4C81]" />
          كلمة أخيرة
        </h3>
        <Textarea
          value={currentResumeData.closingWord}
          onChange={(e) => updateResumeField('closingWord', e.target.value)}
          placeholder="اكتب كلمة أخيرة تود إضافتها لسيرتك الذاتية..."
          className="min-h-[80px] rounded-xl resize-y"
        />
      </CardContent>
    </Card>
  );
}

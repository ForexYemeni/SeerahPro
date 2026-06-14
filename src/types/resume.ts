export interface PersonalInfo {
  fullName: string;
  fullNameEn: string;
  jobTitle: string;
  jobTitleEn: string;
  nationality: string;
  phone: string;
  email: string;
  address: string;
  photo: string;
  website: string;
  linkedin: string;
}

export interface Experience {
  id: string;
  organization: string;
  jobTitle: string;
  description: string;
  startDate: string;
  endDate: string;
  current: boolean;
}

export interface Education {
  id: string;
  degree: string;
  major: string;
  university: string;
  grade: string;
  graduationYear: string;
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 1-100
}

export interface Language {
  id: string;
  name: string;
  proficiency: 'native' | 'fluent' | 'advanced' | 'intermediate' | 'basic';
}

export interface Course {
  id: string;
  certificate: string;
  organization: string;
  date: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  experiences: Experience[];
  education: Education[];
  skills: Skill[];
  languages: Language[];
  courses: Course[];
  vision: string;
  personalMotto: string;
  closingWord: string;
  font: ResumeFont;
}

export interface Resume {
  id: string;
  title: string;
  template: string;
  data: ResumeData;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
  createdAt: string;
}

export type PageType = 'landing' | 'auth' | 'dashboard' | 'builder';
export type AuthMode = 'login' | 'register' | 'forgot';
export type LanguageType = 'ar' | 'en';

export type ResumeFont = 'cairo' | 'tajawal' | 'amiri' | 'ibm-plex-arabic' | 'noto-kufi' | 'noto-sans-arabic' | 'almarai';

export const fontOptions: { value: ResumeFont; label: string; labelEn: string; family: string }[] = [
  { value: 'cairo', label: 'القاهرة', labelEn: 'Cairo', family: "'Cairo', sans-serif" },
  { value: 'tajawal', label: 'تجوال', labelEn: 'Tajawal', family: "'Tajawal', sans-serif" },
  { value: 'amiri', label: 'أميري', labelEn: 'Amiri', family: "'Amiri', serif" },
  { value: 'ibm-plex-arabic', label: 'آي بي أم بليكس', labelEn: 'IBM Plex Arabic', family: "'IBM Plex Sans Arabic', sans-serif" },
  { value: 'noto-kufi', label: 'نوتو كوفي', labelEn: 'Noto Kufi', family: "'Noto Kufi Arabic', sans-serif" },
  { value: 'noto-sans-arabic', label: 'نوتو سانس', labelEn: 'Noto Sans Arabic', family: "'Noto Sans Arabic', sans-serif" },
  { value: 'almarai', label: 'المراعي', labelEn: 'Almarai', family: "'Almarai', sans-serif" },
];

export const fontFamilies: Record<ResumeFont, string> = {
  cairo: "'Cairo', sans-serif",
  tajawal: "'Tajawal', sans-serif",
  amiri: "'Amiri', serif",
  'ibm-plex-arabic': "'IBM Plex Sans Arabic', sans-serif",
  'noto-kufi': "'Noto Kufi Arabic', sans-serif",
  'noto-sans-arabic': "'Noto Sans Arabic', sans-serif",
  almarai: "'Almarai', sans-serif",
};

export const defaultResumeData: ResumeData = {
  personalInfo: {
    fullName: '',
    fullNameEn: '',
    jobTitle: '',
    jobTitleEn: '',
    nationality: '',
    phone: '',
    email: '',
    address: '',
    photo: '',
    website: '',
    linkedin: '',
  },
  summary: '',
  experiences: [],
  education: [],
  skills: [],
  languages: [],
  courses: [],
  vision: '',
  personalMotto: '',
  closingWord: '',
  font: 'cairo',
};

export const proficiencyLabels: Record<Language['proficiency'], string> = {
  native: 'اللغة الأم',
  fluent: 'إتقان كامل',
  advanced: 'متقدم',
  intermediate: 'متوسط',
  basic: 'أساسي',
};

export const proficiencyLabelsEn: Record<Language['proficiency'], string> = {
  native: 'Native',
  fluent: 'Fluent',
  advanced: 'Advanced',
  intermediate: 'Intermediate',
  basic: 'Basic',
};

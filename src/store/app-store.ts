import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { PageType, AuthMode, LanguageType, ResumeData, Resume } from '@/types/resume';
import { defaultResumeData } from '@/types/resume';

interface AppState {
  // Navigation
  currentPage: PageType;
  authMode: AuthMode;
  lang: LanguageType;

  // Auth
  user: { id: string; email: string; name: string | null; image: string | null } | null;
  isAuthenticated: boolean;

  // Resume
  resumes: Resume[];
  currentResumeId: string | null;
  currentResumeData: ResumeData;
  resumeTitle: string;
  selectedTemplate: string;

  // Builder
  activeSection: string;
  showPreview: boolean;

  // Actions
  setCurrentPage: (page: PageType) => void;
  setAuthMode: (mode: AuthMode) => void;
  setLang: (lang: LanguageType) => void;
  login: (user: { id: string; email: string; name: string | null; image: string | null }) => void;
  logout: () => void;
  setResumes: (resumes: Resume[]) => void;
  addResume: (resume: Resume) => void;
  updateResume: (id: string, data: Partial<Resume>) => void;
  deleteResume: (id: string) => void;
  setCurrentResumeId: (id: string | null) => void;
  setCurrentResumeData: (data: ResumeData) => void;
  updateResumeField: <K extends keyof ResumeData>(key: K, value: ResumeData[K]) => void;
  setResumeTitle: (title: string) => void;
  setSelectedTemplate: (template: string) => void;
  setActiveSection: (section: string) => void;
  setShowPreview: (show: boolean) => void;
  resetBuilder: () => void;
  startNewResume: (title?: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Navigation
      currentPage: 'landing',
      authMode: 'login',
      lang: 'ar',

      // Auth
      user: null,
      isAuthenticated: false,

      // Resume
      resumes: [],
      currentResumeId: null,
      currentResumeData: defaultResumeData,
      resumeTitle: '',
      selectedTemplate: 'medical-infographic',

      // Builder
      activeSection: 'personal',
      showPreview: true,

      // Actions
      setCurrentPage: (page) => set({ currentPage: page }),
      setAuthMode: (mode) => set({ authMode: mode }),
      setLang: (lang) => set({ lang }),

      login: (user) => set({ user, isAuthenticated: true, currentPage: 'dashboard' }),
      logout: () => set({
        user: null,
        isAuthenticated: false,
        currentPage: 'landing',
        resumes: [],
        currentResumeId: null,
        currentResumeData: defaultResumeData,
      }),

      setResumes: (resumes) => set({ resumes }),
      addResume: (resume) => set((state) => ({ resumes: [...state.resumes, resume] })),
      updateResume: (id, data) => set((state) => ({
        resumes: state.resumes.map((r) => (r.id === id ? { ...r, ...data } : r)),
      })),
      deleteResume: (id) => set((state) => ({
        resumes: state.resumes.filter((r) => r.id !== id),
      })),

      setCurrentResumeId: (id) => set({ currentResumeId: id }),
      setCurrentResumeData: (data) => set({ currentResumeData: data }),
      updateResumeField: (key, value) =>
        set((state) => ({
          currentResumeData: { ...state.currentResumeData, [key]: value },
        })),
      setResumeTitle: (title) => set({ resumeTitle: title }),
      setSelectedTemplate: (template) => set({ selectedTemplate: template }),
      setActiveSection: (section) => set({ activeSection: section }),
      setShowPreview: (show) => set({ showPreview: show }),

      resetBuilder: () =>
        set({
          currentResumeId: null,
          currentResumeData: defaultResumeData,
          resumeTitle: '',
          activeSection: 'personal',
          showPreview: true,
        }),

      startNewResume: (title) =>
        set({
          currentResumeId: null,
          currentResumeData: defaultResumeData,
          resumeTitle: title || 'سيرة ذاتية جديدة',
          activeSection: 'personal',
          showPreview: true,
          currentPage: 'builder',
        }),
    }),
    {
      name: 'cv-master-pro-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        lang: state.lang,
        resumes: state.resumes,
      }),
    }
  )
);

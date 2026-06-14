'use client';

import type { ResumeData } from '@/types/resume';
import { proficiencyLabels } from '@/types/resume';

interface TemplateProps {
  data: ResumeData;
}

export function MedicalInfographicTemplate({ data }: TemplateProps) {
  const { personalInfo, summary, experiences, education, skills, languages, courses, vision, personalMotto, closingWord } = data;

  const proficiencyWidth: Record<string, string> = {
    native: '100%',
    fluent: '85%',
    advanced: '70%',
    intermediate: '50%',
    basic: '30%',
  };

  return (
    <div
      className="a4-page resume-preview"
      style={{
        width: '210mm',
        minHeight: '297mm',
        direction: 'rtl',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        display: 'flex',
        background: '#fff',
        color: '#1F2937',
        overflow: 'hidden',
      }}
    >
      {/* Left Column - Sidebar */}
      <div
        style={{
          width: '35%',
          background: 'linear-gradient(180deg, #0F4C81 0%, #1A5F9E 40%, #1E88E5 100%)',
          color: '#fff',
          padding: '28mm 8mm 10mm 8mm',
          display: 'flex',
          flexDirection: 'column',
          gap: '6mm',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative circles */}
        <div style={{ position: 'absolute', top: '-20mm', left: '-20mm', width: '50mm', height: '50mm', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
        <div style={{ position: 'absolute', bottom: '-30mm', right: '-15mm', width: '60mm', height: '60mm', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />

        {/* Photo */}
        <div style={{ textAlign: 'center', position: 'relative' }}>
          <div
            style={{
              width: '40mm',
              height: '40mm',
              borderRadius: '50%',
              margin: '0 auto',
              overflow: 'hidden',
              border: '3px solid rgba(255,255,255,0.3)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
              background: 'rgba(255,255,255,0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {personalInfo.photo ? (
              <img
                src={personalInfo.photo}
                alt={personalInfo.fullName}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <span style={{ fontSize: '14mm', fontWeight: 700, opacity: 0.5 }}>
                {personalInfo.fullName ? personalInfo.fullName[0] : '?'}
              </span>
            )}
          </div>
        </div>

        {/* Name & Title */}
        <div style={{ textAlign: 'center' }}>
          <h1
            style={{
              fontSize: '5.5mm',
              fontWeight: 700,
              margin: 0,
              lineHeight: 1.4,
              letterSpacing: '0.2mm',
            }}
          >
            {personalInfo.fullName || 'الاسم الكامل'}
          </h1>
          <p
            style={{
              fontSize: '3.2mm',
              opacity: 0.85,
              margin: '1.5mm 0 0 0',
              fontWeight: 500,
            }}
          >
            {personalInfo.jobTitle || 'المسمى الوظيفي'}
          </p>
          {personalInfo.jobTitleEn && (
            <p style={{ fontSize: '2.8mm', opacity: 0.7, margin: '1mm 0 0 0', direction: 'ltr' }}>
              {personalInfo.jobTitleEn}
            </p>
          )}
        </div>

        {/* Personal Motto */}
        {personalMotto && (
          <div
            style={{
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '2mm',
              padding: '3mm 4mm',
              textAlign: 'center',
              fontStyle: 'italic',
              fontSize: '2.5mm',
              lineHeight: 1.6,
              borderRight: '1mm solid rgba(255,255,255,0.3)',
            }}
          >
            &ldquo;{personalMotto}&rdquo;
          </div>
        )}

        {/* Contact Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5mm' }}>
          <SectionTitleDark>معلومات التواصل</SectionTitleDark>

          {personalInfo.phone && (
            <ContactItem icon="&#9742;" text={personalInfo.phone} dir="ltr" />
          )}
          {personalInfo.email && (
            <ContactItem icon="&#9993;" text={personalInfo.email} dir="ltr" />
          )}
          {personalInfo.address && (
            <ContactItem icon="&#9906;" text={personalInfo.address} />
          )}
          {personalInfo.nationality && (
            <ContactItem icon="&#9873;" text={personalInfo.nationality} />
          )}
          {personalInfo.website && (
            <ContactItem icon="&#127760;" text={personalInfo.website} dir="ltr" />
          )}
          {personalInfo.linkedin && (
            <ContactItem icon="in" text={personalInfo.linkedin} dir="ltr" />
          )}
        </div>

        {/* Personal Traits */}
        {(personalInfo.nationality || personalMotto) && (
          <div>
            <SectionTitleDark>الصفات الشخصية</SectionTitleDark>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5mm' }}>
              {['ملتزم', 'منظم', 'متطور', 'قيادي', 'متعاون', 'طموح'].map((trait) => (
                <span
                  key={trait}
                  style={{
                    background: 'rgba(255,255,255,0.15)',
                    padding: '1.5mm 3mm',
                    borderRadius: '4mm',
                    fontSize: '2.3mm',
                    fontWeight: 500,
                    border: '1px solid rgba(255,255,255,0.2)',
                  }}
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {languages.length > 0 && (
          <div>
            <SectionTitleDark>اللغات</SectionTitleDark>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5mm' }}>
              {languages.map((lang) => (
                <div key={lang.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1mm' }}>
                    <span style={{ fontSize: '2.5mm', fontWeight: 500 }}>{lang.name || 'لغة'}</span>
                    <span style={{ fontSize: '2mm', opacity: 0.7 }}>{proficiencyLabels[lang.proficiency]}</span>
                  </div>
                  <div
                    style={{
                      height: '2mm',
                      background: 'rgba(255,255,255,0.2)',
                      borderRadius: '1mm',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: proficiencyWidth[lang.proficiency],
                        background: 'rgba(255,255,255,0.7)',
                        borderRadius: '1mm',
                        transition: 'width 0.3s',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Closing word at bottom of sidebar */}
        {closingWord && (
          <div
            style={{
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '2mm',
              padding: '3mm',
              textAlign: 'center',
              fontSize: '2.3mm',
              lineHeight: 1.6,
              borderTop: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            {closingWord}
          </div>
        )}
      </div>

      {/* Right Column - Main Content */}
      <div
        style={{
          width: '65%',
          padding: '18mm 12mm 10mm 14mm',
          display: 'flex',
          flexDirection: 'column',
          gap: '5mm',
        }}
      >
        {/* Summary */}
        {summary && (
          <Section>
            <SectionTitle>النبذة الشخصية</SectionTitle>
            <p
              style={{
                fontSize: '2.8mm',
                lineHeight: 1.8,
                color: '#4B5563',
                margin: 0,
                textAlign: 'justify',
              }}
            >
              {summary}
            </p>
          </Section>
        )}

        {/* Experience */}
        {experiences.length > 0 && (
          <Section>
            <SectionTitle>الخبرات المهنية</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3mm' }}>
              {experiences.map((exp) => (
                <div
                  key={exp.id}
                  style={{
                    position: 'relative',
                    paddingRight: '4mm',
                    borderRight: '1.5px solid #0F4C81',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      right: '-2.5mm',
                      top: '1mm',
                      width: '3.5mm',
                      height: '3.5mm',
                      borderRadius: '50%',
                      background: '#0F4C81',
                      border: '2px solid #fff',
                      boxShadow: '0 0 0 1px #0F4C81',
                    }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <h4 style={{ fontSize: '3mm', fontWeight: 700, color: '#0F4C81', margin: 0 }}>
                      {exp.jobTitle || 'المسمى الوظيفي'}
                    </h4>
                    <span style={{ fontSize: '2.2mm', color: '#6B7280', direction: 'ltr' }}>
                      {exp.startDate}{exp.endDate ? ` - ${exp.endDate}` : exp.current ? ' - حتى الآن' : ''}
                    </span>
                  </div>
                  <p style={{ fontSize: '2.5mm', color: '#1E88E5', fontWeight: 600, margin: '0.5mm 0 0 0' }}>
                    {exp.organization || 'الجهة'}
                  </p>
                  {exp.description && (
                    <p style={{ fontSize: '2.5mm', color: '#4B5563', lineHeight: 1.7, margin: '1mm 0 0 0' }}>
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <Section>
            <SectionTitle>المهارات</SectionTitle>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2mm' }}>
              {skills.map((skill) => (
                <div
                  key={skill.id}
                  style={{
                    width: 'calc(50% - 1mm)',
                    marginBottom: '1mm',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1mm' }}>
                    <span style={{ fontSize: '2.5mm', fontWeight: 500 }}>{skill.name || 'مهارة'}</span>
                    <span style={{ fontSize: '2mm', color: '#6B7280' }}>{skill.level}%</span>
                  </div>
                  <div
                    style={{
                      height: '2.5mm',
                      background: '#E5E7EB',
                      borderRadius: '1.5mm',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${skill.level}%`,
                        background: 'linear-gradient(90deg, #0F4C81, #42A5F5)',
                        borderRadius: '1.5mm',
                        transition: 'width 0.3s',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <Section>
            <SectionTitle>التعليم</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5mm' }}>
              {education.map((edu) => (
                <div
                  key={edu.id}
                  style={{
                    background: '#F8FBFF',
                    borderRadius: '2mm',
                    padding: '3mm 4mm',
                    borderRight: '1.5mm solid #0F4C81',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <h4 style={{ fontSize: '2.8mm', fontWeight: 700, color: '#0F4C81', margin: 0 }}>
                      {edu.degree || 'المؤهل'} {edu.major ? `في ${edu.major}` : ''}
                    </h4>
                    <span style={{ fontSize: '2.2mm', color: '#6B7280' }}>{edu.graduationYear}</span>
                  </div>
                  <p style={{ fontSize: '2.4mm', color: '#4B5563', margin: '1mm 0 0 0' }}>
                    {edu.university || 'الجامعة'}
                    {edu.grade ? ` | التقدير: ${edu.grade}` : ''}
                  </p>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Courses */}
        {courses.length > 0 && (
          <Section>
            <SectionTitle>الدورات والشهادات</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2mm' }}>
              {courses.map((course) => (
                <div
                  key={course.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '2mm 0',
                    borderBottom: '1px solid #F3F4F6',
                  }}
                >
                  <div>
                    <p style={{ fontSize: '2.5mm', fontWeight: 600, margin: 0 }}>{course.certificate || 'الشهادة'}</p>
                    <p style={{ fontSize: '2.2mm', color: '#6B7280', margin: '0.5mm 0 0 0' }}>{course.organization}</p>
                  </div>
                  <span style={{ fontSize: '2.2mm', color: '#6B7280' }}>{course.date}</span>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Vision */}
        {vision && (
          <Section>
            <SectionTitle>الرؤية المهنية</SectionTitle>
            <p
              style={{
                fontSize: '2.7mm',
                lineHeight: 1.7,
                color: '#4B5563',
                margin: 0,
                background: '#F8FBFF',
                padding: '3mm 4mm',
                borderRadius: '2mm',
                borderRight: '1.5mm solid #42A5F5',
              }}
            >
              {vision}
            </p>
          </Section>
        )}

        {/* Spacer */}
        <div style={{ flex: 1 }} />
      </div>
    </div>
  );
}

// Helper components

function Section({ children }: { children: React.ReactNode }) {
  return <div>{children}</div>;
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{
        fontSize: '3.5mm',
        fontWeight: 700,
        color: '#0F4C81',
        marginBottom: '3mm',
        paddingBottom: '1.5mm',
        borderBottom: '1.5px solid #E5E7EB',
        display: 'flex',
        alignItems: 'center',
        gap: '2mm',
      }}
    >
      <span
        style={{
          display: 'inline-block',
          width: '1.5mm',
          height: '4mm',
          background: 'linear-gradient(180deg, #0F4C81, #42A5F5)',
          borderRadius: '0.5mm',
        }}
      />
      {children}
    </h2>
  );
}

function SectionTitleDark({ children }: { children: React.ReactNode }) {
  return (
    <h3
      style={{
        fontSize: '3mm',
        fontWeight: 700,
        marginBottom: '2mm',
        paddingBottom: '1mm',
        borderBottom: '1px solid rgba(255,255,255,0.2)',
        letterSpacing: '0.3mm',
      }}
    >
      {children}
    </h3>
  );
}

function ContactItem({ icon, text, dir }: { icon: string; text: string; dir?: string }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '2mm',
        fontSize: '2.4mm',
      }}
    >
      <span
        style={{
          width: '5mm',
          height: '5mm',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: icon.length > 2 ? '1.8mm' : '2.5mm',
          fontWeight: 700,
          flexShrink: 0,
        }}
      >
        {icon}
      </span>
      <span style={{ wordBreak: 'break-all', direction: dir || 'rtl' as const }}>{text}</span>
    </div>
  );
}

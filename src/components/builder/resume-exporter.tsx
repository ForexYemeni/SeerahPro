'use client';

import { useState, RefObject } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  X, Download, FileText, ImageIcon, Loader2, CheckCircle2, Monitor, Printer
} from 'lucide-react';
import { toast } from 'sonner';

interface ResumeExporterProps {
  onClose: () => void;
  resumeRef: RefObject<HTMLDivElement | null>;
}

export function ResumeExporter({ onClose, resumeRef }: ResumeExporterProps) {
  const [exporting, setExporting] = useState(false);
  const [activeTab, setActiveTab] = useState<'pdf' | 'image'>('pdf');

  const exportPDF = async () => {
    const element = resumeRef.current;
    if (!element) {
      toast.error('لم يتم العثور على محتوى السيرة الذاتية');
      return;
    }

    setExporting(true);
    try {
      const html2canvas = (await import('html2canvas')).default;
      const jsPDF = (await import('jspdf')).default;

      // Hide the preview panel temporarily to get the raw template
      // Use a higher scale for better quality
      const canvas = await html2canvas(element, {
        scale: 3,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        width: element.scrollWidth,
        height: element.scrollHeight,
      });

      const imgData = canvas.toDataURL('image/png', 1.0);

      // A4 dimensions in mm
      const pdfWidth = 210;
      const pdfHeight = 297;

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const imgWidth = pdfWidth;
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;

      // If image fits in one page
      if (imgHeight <= pdfHeight) {
        pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      } else {
        // Multi-page PDF
        let position = 0;
        let remainingHeight = imgHeight;
        let page = 0;

        while (remainingHeight > 0) {
          if (page > 0) pdf.addPage();
          pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
          position -= pdfHeight;
          remainingHeight -= pdfHeight;
          page++;
        }
      }

      // Generate filename with current date
      const now = new Date();
      const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      const filename = `seerahpro-resume-${dateStr}.pdf`;

      // Download the PDF
      pdf.save(filename);
      toast.success('تم تنزيل ملف PDF بنجاح!');
    } catch (error) {
      console.error('PDF export error:', error);
      toast.error('حدث خطأ أثناء تصدير PDF');
    } finally {
      setExporting(false);
    }
  };

  const exportImage = async (format: 'png' | 'jpeg') => {
    const element = resumeRef.current;
    if (!element) {
      toast.error('لم يتم العثور على محتوى السيرة الذاتية');
      return;
    }

    setExporting(true);
    try {
      const html2canvas = (await import('html2canvas')).default;

      const canvas = await html2canvas(element, {
        scale: 3, // 3x for high quality (effective ~300 DPI at A4)
        useCORS: true,
        allowTaint: true,
        backgroundColor: format === 'png' ? undefined : '#ffffff',
        logging: false,
        width: element.scrollWidth,
        height: element.scrollHeight,
      });

      // Generate filename with current date
      const now = new Date();
      const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      const filename = `seerahpro-resume-${dateStr}.${format}`;

      // Create a download link and trigger download
      const link = document.createElement('a');
      link.download = filename;
      link.href = canvas.toDataURL(format === 'png' ? 'image/png' : 'image/jpeg', 1.0);

      // Append to body, click, and remove (needed for Firefox)
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success(`تم تنزيل الصورة بصيغة ${format.toUpperCase()} بنجاح!`);
    } catch (error) {
      console.error('Image export error:', error);
      toast.error('حدث خطأ أثناء تصدير الصورة');
    } finally {
      setExporting(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 sm:p-6 pb-0">
            <h2 className="text-lg sm:text-xl font-bold gradient-text">تصدير السيرة الذاتية</h2>
            <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0 rounded-full">
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 p-4 sm:p-6 pb-3 sm:pb-4">
            <button
              onClick={() => setActiveTab('pdf')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl text-sm font-medium transition-all flex-1 ${
                activeTab === 'pdf'
                  ? 'bg-[#0F4C81] text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
              PDF
            </button>
            <button
              onClick={() => setActiveTab('image')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl text-sm font-medium transition-all flex-1 ${
                activeTab === 'image'
                  ? 'bg-[#0F4C81] text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <ImageIcon className="w-4 h-4 sm:w-5 sm:h-5" />
              صورة
            </button>
          </div>

          {/* Content */}
          <div className="px-4 sm:px-6 pb-4 sm:pb-6">
            {activeTab === 'pdf' && (
              <div className="space-y-4">
                <Card className="border-0 shadow-md rounded-2xl">
                  <CardContent className="p-3 sm:p-4 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 bg-green-50 rounded-xl flex items-center justify-center shrink-0">
                        <Printer className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">PDF جاهز للطباعة</p>
                        <p className="text-xs text-muted-foreground">حجم A4 | جودة عالية</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0" />
                        حجم A4 دقيق
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0" />
                        دعم كامل للغة العربية
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0" />
                        جودة 300 DPI
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0" />
                        تنزيل مباشر إلى وحدة التخزين
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Button
                  onClick={exportPDF}
                  disabled={exporting}
                  className="w-full bg-gradient-to-r from-[#0F4C81] to-[#1E88E5] text-white rounded-xl h-11 sm:h-12 hover:shadow-lg transition-all text-sm sm:text-base"
                >
                  {exporting ? (
                    <>
                      <Loader2 className="w-4 h-4 ml-2 animate-spin" />
                      جاري التصدير...
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4 ml-2" />
                      تنزيل PDF
                    </>
                  )}
                </Button>
              </div>
            )}

            {activeTab === 'image' && (
              <div className="space-y-4">
                <Card className="border-0 shadow-md rounded-2xl">
                  <CardContent className="p-3 sm:p-4 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                        <Monitor className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">صورة عالية الجودة</p>
                        <p className="text-xs text-muted-foreground">4K Quality | 300 DPI</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0" />
                        جودة 4K فائقة الوضوح
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0" />
                        دعم PNG و JPEG
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0" />
                        تنزيل مباشر إلى وحدة التخزين
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-2 gap-3">
                  <Button
                    onClick={() => exportImage('png')}
                    disabled={exporting}
                    className="bg-gradient-to-r from-[#0F4C81] to-[#1E88E5] text-white rounded-xl h-11 sm:h-12 hover:shadow-lg transition-all text-sm"
                  >
                    {exporting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <Download className="w-4 h-4 ml-1" />
                        PNG
                      </>
                    )}
                  </Button>
                  <Button
                    onClick={() => exportImage('jpeg')}
                    disabled={exporting}
                    variant="outline"
                    className="rounded-xl h-11 sm:h-12 border-[#0F4C81]/20 text-[#0F4C81] hover:bg-[#0F4C81]/5 text-sm"
                  >
                    {exporting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <Download className="w-4 h-4 ml-1" />
                        JPEG
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

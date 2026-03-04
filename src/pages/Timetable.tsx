import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { timeSlots } from "@/lib/mockData";
import { Download, Printer, ChevronLeft, ChevronRight, Calendar, Loader2 } from "lucide-react";
import { useRef, useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { toast } from "sonner";

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const hours = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];

const Timetable = () => {
  const [currentWeek, setCurrentWeek] = useState(8);
  const [isDownloading, setIsDownloading] = useState(false);
  const timetableRef = useRef<HTMLDivElement>(null);

  const getSlotForCell = (day: string, hour: string) => {
    return timeSlots.find(slot => {
      const slotStart = parseInt(slot.startTime.split(':')[0]);
      const cellHour = parseInt(hour.split(':')[0]);
      return slot.day === day && slotStart === cellHour;
    });
  };

  const getSlotDuration = (slot: typeof timeSlots[0]) => {
    const start = parseInt(slot.startTime.split(':')[0]);
    const end = parseInt(slot.endTime.split(':')[0]);
    return end - start;
  };

  const getSlotColor = (type: string) => {
    switch (type) {
      case 'lesson':
        return 'bg-primary/10 border-primary/30 text-primary';
      case 'practical':
        return 'bg-success/10 border-success/30 text-success';
      case 'games':
        return 'bg-warning/10 border-warning/30 text-warning';
      default:
        return 'bg-muted';
    }
  };

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const handleDownloadPDF = useCallback(async () => {
    if (!timetableRef.current) return;

    setIsDownloading(true);
    try {
      const canvas = await html2canvas(timetableRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 10;

      pdf.setFontSize(16);
      pdf.text(`Timetable - Week ${currentWeek}`, pdfWidth / 2, 8, { align: 'center' });
      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      pdf.save(`timetable-week-${currentWeek}.pdf`);

      toast.success('PDF downloaded successfully!');
    } catch (error) {
      console.error('PDF generation failed:', error);
      toast.error('Failed to generate PDF. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  }, [currentWeek]);

  return (
    <DashboardLayout>
      {/* Hero Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold font-serif tracking-tight text-primary uppercase">
          Timetable Dashboard
        </h1>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mt-3 rounded-full" />
      </div>
      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 print:hidden">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => setCurrentWeek(w => w - 1)}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-muted-foreground" />
            <span className="font-semibold">Week {currentWeek}</span>
            <span className="text-muted-foreground">of 12</span>
          </div>
          <Button variant="outline" size="icon" onClick={() => setCurrentWeek(w => w + 1)}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="w-4 h-4 mr-2" />
            Print
          </Button>
          <Button variant="outline" onClick={handleDownloadPDF} disabled={isDownloading}>
            {isDownloading ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Download className="w-4 h-4 mr-2" />
            )}
            {isDownloading ? 'Generating...' : 'Download PDF'}
          </Button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-primary/20 border border-primary/30" />
          <span className="text-sm">Lesson</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-success/20 border border-success/30" />
          <span className="text-sm">Practical</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-warning/20 border border-warning/30" />
          <span className="text-sm">Games/PE</span>
        </div>
      </div>

      {/* Timetable Grid */}
      <Card className="overflow-hidden" ref={timetableRef}>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              {/* Header */}
              <div className="grid grid-cols-6 border-b bg-muted/50">
                <div className="p-4 font-semibold text-muted-foreground">Time</div>
                {days.map(day => (
                  <div key={day} className="p-4 font-semibold text-center border-l">
                    {day}
                  </div>
                ))}
              </div>

              {/* Time Rows */}
              {hours.map((hour) => (
                <div key={hour} className="grid grid-cols-6 border-b last:border-b-0">
                  <div className="p-4 font-mono text-sm text-muted-foreground border-r bg-muted/30">
                    {hour}
                  </div>
                  {days.map(day => {
                    const slot = getSlotForCell(day, hour);
                    if (slot) {
                      const duration = getSlotDuration(slot);
                      return (
                        <div 
                          key={`${day}-${hour}`} 
                          className={cn(
                            "p-2 border-l relative",
                            getSlotColor(slot.type)
                          )}
                          style={{ 
                            gridRow: `span ${duration}`,
                            minHeight: `${duration * 60}px`
                          }}
                        >
                          <div className="space-y-1">
                            <Badge variant="outline" className="font-mono text-xs">
                              {slot.subject}
                            </Badge>
                            <p className="text-xs font-medium truncate">
                              {slot.teacher.split(' ').slice(-1)[0]}
                            </p>
                            <p className="text-xs opacity-80">
                              {slot.room}
                            </p>
                            <p className="text-xs opacity-60">
                              {slot.startTime} - {slot.endTime}
                            </p>
                          </div>
                        </div>
                      );
                    }
                    const isPartOfSlot = timeSlots.some(s => {
                      if (s.day !== day) return false;
                      const slotStart = parseInt(s.startTime.split(':')[0]);
                      const slotEnd = parseInt(s.endTime.split(':')[0]);
                      const cellHour = parseInt(hour.split(':')[0]);
                      return cellHour > slotStart && cellHour < slotEnd;
                    });
                    
                    if (isPartOfSlot) {
                      return null;
                    }
                    
                    return (
                      <div 
                        key={`${day}-${hour}`} 
                        className="p-2 border-l min-h-[60px] hover:bg-muted/30 transition-colors cursor-pointer"
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default Timetable;

import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useAuth } from "@/contexts/AuthContext";
import { StatCard } from "@/components/dashboard/StatCard";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { TodaySchedule } from "@/components/dashboard/TodaySchedule";
import { 
  GraduationCap, 
  Users, 
  BookOpen, 
  Building2, 
  Calendar,
  AlertTriangle,
  Plus,
  Zap
} from "lucide-react";
import { dashboardStats, recentActivities } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AddSubjectDialog } from "@/components/dialogs/AddSubjectDialog";
import { AddTeacherDialog } from "@/components/dialogs/AddTeacherDialog";
import { AddRoomDialog } from "@/components/dialogs/AddRoomDialog";
import { AddPupilDialog } from "@/components/dialogs/AddPupilDialog";
import { GenerateTimetableDialog } from "@/components/dialogs/GenerateTimetableDialog";

const Index = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [showAddSubject, setShowAddSubject] = useState(false);
  const [showAddTeacher, setShowAddTeacher] = useState(false);
  const [showAddRoom, setShowAddRoom] = useState(false);
  const [showAddPupil, setShowAddPupil] = useState(false);
  const [showGenerateTimetable, setShowGenerateTimetable] = useState(false);

  return (
    <DashboardLayout>
      {/* Hero Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold font-serif tracking-tight text-primary uppercase">
          Dashboard
        </h1>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mt-3 rounded-full" />
      </div>

      {/* Welcome Banner */}
      <div className="mb-8 relative overflow-hidden rounded-2xl shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--accent)/0.3),transparent_60%)]" />
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-accent via-accent/50 to-transparent" />
        <div className="relative z-10 p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground tracking-wide text-center font-serif uppercase">
            Welcome to Kabale Preparatory School's Timetable System
          </h2>
          <p className="text-center text-primary-foreground/70 mt-2 text-sm">
            Manage schedules, teachers, subjects, and rooms — all in one place
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
        <StatCard
          title="Total Pupils"
          value={dashboardStats.totalPupils.toLocaleString()}
          icon={GraduationCap}
          trend={{ value: 12, isPositive: true }}
          variant="primary"
        />
        <StatCard
          title="Teachers"
          value={dashboardStats.totalTeachers}
          icon={Users}
          variant="success"
        />
        <StatCard
          title="Subjects"
          value={dashboardStats.totalSubjects}
          icon={BookOpen}
          variant="accent"
        />
        <StatCard
          title="Rooms"
          value={dashboardStats.totalRooms}
          icon={Building2}
          variant="default"
        />
        <StatCard
          title="Active Classes"
          value={dashboardStats.activeClasses}
          icon={Calendar}
          variant="primary"
        />
        <StatCard
          title="Conflicts"
          value={dashboardStats.conflictsDetected}
          icon={AlertTriangle}
          variant="warning"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <TodaySchedule />
        </div>
        <div>
          <RecentActivity activities={recentActivities} />
        </div>
      </div>

      {/* Quick Actions - Admin Only */}
      {isAdmin && (
        <Card className="border-border/50 shadow-sm overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-muted/50 to-transparent pb-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary/10">
                <Zap className="w-4 h-4 text-primary" />
              </div>
              <CardTitle className="text-lg font-serif">Quick Actions</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Button 
                className="bg-primary hover:bg-primary/90 shadow-md shadow-primary/20 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
                onClick={() => setShowAddSubject(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add New Subject
              </Button>
              <Button 
                variant="outline"
                className="border-success/30 text-success hover:bg-success/10 hover:border-success/50 transition-all duration-200 hover:-translate-y-0.5"
                onClick={() => setShowAddTeacher(true)}
              >
                <Users className="w-4 h-4 mr-2" />
                Add Teacher
              </Button>
              <Button 
                variant="outline"
                className="border-accent/30 text-accent-foreground hover:bg-accent/10 hover:border-accent/50 transition-all duration-200 hover:-translate-y-0.5"
                onClick={() => setShowAddRoom(true)}
              >
                <Building2 className="w-4 h-4 mr-2" />
                Add Room
              </Button>
              <Button 
                variant="outline"
                className="border-warning/30 text-warning hover:bg-warning/10 hover:border-warning/50 transition-all duration-200 hover:-translate-y-0.5"
                onClick={() => setShowAddPupil(true)}
              >
                <GraduationCap className="w-4 h-4 mr-2" />
                Add Pupil
              </Button>
              <Button 
                variant="outline"
                className="border-primary/30 text-primary hover:bg-primary/10 hover:border-primary/50 transition-all duration-200 hover:-translate-y-0.5"
                onClick={() => setShowGenerateTimetable(true)}
              >
                <Calendar className="w-4 h-4 mr-2" />
                Generate Timetable
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Dialogs - Admin Only */}
      {isAdmin && (
        <>
          <AddSubjectDialog open={showAddSubject} onOpenChange={setShowAddSubject} />
          <AddTeacherDialog open={showAddTeacher} onOpenChange={setShowAddTeacher} />
          <AddRoomDialog open={showAddRoom} onOpenChange={setShowAddRoom} />
          <AddPupilDialog open={showAddPupil} onOpenChange={setShowAddPupil} />
          <GenerateTimetableDialog open={showGenerateTimetable} onOpenChange={setShowGenerateTimetable} />
        </>
      )}
    </DashboardLayout>
  );
};

export default Index;

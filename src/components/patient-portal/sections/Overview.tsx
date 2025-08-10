import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Calendar, 
  FileText, 
  Pill, 
  Clock, 
  Plus, 
  Eye, 
  Download 
} from "lucide-react";
import { StatsCard } from "../StatsCard";
import { 
  Appointment, 
  MedicalRecord, 
  CalendarEvent, 
  Prescription 
} from "../types";

interface OverviewProps {
  appointments: Appointment[];
  medicalRecords: MedicalRecord[];
  calendarEvents: CalendarEvent[];
  prescriptions: Prescription[];
  unreadMessages: number;
  handleBookAppointment: () => void;
  handleViewAllRecords: () => void;
  handleViewDetails: (id: string, type: string) => void;
  handleDownloadRecord: (id: string) => void;
  setActiveTab: (tab: string) => void;
}

export const Overview = ({
  appointments,
  medicalRecords,
  calendarEvents,
  prescriptions,
  unreadMessages,
  handleBookAppointment,
  handleViewAllRecords,
  handleViewDetails,
  handleDownloadRecord,
  setActiveTab,
}: OverviewProps) => {
  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Welcome Section */}
      <Card className="p-8 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 border-primary/20 shadow-card">
        <div className="flex items-center space-x-3">
          <div className="animate-float">
            <span className="text-4xl">👋</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Welcome back, John!</h1>
            <p className="text-muted-foreground mt-1">Here's your health information and upcoming appointments.</p>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="UPCOMING APPOINTMENTS" 
          value={calendarEvents.length} 
          icon={Calendar} 
          color="from-primary to-primary-glow"
        />
        <StatsCard 
          title="ACTIVE PRESCRIPTIONS" 
          value={prescriptions.filter(p => p.status === "active").length} 
          icon={Pill} 
          color="from-accent to-accent/80"
        />
        <StatsCard 
          title="MEDICAL RECORDS" 
          value={medicalRecords.length} 
          icon={FileText} 
          color="from-medical-info to-primary"
        />
        <StatsCard 
          title="TOTAL VISITS" 
          value={15} 
          icon={Clock} 
          color="from-medical-success to-accent"
        />
      </div>

      {/* Upcoming Appointments */}
      <Card className="p-6 shadow-card animate-slide-in-right">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-foreground flex items-center">
            <Calendar className="h-5 w-5 mr-2 text-primary" />
            Upcoming Appointments
          </h2>
          <Button 
            variant="outline" 
            size="sm" 
            className="hover:bg-primary hover:text-primary-foreground transition-colors"
            onClick={handleBookAppointment}
          >
            <Plus className="h-4 w-4 mr-2" />
            Book
          </Button>
        </div>
        {appointments.length > 0 ? (
          <div className="space-y-4">
            {appointments.slice(0, 2).map((appointment, index) => (
              <div 
                key={appointment.id} 
                className="p-4 bg-gradient-to-r from-background to-secondary/50 rounded-lg border border-border hover:shadow-md transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-foreground">{appointment.doctor}</h3>
                  <Badge variant={appointment.status === "confirmed" ? "default" : "secondary"}>
                    {appointment.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{appointment.specialty}</p>
                <p className="text-sm text-primary font-medium">{appointment.date} at {appointment.time}</p>
                <p className="text-sm text-muted-foreground">{appointment.location}</p>
                {appointment.notes && (
                  <p className="text-sm text-accent mt-2 font-medium">Notes: {appointment.notes}</p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4 animate-pulse-soft" />
            <p className="text-foreground font-medium mb-2">No upcoming appointments</p>
            <p className="text-muted-foreground mb-4">Get started by booking your first appointment.</p>
            <Button 
              className="bg-gradient-to-r from-primary to-primary-glow hover:shadow-glow transition-all"
              onClick={handleBookAppointment}
            >
              Book Appointment
            </Button>
          </div>
        )}
      </Card>

      {/* Recent Medical Records */}
      <Card className="p-6 shadow-card animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-foreground flex items-center">
            <FileText className="h-5 w-5 mr-2 text-accent" />
            Recent Medical Records
          </h2>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-primary hover:text-primary-foreground hover:bg-primary"
            onClick={handleViewAllRecords}
          >
            View All →
          </Button>
        </div>
        {medicalRecords.map((record, index) => (
          <div 
            key={record.id} 
            className="p-4 bg-gradient-to-r from-background to-secondary/50 rounded-lg border border-border hover:shadow-md transition-all duration-300"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium text-foreground">{record.doctor}</h3>
              <div className="flex space-x-2">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleViewDetails(record.id, "medical record")}
                >
                  <Eye className="h-4 w-4" />
                  View Details
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleDownloadRecord(record.id)}
                >
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="flex items-center space-x-2 mb-2">
              <FileText className="h-4 w-4 text-accent" />
              <span className="text-foreground font-medium">{record.condition}</span>
            </div>
            <p className="text-sm text-muted-foreground mb-2">📅 {record.date}</p>
            <p className="text-sm text-foreground mb-2"><strong>Treatment:</strong> {record.treatment}</p>
            <p className="text-sm text-muted-foreground"><strong>Notes:</strong> {record.notes}</p>
          </div>
        ))}
      </Card>

      {/* Quick Actions */}
      <Card className="p-6 shadow-card animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
        <h2 className="text-xl font-semibold text-foreground mb-6">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Button 
            variant="outline" 
            className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-primary hover:text-primary-foreground transition-all"
            onClick={() => setActiveTab("calendar")}
          >
            <span className="text-2xl">📅</span>
            <span className="text-sm font-medium">Calendar</span>
          </Button>
          <Button 
            variant="outline" 
            className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-accent hover:text-accent-foreground transition-all relative"
            onClick={() => setActiveTab("messages")}
          >
            <span className="text-2xl">✉️</span>
            <span className="text-sm font-medium">Messages</span>
            {unreadMessages > 0 && (
              <Badge variant="destructive" className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center">
                {unreadMessages}
              </Badge>
            )}
          </Button>
          <Button 
            variant="outline" 
            className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-green-600 hover:text-white transition-all"
            onClick={() => setActiveTab("billing")}
          >
            <span className="text-2xl">💳</span>
            <span className="text-sm font-medium">Billing</span>
          </Button>
          <Button 
            variant="outline" 
            className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-blue-600 hover:text-white transition-all"
            onClick={() => setActiveTab("health-analytics")}
          >
            <span className="text-2xl">📊</span>
            <span className="text-sm font-medium">Analytics</span>
          </Button>
        </div>
      </Card>
    </div>
  );
}; 
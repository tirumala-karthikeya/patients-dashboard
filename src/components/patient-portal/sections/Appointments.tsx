import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";
import { Appointment } from "../types";

interface AppointmentsProps {
  appointments: Appointment[];
  handleBookAppointment: () => void;
}

export const Appointments = ({ appointments, handleBookAppointment }: AppointmentsProps) => {
  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">All Appointments</h1>
        <Button 
          className="bg-gradient-to-r from-primary to-primary-glow hover:shadow-glow transition-all"
          onClick={handleBookAppointment}
        >
          <Plus className="h-4 w-4 mr-2" />
          Book Appointment
        </Button>
      </div>
      
      {appointments.map((appointment, index) => (
        <Card 
          key={appointment.id} 
          className="p-6 shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 animate-scale-in"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">{appointment.doctor}</h3>
            <Badge variant={appointment.status === "confirmed" ? "default" : "secondary"}>
              {appointment.status}
            </Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Specialty</p>
              <p className="text-foreground font-medium mb-3">{appointment.specialty}</p>
              
              <p className="text-sm text-muted-foreground mb-1">Date & Time</p>
              <p className="text-primary font-medium mb-3">{appointment.date} at {appointment.time}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Location</p>
              <p className="text-foreground font-medium mb-3">{appointment.location}</p>
              
              {appointment.notes && (
                <>
                  <p className="text-sm text-muted-foreground mb-1">Notes</p>
                  <p className="text-accent font-medium">{appointment.notes}</p>
                </>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}; 
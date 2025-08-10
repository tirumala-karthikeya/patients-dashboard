import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";
import { CalendarEvent } from "../types";

interface CalendarProps {
  calendarEvents: CalendarEvent[];
  handleBookAppointment: () => void;
  handleJoinVideoCall: (eventId: string) => void;
  handleSendMessage: () => void;
  setActiveTab: (tab: string) => void;
}

export const Calendar = ({ 
  calendarEvents, 
  handleBookAppointment, 
  handleJoinVideoCall, 
  handleSendMessage, 
  setActiveTab 
}: CalendarProps) => {
  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Calendar View</h1>
        <Button 
          className="bg-gradient-to-r from-primary to-primary-glow hover:shadow-glow transition-all"
          onClick={handleBookAppointment}
        >
          <Plus className="h-4 w-4 mr-2" />
          Book Appointment
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Events List */}
        <div className="lg:col-span-2">
          <Card className="p-6 shadow-card">
            <h2 className="text-xl font-semibold text-foreground mb-4">Upcoming Events</h2>
            <div className="space-y-4">
              {calendarEvents.map((event, index) => (
                <div 
                  key={event.id} 
                  className="p-4 bg-gradient-to-r from-background to-secondary/50 rounded-lg border border-border hover:shadow-md transition-all duration-300"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-foreground">{event.title}</h3>
                    <div className="flex items-center space-x-2">
                      <Badge variant={event.status === "confirmed" ? "default" : "secondary"}>
                        {event.status}
                      </Badge>
                      {event.isVirtual && (
                        <Badge variant="outline" className="text-blue-600 border-blue-600">
                          Virtual
                        </Badge>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{event.doctor}</p>
                  <p className="text-sm text-primary font-medium mb-2">{event.date} at {event.time}</p>
                  <p className="text-sm text-muted-foreground mb-2">Duration: {event.duration}</p>
                  <p className="text-sm text-foreground mb-2">📍 {event.location}</p>
                  {event.notes && (
                    <p className="text-sm text-accent font-medium">Notes: {event.notes}</p>
                  )}
                  {event.isVirtual && event.status === "confirmed" && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="mt-2 bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-300"
                      onClick={() => handleJoinVideoCall(event.id)}
                    >
                      🎥 Join Video Call
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Quick Actions Sidebar */}
        <div className="lg:col-span-1">
          <Card className="p-6 shadow-card">
            <h2 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Button 
                className="w-full bg-gradient-to-r from-primary to-primary-glow hover:shadow-glow transition-all"
                onClick={handleBookAppointment}
              >
                📅 Book New Appointment
              </Button>
              <Button 
                variant="outline" 
                className="w-full hover:bg-accent hover:text-accent-foreground"
                onClick={handleSendMessage}
              >
                💬 Send Message
              </Button>
              <Button 
                variant="outline" 
                className="w-full hover:bg-accent hover:text-accent-foreground"
                onClick={() => setActiveTab("billing")}
              >
                💳 View Billing
              </Button>
              <Button 
                variant="outline" 
                className="w-full hover:bg-accent hover:text-accent-foreground"
                onClick={() => setActiveTab("health-analytics")}
              >
                📊 Health Analytics
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}; 
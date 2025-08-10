import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Message } from "../types";

interface MessagesProps {
  messages: Message[];
  handleSendMessage: () => void;
  handleViewMessage: (messageId: string) => void;
  setActiveTab: (tab: string) => void;
}

export const Messages = ({ 
  messages, 
  handleSendMessage, 
  handleViewMessage, 
  setActiveTab 
}: MessagesProps) => {
  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Messages</h1>
        <Button 
          className="bg-gradient-to-r from-primary to-primary-glow hover:shadow-glow transition-all"
          onClick={handleSendMessage}
        >
          ✉️ Send Message
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Messages List */}
        <div className="lg:col-span-2">
          <Card className="p-6 shadow-card">
            <h2 className="text-xl font-semibold text-foreground mb-4">Recent Messages</h2>
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div 
                  key={message.id} 
                  className={`p-4 rounded-lg border transition-all duration-300 cursor-pointer hover:shadow-md ${
                    message.read 
                      ? "bg-background border-border" 
                      : "bg-blue-50 border-blue-200"
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => handleViewMessage(message.id)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-foreground">{message.subject}</h3>
                    <div className="flex items-center space-x-2">
                      {!message.read && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      )}
                      <Badge 
                        variant={message.priority === "high" ? "destructive" : message.priority === "medium" ? "default" : "secondary"}
                      >
                        {message.priority}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">From: {message.from}</p>
                  <p className="text-sm text-foreground mb-2">{message.content.substring(0, 100)}...</p>
                  <p className="text-xs text-muted-foreground">📅 {message.date}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-1">
          <Card className="p-6 shadow-card">
            <h2 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Button 
                className="w-full bg-gradient-to-r from-primary to-primary-glow hover:shadow-glow transition-all"
                onClick={handleSendMessage}
              >
                ✉️ New Message
              </Button>
              <Button 
                variant="outline" 
                className="w-full hover:bg-accent hover:text-accent-foreground"
                onClick={() => setActiveTab("appointments")}
              >
                📅 Book Appointment
              </Button>
              <Button 
                variant="outline" 
                className="w-full hover:bg-accent hover:text-accent-foreground"
                onClick={() => setActiveTab("prescriptions")}
              >
                💊 Prescription Refill
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}; 
import { 
  Calendar, 
  FileText, 
  Pill, 
  User, 
  MessageSquare,
  CreditCard,
  Activity
} from "lucide-react";
import { NavItem } from "./types";

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navigation = ({ activeTab, setActiveTab }: NavigationProps) => {
  const navItems: NavItem[] = [
    { id: "overview", label: "Overview", icon: Calendar },
    { id: "appointments", label: "Appointments", icon: Calendar },
    { id: "calendar", label: "Calendar", icon: Calendar },
    { id: "medical-records", label: "Medical Records", icon: FileText },
    { id: "prescriptions", label: "Prescriptions", icon: Pill },
    { id: "billing", label: "Billing", icon: CreditCard },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "health-analytics", label: "Health Analytics", icon: Activity },
    { id: "profile", label: "Profile", icon: User }
  ];

  return (
    <nav className="bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-8 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 ${
                  activeTab === item.id
                    ? "border-primary text-primary bg-primary/5"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}; 
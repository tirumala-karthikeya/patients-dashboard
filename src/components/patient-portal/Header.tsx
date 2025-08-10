import { Button } from "@/components/ui/button";
import { Bell, ChevronDown } from "lucide-react";

interface HeaderProps {
  notifications: string[];
  showNotifications: boolean;
  showUserMenu: boolean;
  unreadMessages: number;
  notificationsRef: React.RefObject<HTMLDivElement>;
  userMenuRef: React.RefObject<HTMLDivElement>;
  handleNotifications: () => void;
  handleUserMenu: () => void;
  handleEditProfile: () => void;
  handleLogout: () => void;
  setActiveTab: (tab: string) => void;
}

export const Header = ({
  notifications,
  showNotifications,
  showUserMenu,
  unreadMessages,
  notificationsRef,
  userMenuRef,
  handleNotifications,
  handleUserMenu,
  handleEditProfile,
  handleLogout,
  setActiveTab,
}: HeaderProps) => {
  return (
    <header className="bg-gradient-to-r from-card to-secondary/30 border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center animate-float">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <h1 className="text-xl font-bold text-foreground">Patient Portal</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative" ref={notificationsRef}>
              <Button 
                variant="ghost" 
                size="sm" 
                className="relative hover:bg-primary/10"
                onClick={handleNotifications}
              >
                <Bell className="h-5 w-5 text-muted-foreground" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-pulse-soft"></div>
              </Button>
              {showNotifications && (
                <div className="absolute top-full right-0 mt-2 w-80 bg-card border border-border rounded-lg shadow-lg z-50">
                  <div className="p-4">
                    <h3 className="font-semibold text-foreground mb-2">Notifications</h3>
                    {notifications.length > 0 ? (
                      <div className="space-y-2">
                        {notifications.map((notification, index) => (
                          <div key={index} className="text-sm text-muted-foreground p-2 bg-muted rounded">
                            {notification}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">No new notifications</p>
                    )}
                  </div>
                </div>
              )}
            </div>
            
            <Button 
              variant="ghost" 
              size="sm" 
              className="relative hover:bg-primary/10"
              onClick={() => setActiveTab("messages")}
            >
              <span className="text-xl">✉️</span>
              {unreadMessages > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-xs text-white font-medium">{unreadMessages}</span>
                </div>
              )}
            </Button>
            <div className="flex items-center space-x-2 relative" ref={userMenuRef}>
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                <span className="text-white font-medium text-sm">JD</span>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-foreground hover:bg-primary/10"
                onClick={handleUserMenu}
              >
                JD <ChevronDown className="h-4 w-4 ml-1" />
              </Button>
              {showUserMenu && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg z-50">
                  <div className="py-2">
                    <button
                      className="w-full text-left px-4 py-2 text-sm text-foreground hover:bg-muted"
                      onClick={handleEditProfile}
                    >
                      Edit Profile
                    </button>
                    <button
                      className="w-full text-left px-4 py-2 text-sm text-foreground hover:bg-muted"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}; 
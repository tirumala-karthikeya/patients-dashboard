import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { InsuranceInfo, EmergencyContact } from "../types";

interface ProfileProps {
  insuranceInfo: InsuranceInfo[];
  emergencyContacts: EmergencyContact[];
  handleEditProfile: () => void;
}

export const Profile = ({ insuranceInfo, emergencyContacts, handleEditProfile }: ProfileProps) => {
  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Patient Profile</h1>
        <Button 
          variant="outline" 
          className="hover:bg-primary hover:text-primary-foreground transition-colors"
          onClick={handleEditProfile}
        >
          ✏️ Edit Profile
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Information */}
        <Card className="p-6 shadow-card animate-scale-in">
          <h2 className="text-xl font-semibold text-foreground mb-6">Personal Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">First Name</p>
                <p className="text-foreground font-medium">John</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="text-foreground font-medium">john.doe@example.com</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Date of Birth</p>
                <p className="text-foreground font-medium">01/01/1990</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Last Name</p>
                <p className="text-foreground font-medium">Doe</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="text-foreground font-medium">+1-555-123-4567</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Gender</p>
                <p className="text-foreground font-medium">Male</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Insurance Information */}
        <Card className="p-6 shadow-card animate-scale-in">
          <h2 className="text-xl font-semibold text-foreground mb-6">Insurance Information</h2>
          {insuranceInfo.map((insurance) => (
            <div key={insurance.id} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Provider</p>
                  <p className="text-foreground font-medium">{insurance.provider}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Policy Number</p>
                  <p className="text-foreground font-medium">{insurance.policyNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Group Number</p>
                  <p className="text-foreground font-medium">{insurance.groupNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Copay</p>
                  <p className="text-foreground font-medium">${insurance.copay}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Coverage</p>
                <p className="text-foreground font-medium">{insurance.coverage}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Effective Date</p>
                  <p className="text-foreground font-medium">{insurance.effectiveDate}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Expiry Date</p>
                  <p className="text-foreground font-medium">{insurance.expiryDate}</p>
                </div>
              </div>
            </div>
          ))}
        </Card>
      </div>

      {/* Emergency Contacts */}
      <Card className="p-6 shadow-card animate-scale-in">
        <h2 className="text-xl font-semibold text-foreground mb-6">Emergency Contacts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {emergencyContacts.map((contact) => (
            <div key={contact.id} className="p-4 bg-gradient-to-r from-background to-secondary/50 rounded-lg border border-border">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium text-foreground">{contact.name}</h3>
                {contact.isPrimary && (
                  <Badge variant="default">Primary</Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-1">{contact.relationship}</p>
              <p className="text-sm text-foreground mb-1">📞 {contact.phone}</p>
              {contact.email && (
                <p className="text-sm text-foreground">✉️ {contact.email}</p>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}; 
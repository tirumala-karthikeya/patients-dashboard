import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Prescription } from "../types";

interface PrescriptionsProps {
  prescriptions: Prescription[];
  handleViewPrescriptionDetails: (id: string) => void;
}

export const Prescriptions = ({ prescriptions, handleViewPrescriptionDetails }: PrescriptionsProps) => {
  return (
    <div className="space-y-6 animate-fade-in-up">
      <h1 className="text-3xl font-bold text-foreground">Prescriptions</h1>
      {prescriptions.map((prescription, index) => (
        <Card 
          key={prescription.id} 
          className="p-6 shadow-card hover:shadow-elegant transition-all duration-300 animate-scale-in"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">{prescription.medication}</h3>
            <div className="flex items-center space-x-2">
              <Badge variant={prescription.status === "active" ? "default" : "secondary"}>
                {prescription.status}
              </Badge>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleViewPrescriptionDetails(prescription.id)}
              >
                View Details
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Dosage & Frequency</p>
                <p className="text-foreground font-medium">{prescription.dosage} - {prescription.frequency}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Prescribed Date</p>
                <p className="text-foreground">📅 {prescription.prescribedDate}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Refills Remaining</p>
                <p className="text-accent font-medium">💊 {prescription.refillsRemaining} refills remaining</p>
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="text-foreground">{prescription.duration}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Instructions</p>
                <p className="text-foreground">{prescription.instructions}</p>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}; 
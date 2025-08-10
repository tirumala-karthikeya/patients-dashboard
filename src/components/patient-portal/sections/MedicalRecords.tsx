import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Eye, Download, FileText } from "lucide-react";
import { MedicalRecord } from "../types";

interface MedicalRecordsProps {
  medicalRecords: MedicalRecord[];
  handleViewDetails: (id: string, type: string) => void;
  handleDownloadRecord: (id: string) => void;
}

export const MedicalRecords = ({ 
  medicalRecords, 
  handleViewDetails, 
  handleDownloadRecord 
}: MedicalRecordsProps) => {
  return (
    <div className="space-y-6 animate-fade-in-up">
      <h1 className="text-3xl font-bold text-foreground">Medical Records</h1>
      {medicalRecords.map((record, index) => (
        <Card 
          key={record.id} 
          className="p-6 shadow-card hover:shadow-elegant transition-all duration-300 animate-scale-in"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">{record.doctor}</h3>
            <div className="flex space-x-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleViewDetails(record.id, "medical record")}
              >
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleDownloadRecord(record.id)}
              >
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <FileText className="h-4 w-4 text-accent" />
              <span className="text-foreground font-medium">{record.condition}</span>
            </div>
            <p className="text-muted-foreground">📅 {record.date}</p>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Treatment</p>
              <p className="text-foreground">{record.treatment}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Notes</p>
              <p className="text-foreground">{record.notes}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}; 
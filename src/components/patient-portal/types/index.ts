export interface Appointment {
  id: string;
  doctor: string;
  specialty: string;
  date: string;
  time: string;
  location: string;
  status: "confirmed" | "scheduled";
  notes?: string;
}

export interface MedicalRecord {
  id: string;
  doctor: string;
  condition: string;
  date: string;
  treatment: string;
  notes: string;
}

export interface Prescription {
  id: string;
  medication: string;
  dosage: string;
  frequency: string;
  prescribedDate: string;
  duration: string;
  refillsRemaining: number;
  instructions: string;
  status: "active" | "inactive";
}

export interface CalendarEvent {
  id: string;
  title: string;
  doctor: string;
  date: string;
  time: string;
  duration: string;
  type: "appointment" | "consultation" | "follow-up" | "emergency";
  status: "scheduled" | "confirmed" | "completed" | "cancelled";
  location: string;
  notes?: string;
  isVirtual: boolean;
}

export interface BillingRecord {
  id: string;
  service: string;
  amount: number;
  date: string;
  status: "paid" | "pending" | "overdue";
  paymentMethod?: string;
  invoiceNumber: string;
}

export interface HealthMetric {
  id: string;
  type: "blood_pressure" | "weight" | "heart_rate" | "blood_sugar" | "temperature";
  value: string;
  unit: string;
  date: string;
  trend: "up" | "down" | "stable";
}

export interface Message {
  id: string;
  from: string;
  to: string;
  subject: string;
  content: string;
  date: string;
  read: boolean;
  priority: "low" | "medium" | "high";
}

export interface InsuranceInfo {
  id: string;
  provider: string;
  policyNumber: string;
  groupNumber: string;
  effectiveDate: string;
  expiryDate: string;
  coverage: string;
  copay: number;
}

export interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  email?: string;
  isPrimary: boolean;
}

export interface NavItem {
  id: string;
  label: string;
  icon: any;
} 
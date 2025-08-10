import { useState, useEffect, useRef } from "react";
import {
  Appointment,
  MedicalRecord,
  Prescription,
  CalendarEvent,
  BillingRecord,
  HealthMetric,
  Message,
  InsuranceInfo,
  EmergencyContact,
} from "../types";

export const usePatientPortal = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [notifications, setNotifications] = useState<string[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showBillingModal, setShowBillingModal] = useState(false);
  const [showTelemedicineModal, setShowTelemedicineModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [unreadMessages, setUnreadMessages] = useState(3);
  
  const notificationsRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Sample data
  const appointments: Appointment[] = [
    {
      id: "1",
      doctor: "Dr. Sarah Johnson",
      specialty: "Cardiology",
      date: "Monday, January 15, 2024",
      time: "10:30 AM",
      location: "Main Clinic - Room 205",
      status: "confirmed",
      notes: "Please bring your recent blood work results"
    },
    {
      id: "2",
      doctor: "Dr. Michael Chen",
      specialty: "Dermatology",
      date: "Saturday, January 20, 2024",
      time: "2:00 PM",
      location: "West Wing - Room 103",
      status: "scheduled",
      notes: "Video consultation - please ensure good lighting"
    }
  ];

  const medicalRecords: MedicalRecord[] = [
    {
      id: "1",
      doctor: "Dr. Sarah Johnson",
      condition: "Hypertension",
      date: "December 1, 2023",
      treatment: "Prescribed Lisinopril 10mg daily",
      notes: "Patient showed improvement in blood pressure readings"
    }
  ];

  const prescriptions: Prescription[] = [
    {
      id: "1",
      medication: "Lisinopril",
      dosage: "10mg",
      frequency: "Once daily",
      prescribedDate: "December 1, 2023",
      duration: "30 days",
      refillsRemaining: 2,
      instructions: "Take with food in the morning",
      status: "active"
    },
    {
      id: "2",
      medication: "Ventolin",
      dosage: "90mcg",
      frequency: "As needed",
      prescribedDate: "November 15, 2023",
      duration: "90 days",
      refillsRemaining: 1,
      instructions: "Inhale 2 puffs every 4-6 hours as needed for shortness of breath",
      status: "active"
    }
  ];

  const calendarEvents: CalendarEvent[] = [
    {
      id: "1",
      title: "Cardiology Consultation",
      doctor: "Dr. Sarah Johnson",
      date: "Monday, January 15, 2024",
      time: "10:30 AM",
      duration: "45 minutes",
      type: "consultation",
      status: "confirmed",
      location: "Main Clinic - Room 205",
      notes: "Please bring your recent blood work results",
      isVirtual: false
    },
    {
      id: "2",
      title: "Dermatology Follow-up",
      doctor: "Dr. Michael Chen",
      date: "Saturday, January 20, 2024",
      time: "2:00 PM",
      duration: "30 minutes",
      type: "follow-up",
      status: "scheduled",
      location: "Video Consultation",
      notes: "Video consultation - please ensure good lighting",
      isVirtual: true
    },
    {
      id: "3",
      title: "Annual Physical",
      doctor: "Dr. Emily Rodriguez",
      date: "Wednesday, January 25, 2024",
      time: "9:00 AM",
      duration: "60 minutes",
      type: "appointment",
      status: "scheduled",
      location: "Main Clinic - Room 101",
      isVirtual: false
    }
  ];

  const billingRecords: BillingRecord[] = [
    {
      id: "1",
      service: "Cardiology Consultation",
      amount: 150.00,
      date: "December 15, 2023",
      status: "paid",
      paymentMethod: "Credit Card",
      invoiceNumber: "INV-2023-001"
    },
    {
      id: "2",
      service: "Blood Work",
      amount: 75.50,
      date: "December 10, 2023",
      status: "paid",
      paymentMethod: "Insurance",
      invoiceNumber: "INV-2023-002"
    },
    {
      id: "3",
      service: "Dermatology Consultation",
      amount: 120.00,
      date: "January 5, 2024",
      status: "pending",
      invoiceNumber: "INV-2024-001"
    }
  ];

  const healthMetrics: HealthMetric[] = [
    {
      id: "1",
      type: "blood_pressure",
      value: "120/80",
      unit: "mmHg",
      date: "January 10, 2024",
      trend: "stable"
    },
    {
      id: "2",
      type: "weight",
      value: "70.5",
      unit: "kg",
      date: "January 8, 2024",
      trend: "down"
    },
    {
      id: "3",
      type: "heart_rate",
      value: "72",
      unit: "bpm",
      date: "January 12, 2024",
      trend: "stable"
    }
  ];

  const messages: Message[] = [
    {
      id: "1",
      from: "Dr. Sarah Johnson",
      to: "John Doe",
      subject: "Blood Work Results",
      content: "Your recent blood work results are now available. Please review them in your patient portal.",
      date: "January 12, 2024",
      read: false,
      priority: "medium"
    },
    {
      id: "2",
      from: "Dr. Michael Chen",
      to: "John Doe",
      subject: "Prescription Refill",
      content: "Your prescription for Ventolin has been refilled and is ready for pickup.",
      date: "January 10, 2024",
      read: false,
      priority: "low"
    },
    {
      id: "3",
      from: "Nursing Staff",
      to: "John Doe",
      subject: "Appointment Reminder",
      content: "This is a reminder for your upcoming appointment on Monday, January 15th at 10:30 AM.",
      date: "January 8, 2024",
      read: true,
      priority: "low"
    }
  ];

  const insuranceInfo: InsuranceInfo[] = [
    {
      id: "1",
      provider: "Blue Cross Blue Shield",
      policyNumber: "BCBS123456789",
      groupNumber: "GRP987654321",
      effectiveDate: "January 1, 2024",
      expiryDate: "December 31, 2024",
      coverage: "Family Plan",
      copay: 25
    }
  ];

  const emergencyContacts: EmergencyContact[] = [
    {
      id: "1",
      name: "Jane Doe",
      relationship: "Spouse",
      phone: "+1-555-987-6543",
      email: "jane.doe@example.com",
      isPrimary: true
    },
    {
      id: "2",
      name: "Robert Smith",
      relationship: "Brother",
      phone: "+1-555-456-7890",
      isPrimary: false
    }
  ];

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Event handlers
  const handleBookAppointment = () => {
    alert("Booking appointment...\nThis would open an appointment booking form in a real application.");
  };

  const handleViewAllRecords = () => {
    setActiveTab("medical-records");
  };

  const handleViewDetails = (id: string, type: string) => {
    alert(`Viewing ${type} details for ID: ${id}\nThis would open a detailed view modal in a real application.`);
  };

  const handleDownloadRecord = (id: string) => {
    alert(`Downloading medical record ${id}...\nThis would trigger a download in a real application.`);
  };

  const handleViewPrescriptionDetails = (id: string) => {
    alert(`Viewing prescription details for ID: ${id}\nThis would open a detailed prescription view in a real application.`);
  };

  const handleEditProfile = () => {
    alert("Opening profile editor...\nThis would open a profile editing form in a real application.");
    setShowUserMenu(false);
  };

  const handleNotifications = () => {
    setShowNotifications(!showNotifications);
    if (!showNotifications) {
      setNotifications([
        "Your appointment with Dr. Johnson has been confirmed",
        "You have a new prescription available",
        "Your medical records have been updated"
      ]);
    }
  };

  const handleUserMenu = () => {
    setShowUserMenu(!showUserMenu);
    setShowNotifications(false);
  };

  const handleLogout = () => {
    alert("Logging out...\nThis would redirect to login page in a real application.");
    setShowUserMenu(false);
  };

  const handleJoinVideoCall = (eventId: string) => {
    alert(`Joining video call for event ${eventId}...\nThis would open a video consultation interface in a real application.`);
    setShowTelemedicineModal(true);
  };

  const handleViewBillingDetails = (billingId: string) => {
    alert(`Viewing billing details for ${billingId}...\nThis would open a detailed billing view in a real application.`);
  };

  const handlePayBill = (billingId: string) => {
    alert(`Processing payment for ${billingId}...\nThis would open a payment gateway in a real application.`);
  };

  const handleSendMessage = () => {
    alert("Opening message composer...\nThis would open a message composition interface in a real application.");
    setShowMessageModal(true);
  };

  const handleViewMessage = (messageId: string) => {
    alert(`Viewing message ${messageId}...\nThis would open a detailed message view in a real application.`);
  };

  const handleAddHealthMetric = () => {
    alert("Opening health metric form...\nThis would open a form to add new health metrics in a real application.");
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    console.log("Selected date:", date);
  };

  return {
    // State
    activeTab,
    setActiveTab,
    notifications,
    showNotifications,
    setShowNotifications,
    showUserMenu,
    setShowUserMenu,
    showBillingModal,
    setShowBillingModal,
    showTelemedicineModal,
    setShowTelemedicineModal,
    showMessageModal,
    setShowMessageModal,
    selectedDate,
    setSelectedDate,
    unreadMessages,
    setUnreadMessages,
    
    // Refs
    notificationsRef,
    userMenuRef,
    
    // Data
    appointments,
    medicalRecords,
    prescriptions,
    calendarEvents,
    billingRecords,
    healthMetrics,
    messages,
    insuranceInfo,
    emergencyContacts,
    
    // Handlers
    handleBookAppointment,
    handleViewAllRecords,
    handleViewDetails,
    handleDownloadRecord,
    handleViewPrescriptionDetails,
    handleEditProfile,
    handleNotifications,
    handleUserMenu,
    handleLogout,
    handleJoinVideoCall,
    handleViewBillingDetails,
    handlePayBill,
    handleSendMessage,
    handleViewMessage,
    handleAddHealthMetric,
    handleDateSelect,
  };
}; 
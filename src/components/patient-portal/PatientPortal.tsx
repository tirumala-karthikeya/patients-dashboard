import { Header } from "./Header";
import { Navigation } from "./Navigation";
import { Overview } from "./sections/Overview";
import { Appointments } from "./sections/Appointments";
import { Calendar } from "./sections/Calendar";
import { MedicalRecords } from "./sections/MedicalRecords";
import { Prescriptions } from "./sections/Prescriptions";
import { Billing } from "./sections/Billing";
import { Messages } from "./sections/Messages";
import { HealthAnalytics } from "./sections/HealthAnalytics";
import { Profile } from "./sections/Profile";
import { usePatientPortal } from "./hooks/usePatientPortal";

const PatientPortal = () => {
  const {
    // State
    activeTab,
    setActiveTab,
    notifications,
    showNotifications,
    showUserMenu,
    unreadMessages,
    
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
    setShowBillingModal,
  } = usePatientPortal();

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <Overview
            appointments={appointments}
            medicalRecords={medicalRecords}
            calendarEvents={calendarEvents}
            prescriptions={prescriptions}
            unreadMessages={unreadMessages}
            handleBookAppointment={handleBookAppointment}
            handleViewAllRecords={handleViewAllRecords}
            handleViewDetails={handleViewDetails}
            handleDownloadRecord={handleDownloadRecord}
            setActiveTab={setActiveTab}
          />
        );
      case "appointments":
        return (
          <Appointments
            appointments={appointments}
            handleBookAppointment={handleBookAppointment}
          />
        );
      case "calendar":
        return (
          <Calendar
            calendarEvents={calendarEvents}
            handleBookAppointment={handleBookAppointment}
            handleJoinVideoCall={handleJoinVideoCall}
            handleSendMessage={handleSendMessage}
            setActiveTab={setActiveTab}
          />
        );
      case "medical-records":
        return (
          <MedicalRecords
            medicalRecords={medicalRecords}
            handleViewDetails={handleViewDetails}
            handleDownloadRecord={handleDownloadRecord}
          />
        );
      case "prescriptions":
        return (
          <Prescriptions
            prescriptions={prescriptions}
            handleViewPrescriptionDetails={handleViewPrescriptionDetails}
          />
        );
      case "billing":
        return (
          <Billing
            billingRecords={billingRecords}
            handleViewBillingDetails={handleViewBillingDetails}
            handlePayBill={handlePayBill}
            setShowBillingModal={setShowBillingModal}
          />
        );
      case "messages":
        return (
          <Messages
            messages={messages}
            handleSendMessage={handleSendMessage}
            handleViewMessage={handleViewMessage}
            setActiveTab={setActiveTab}
          />
        );
      case "health-analytics":
        return (
          <HealthAnalytics
            healthMetrics={healthMetrics}
            handleAddHealthMetric={handleAddHealthMetric}
          />
        );
      case "profile":
        return (
          <Profile
            insuranceInfo={insuranceInfo}
            emergencyContacts={emergencyContacts}
            handleEditProfile={handleEditProfile}
          />
        );
      default:
        return (
          <Overview
            appointments={appointments}
            medicalRecords={medicalRecords}
            calendarEvents={calendarEvents}
            prescriptions={prescriptions}
            unreadMessages={unreadMessages}
            handleBookAppointment={handleBookAppointment}
            handleViewAllRecords={handleViewAllRecords}
            handleViewDetails={handleViewDetails}
            handleDownloadRecord={handleDownloadRecord}
            setActiveTab={setActiveTab}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        notifications={notifications}
        showNotifications={showNotifications}
        showUserMenu={showUserMenu}
        unreadMessages={unreadMessages}
        notificationsRef={notificationsRef}
        userMenuRef={userMenuRef}
        handleNotifications={handleNotifications}
        handleUserMenu={handleUserMenu}
        handleEditProfile={handleEditProfile}
        handleLogout={handleLogout}
        setActiveTab={setActiveTab}
      />

      <Navigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default PatientPortal; 
# Patient Portal - Modular Architecture

This directory contains the refactored Patient Portal components, organized in a modular structure for better maintainability and reusability.

## Directory Structure

```
patient-portal/
├── types/
│   └── index.ts                 # TypeScript interfaces and types
├── hooks/
│   └── usePatientPortal.ts      # Custom hook for state management
├── sections/                    # Individual section components
│   ├── Overview.tsx
│   ├── Appointments.tsx
│   ├── Calendar.tsx
│   ├── MedicalRecords.tsx
│   ├── Prescriptions.tsx
│   ├── Billing.tsx
│   ├── Messages.tsx
│   ├── HealthAnalytics.tsx
│   └── Profile.tsx
├── Header.tsx                   # Header component
├── Navigation.tsx               # Navigation component
├── StatsCard.tsx                # Reusable stats card component
├── PatientPortal.tsx            # Main component (refactored)
├── index.ts                     # Export file
└── README.md                    # This file
```

## Components Overview

### Core Components
- **PatientPortal.tsx**: Main component that orchestrates all sections
- **Header.tsx**: Header with logo, notifications, messages, and user menu
- **Navigation.tsx**: Tab navigation for different sections
- **StatsCard.tsx**: Reusable component for displaying statistics

### Section Components
Each section is a separate component that handles its specific functionality:

1. **Overview.tsx**: Dashboard with welcome message, stats, and quick actions
2. **Appointments.tsx**: List and management of appointments
3. **Calendar.tsx**: Calendar view with events and quick actions
4. **MedicalRecords.tsx**: Medical records display and management
5. **Prescriptions.tsx**: Prescription information and management
6. **Billing.tsx**: Billing records and payment information
7. **Messages.tsx**: Messaging system with inbox and quick actions
8. **HealthAnalytics.tsx**: Health metrics and analytics dashboard
9. **Profile.tsx**: Patient profile, insurance, and emergency contacts

### Custom Hook
- **usePatientPortal.ts**: Centralized state management and data handling

### Types
- **types/index.ts**: All TypeScript interfaces and type definitions

## Benefits of This Structure

1. **Modularity**: Each section is a separate component, making it easy to maintain and modify
2. **Reusability**: Components can be reused across different parts of the application
3. **Separation of Concerns**: Logic is separated from presentation
4. **Type Safety**: Centralized type definitions ensure consistency
5. **State Management**: Custom hook provides centralized state management
6. **Scalability**: Easy to add new sections or modify existing ones

## Usage

```tsx
import { PatientPortal } from './components/patient-portal';

// Use the main component
<PatientPortal />

// Or import individual components
import { Overview, Header, Navigation } from './components/patient-portal';
```

## Data Flow

1. **usePatientPortal** hook manages all state and data
2. **PatientPortal** component orchestrates the sections
3. Each section component receives props and renders its specific content
4. Event handlers are passed down from the hook to the components

## Adding New Features

To add a new section:

1. Create a new component in the `sections/` directory
2. Add the section to the navigation in `Navigation.tsx`
3. Add the case in the `renderContent` function in `PatientPortal.tsx`
4. Add any new types to `types/index.ts`
5. Add any new state or handlers to `usePatientPortal.ts`

## Styling

All components use Tailwind CSS classes and follow the existing design system. The components maintain the same visual appearance as the original monolithic component while being more maintainable. 
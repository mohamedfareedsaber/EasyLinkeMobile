/**
 * Domain entity representing a beneficiary's assigned Primary Healthcare Unit (وحدة طب الأسرة).
 */
export type HealthUnit = {
  id: string;
  name: string;
  typeLabel: string;
  accreditationBadge: string;
  address: string;
  district: string;
  governorate: string;
  distanceKm: number;
  driveTimeMinutes: number;
  isOpenNow: boolean;
  workingHoursText: string;
  emergencyHoursText: string;
  phone: string;
  hotline: string;
  assignedDoctor: {
    name: string;
    title: string;
    clinicName: string;
    roomNumber?: string;
    phone?: string;
    extension?: string;
    consultationHours?: string;
    nextAvailableSlot: string;
    scheduleDays: string;
    lastVisitDate: string;
    nextAppointmentDate: string;
  };
  journeySteps: {
    stepNumber: number;
    title: string;
    description: string;
    isCurrent?: boolean;
    isCompleted?: boolean;
  }[];
  activeReferrals: {
    id: string;
    serviceName: string;
    referenceNumber: string;
    providerName: string;
    status: 'active' | 'pending' | 'completed';
    statusLabel: string;
  }[];
  services: {
    id: string;
    name: string;
    icon: 'medkit' | 'heart' | 'fitness' | 'flask' | 'bandage' | 'shield-checkmark' | 'thermometer' | 'calendar';
  }[];
};

import type { ComponentProps } from 'react';
import type { Ionicons } from '@expo/vector-icons';

export type MedicalRequestStatus =
  | 'approved'
  | 'in_progress'
  | 'awaiting_approval'
  | 'completed';

export type MedicalRequestUrgency = 'عادي' | 'عاجل' | 'متابعة دورية';

export type JourneyStep = {
  stepNumber: number;
  title: string;
  subtitle: string;
  date?: string;
  completed: boolean;
  isCurrent?: boolean;
};

export type MedicalRequest = {
  id: string;
  title: string;
  category: string;
  iconName: ComponentProps<typeof Ionicons>['name'];
  status: MedicalRequestStatus;
  statusLabel: string;
  statusColor: string;
  statusBg: string;
  stepsDone: number;
  stepsTotal: number;
  currentStepDescription: string;
  providerName: string;
  providerAddress: string;
  providerPhone?: string;
  referralUnit: string;
  doctorName: string;
  issueDate: string;
  expiryDate: string;
  urgency: MedicalRequestUrgency;
  preparationNotes: string[];
  journey: JourneyStep[];
};

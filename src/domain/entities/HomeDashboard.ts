import type { ServiceRequest } from '@/domain/entities/ServiceRequest';

/**
 * Aggregated Home dashboard payload — one read model for the Home screen.
 * Keeps the screen from stitching multiple unrelated mocks by hand.
 */
export type HomeSummaryMetrics = {
  familyMembersCount: number;
  activeRequestsCount: number;
  coverageStatus: 'active' | 'inactive';
  dueContributionEgp: number;
};

export type NextAppointment = {
  title: string;
  datetimeLabel: string;
  unitName: string;
};

export type HomeDashboard = {
  greetingFirstName: string;
  summary: HomeSummaryMetrics;
  activeRequests: ServiceRequest[];
  nextAppointment: NextAppointment;
  syncLabel: string;
};

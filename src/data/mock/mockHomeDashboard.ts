import type { HomeDashboard } from '@/domain/entities/HomeDashboard';
import type { ServiceRequest } from '@/domain/entities/ServiceRequest';

/** Active requests matching the design screenshots (demo). */
export const mockActiveRequests: ServiceRequest[] = [
  {
    id: 'UHIA-REQ-2026-10482',
    title: 'رنين مغناطيسي على الركبة',
    category: 'أشعة تشخيصية',
    status: 'approved',
    stepsDone: 2,
    stepsTotal: 3,
    providerName: 'مركز النيل للأشعة',
    beneficiaryContributionEgp: 320,
  },
  {
    id: 'UHIA-REQ-2026-10311',
    title: 'برنامج علاج طبيعي للكتف',
    category: 'تأهيل وعلاج طبيعي',
    status: 'in_progress',
    stepsDone: 4,
    stepsTotal: 10,
    providerName: 'مركز الشفاء للتأهيل والعلاج الطبيعي',
    beneficiaryContributionEgp: 750,
  },
];

/**
 * Full Home dashboard fixture aligned to the Arabic UI mockups.
 */
export const mockHomeDashboard: HomeDashboard = {
  greetingFirstName: 'أحمد',
  summary: {
    familyMembersCount: 4,
    activeRequestsCount: 3,
    coverageStatus: 'active',
    dueContributionEgp: 310,
  },
  activeRequests: mockActiveRequests,
  nextAppointment: {
    title: 'متابعة مع طبيب الأسرة',
    datetimeLabel: '28 يوليو 2026 - 11:30 ص',
    unitName: 'وحدة صحة العرب لطب الأسرة',
  },
  syncLabel:
    'تمت المزامنة منذ لحظات • آخر نسخة محفوظة متاحة عند انقطاع الاتصال',
};

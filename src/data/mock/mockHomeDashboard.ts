import type { HomeDashboard } from '@/domain/entities/HomeDashboard';
import type { ServiceRequest } from '@/domain/entities/ServiceRequest';

/** Active requests matching the design screenshots (demo). */
export const mockActiveRequests: ServiceRequest[] = [
  {
    id: 'UHIA-REQ-2026-10482',
    title: 'رنين مغناطيسي على مفصل الركبة',
    category: 'أشعة تشخيصية متقدمة',
    status: 'approved',
    statusBadgeLabel: 'تمت الموافقة الطبية',
    stepsDone: 2,
    stepsTotal: 3,
    stepDescription: 'الخطوة 2 من 3: الموافقة معتمدة — تفضل بزيارة المركز لإجراء الفحص',
    providerName: 'مركز النيل للأشعة التخصصي',
    expiryDate: '18 نوفمبر 2026 (سارية)',
    issuedUnitName: 'وحدة طب أسرة العرب',
    beneficiaryContributionEgp: 320,
  },
  {
    id: 'UHIA-REQ-2026-09841',
    title: 'برنامج علاج طبيعي وتأهيل الكتف',
    category: 'علاج طبيعي وتأهيل حركي',
    status: 'in_progress',
    statusBadgeLabel: 'قيد المتابعة والتنفيذ',
    stepsDone: 2,
    stepsTotal: 3,
    stepDescription: 'الجلسة 4 من 12: تم إتمام التقييم الحركي وبدء الجلسات',
    providerName: 'مستشفى التضامن التخصصي',
    expiryDate: '15 ديسمبر 2026 (سارية)',
    issuedUnitName: 'مركز صحة الشرق المطور',
    beneficiaryContributionEgp: 450,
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

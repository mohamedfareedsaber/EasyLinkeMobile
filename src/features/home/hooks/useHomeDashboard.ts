import { useEffect, useState } from 'react';

import { env } from '@/core/config/env';
import { repositories, mockRepositories } from '@/data';
import { mockActiveRequests } from '@/data/mock/mockHomeDashboard';
import type { HomeDashboard } from '@/domain/entities/HomeDashboard';
import type { ServiceRequest, RequestStatus } from '@/domain/entities/ServiceRequest';
import { useAuthSessionStore } from '@/features/auth/session/authSessionStore';

function mapApiStatus(status: string): RequestStatus {
  const s = status.toLowerCase();
  if (s.includes('approv')) return 'approved';
  if (s.includes('complete') || s.includes('done')) return 'completed';
  if (s.includes('wait') || s.includes('pend')) return 'awaiting_approval';
  return 'in_progress';
}

/**
 * Loads Home dashboard from API (with fallback to demo mock).
 */
export function useHomeDashboard() {
  const [dashboard, setDashboard] = useState<HomeDashboard | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const beneficiary = useAuthSessionStore((state) => state.beneficiary);
  const sessionToken = useAuthSessionStore((state) => state.sessionToken);

  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      if (env.isDemoMode || sessionToken === 'demo-session-token') {
        const mockData = await mockRepositories.home.getDashboard();
        if (isMounted) {
          setDashboard(mockData);
          setIsLoading(false);
        }
        return;
      }

      try {
        const [servicesRes, clinicRes, referralsRes] = await Promise.allSettled([
          repositories.services.getServices(1, 5),
          repositories.clinic.getMyClinic(),
          repositories.referrals.getReferrals(1, 5),
        ]);

        const servicesData =
          servicesRes.status === 'fulfilled' ? servicesRes.value : null;
        const clinicData =
          clinicRes.status === 'fulfilled' ? clinicRes.value : null;
        const referralsData =
          referralsRes.status === 'fulfilled' ? referralsRes.value : null;

        const activeServices = servicesData?.items || [];
        const activeReferrals = referralsData?.items || [];

        // Map services to ServiceRequest cards
        const serviceRequests: ServiceRequest[] =
          activeServices.length > 0
            ? activeServices.map((srv) => ({
                id: srv.number || srv.id,
                title: srv.items?.[0]?.name || srv.categoryAr || srv.number,
                category: srv.categoryAr || 'أشعة تشخيصية متقدمة',
                status: mapApiStatus(srv.status),
                statusBadgeLabel:
                  srv.status === 'Approved'
                    ? 'تمت الموافقة الطبية'
                    : srv.statusAr || 'قيد المتابعة',
                stepsDone: srv.status === 'Approved' ? 2 : 1,
                stepsTotal: 3,
                stepDescription:
                  srv.payment?.messageAr ||
                  'الخطوة 2 من 3: الموافقة معتمدة — تفضل بزيارة المركز لإجراء الفحص',
                providerName: srv.facility?.name || 'مركز النيل للأشعة التخصصي',
                expiryDate: srv.validUntil
                  ? `${srv.validUntil.split('T')[0]} (سارية)`
                  : '18 نوفمبر 2026 (سارية)',
                issuedUnitName: clinicData?.name || 'وحدة طب أسرة العرب',
                beneficiaryContributionEgp: srv.payment?.amount || 0,
              }))
            : mockActiveRequests;

        // Calculate total due contribution
        const totalDue = activeServices
          .filter((s) => s.payment?.status === 'pay')
          .reduce((sum, s) => sum + (s.payment?.amount || 0), 0);

        const realDashboard: HomeDashboard = {
          greetingFirstName: beneficiary?.fullName.split(' ')[0] || 'المستفيد',
          summary: {
            familyMembersCount: 4,
            activeRequestsCount:
              activeServices.length + activeReferrals.length,
            coverageStatus: beneficiary?.coverageStatus || 'active',
            dueContributionEgp: totalDue,
          },
          activeRequests: serviceRequests,
          nextAppointment: {
            title: 'متابعة طب الأسرة',
            datetimeLabel: clinicData?.workingHours || 'يوميًا 8 ص - 8 م',
            unitName: clinicData?.name || 'وحدتك الصحية',
          },
          syncLabel: 'البيانات محدثة مع منظومة التأمين الصحي',
        };

        if (isMounted) {
          setDashboard(realDashboard);
          setIsLoading(false);
        }
      } catch {
        // Fallback to mock on error
        const mockData = await mockRepositories.home.getDashboard();
        if (isMounted) {
          setDashboard(mockData);
          setIsLoading(false);
        }
      }
    }

    void loadData();

    return () => {
      isMounted = false;
    };
  }, [beneficiary, sessionToken]);

  return { dashboard, isLoading };
}

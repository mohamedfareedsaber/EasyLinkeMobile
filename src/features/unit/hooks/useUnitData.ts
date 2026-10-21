import { useEffect, useState } from 'react';

import { env } from '@/core/config/env';
import { repositories } from '@/data';
import { useAuthSessionStore } from '@/features/auth/session/authSessionStore';
import type { HealthUnit } from '../entities/HealthUnit';
import { mockHealthUnit } from '../mock/mockHealthUnit';

export function useUnitData() {
  const [unit, setUnit] = useState<HealthUnit>(mockHealthUnit);
  const [isNotRegistered, setIsNotRegistered] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadUnit() {
      const sessionToken = useAuthSessionStore.getState().sessionToken;
      if (env.isDemoMode || sessionToken === 'demo-session-token') {
        if (isMounted) {
          setUnit(mockHealthUnit);
          setIsLoading(false);
          setIsNotRegistered(false);
        }
        return;
      }

      try {
        const [clinicData, referralsData] = await Promise.all([
          repositories.clinic.getMyClinic(),
          repositories.referrals.getReferrals(1, 10).catch(() => null),
        ]);

        if (!isMounted) return;

        if (!clinicData) {
          setIsNotRegistered(true);
          setIsLoading(false);
          return;
        }

        // Map live referrals if available
        let liveReferrals: HealthUnit['activeReferrals'] = mockHealthUnit.activeReferrals;
        if (referralsData && referralsData.items.length > 0) {
          liveReferrals = referralsData.items.map((ref) => ({
            id: ref.id,
            serviceName: ref.typeAr || ref.specialty || 'إحالة طبية تخصصية',
            referenceNumber: ref.referralNumber || ref.id,
            providerName: ref.referringFacility?.name || 'المنشأة المحال إليها',
            status: ref.isExpired ? 'completed' : 'active',
            statusLabel: ref.statusAr || (ref.isExpired ? 'منتهية' : 'سارية'),
          }));
        }

        const mergedUnit: HealthUnit = {
          ...mockHealthUnit,
          id: clinicData.facilityCode || mockHealthUnit.id,
          name: clinicData.name || mockHealthUnit.name,
          typeLabel: clinicData.facilityType || mockHealthUnit.typeLabel,
          address: clinicData.address || mockHealthUnit.address,
          phone: clinicData.phone || mockHealthUnit.phone,
          workingHoursText: clinicData.workingHours || mockHealthUnit.workingHoursText,
          activeReferrals: liveReferrals,
        };

        setUnit(mergedUnit);
        setIsNotRegistered(false);
      } catch {
        // Fallback to mock on error
        setUnit(mockHealthUnit);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    void loadUnit();

    return () => {
      isMounted = false;
    };
  }, []);

  return { unit, isNotRegistered, isLoading };
}

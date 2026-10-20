import type { RequestStatus } from '@/domain/entities/ServiceRequest';

import { colors } from '@/core/theme';

/**
 * Maps domain status → badge colors/labels used on Home request cards.
 * Kept out of the screen so status styling stays consistent across lists later.
 */
export function getRequestStatusPresentation(status: RequestStatus): {
  labelAr: string;
  backgroundColor: string;
  textColor: string;
} {
  switch (status) {
    case 'approved':
      return {
        labelAr: 'تمت الموافقة',
        backgroundColor: colors.successSoft,
        textColor: colors.success,
      };
    case 'in_progress':
      return {
        labelAr: 'قيد التنفيذ',
        backgroundColor: colors.warningSoft,
        textColor: colors.warning,
      };
    case 'awaiting_approval':
      return {
        labelAr: 'بانتظار الموافقة',
        backgroundColor: '#FFF8E6',
        textColor: '#B98900',
      };
    case 'completed':
      return {
        labelAr: 'مكتمل',
        backgroundColor: colors.accentSoft,
        textColor: colors.accent,
      };
  }
}

export function getRequestProgressPercent(stepsDone: number, stepsTotal: number): number {
  if (stepsTotal <= 0) {
    return 0;
  }
  return Math.round((stepsDone / stepsTotal) * 100);
}

import { create } from 'zustand';
import type { ComponentProps } from 'react';
import type { Ionicons } from '@expo/vector-icons';

import { repositories } from '@/data';
import { env } from '@/core/config/env';
import { useAuthSessionStore } from '@/features/auth/session/authSessionStore';
import { useNotificationsStore } from '@/core/notifications/notificationsStore';
import type { MedicalRequest, MedicalRequestStatus } from '../entities/MedicalRequest';
import { mockMedicalRequests } from '../mock/mockRequestsData';
import type { PatientService } from '@/data/api/ApiServicesRepository';
import type { PatientReferral } from '@/data/api/ApiReferralsRepository';

type RequestsState = {
  requests: MedicalRequest[];
  isLoading: boolean;
  fetchRequests: () => Promise<void>;
  addRequest: (newReq: Omit<MedicalRequest, 'id' | 'issueDate' | 'expiryDate' | 'status' | 'statusLabel' | 'statusColor' | 'statusBg' | 'stepsDone' | 'stepsTotal' | 'currentStepDescription' | 'journey'>) => MedicalRequest;
};

function getCategoryIcon(category: string): ComponentProps<typeof Ionicons>['name'] {
  const c = category.toLowerCase();
  if (c.includes('lab') || c.includes('تحاليل')) return 'flask-outline';
  if (c.includes('rad') || c.includes('أشعة') || c.includes('scan')) return 'scan-outline';
  if (c.includes('pharm') || c.includes('دواء') || c.includes('صيدل')) return 'medkit-outline';
  if (c.includes('refer') || c.includes('إحال')) return 'git-pull-request-outline';
  return 'document-text-outline';
}

function mapServiceToRequest(srv: PatientService): MedicalRequest {
  const isApproved = srv.status.toLowerCase().includes('approv');
  const status: MedicalRequestStatus = isApproved ? 'approved' : 'in_progress';

  return {
    id: srv.number || srv.id,
    title: srv.items?.[0]?.name || srv.categoryAr || srv.number,
    category: srv.categoryAr || srv.category || 'خدمة طبية',
    iconName: getCategoryIcon(srv.category || srv.categoryAr),
    status,
    statusLabel: srv.statusAr || (isApproved ? 'تمت الموافقة' : 'قيد المراجعة'),
    statusColor: isApproved ? '#059669' : '#2563EB',
    statusBg: isApproved ? '#ECFDF5' : '#EFF6FF',
    stepsDone: isApproved ? 2 : 1,
    stepsTotal: 3,
    currentStepDescription:
      srv.payment?.messageAr ||
      (isApproved
        ? 'تمت موافقة التأمين الصحي الشامل وجاهز للتنفيذ'
        : 'قيد مراجعة التأمين الصحي'),
    providerName: srv.facility?.name || 'المنشأة الطبية',
    providerAddress: srv.payment?.messageAr || 'راجع جهة التنفيذ المحددة',
    referralUnit: 'وحدة طب الأسرة',
    doctorName: 'طبيب الأسرة المعالج',
    issueDate: srv.createdAt ? srv.createdAt.split('T')[0] : '2026-10-20',
    expiryDate: srv.validUntil ? srv.validUntil.split('T')[0] : 'سارية حتى التنفيذ',
    urgency: 'عادي',
    preparationNotes: srv.payment?.status === 'pay' && srv.payment.amount
      ? [`قيمة المساهمة المقررة: ${srv.payment.amount} ج.م لدى ${srv.facility?.name}`]
      : ['الخدمة مشمولة ومغطاة بالكامل بالتأمين الصحي الشامل'],
    journey: [
      {
        stepNumber: 1,
        title: 'طلب الطبيب بالعيادة',
        subtitle: `رقم الطلب المرجعي: ${srv.referenceNumber || srv.number}`,
        date: srv.createdAt ? srv.createdAt.split('T')[0] : 'تم',
        completed: true,
      },
      {
        stepNumber: 2,
        title: 'موافقة الهيئة (UHIA)',
        subtitle: srv.statusAr || 'الموافقة الطبية المركزية',
        date: isApproved ? 'تمت الموافقة' : 'قيد المراجعة',
        completed: isApproved,
        isCurrent: !isApproved,
      },
      {
        stepNumber: 3,
        title: `تنفيذ الخدمة لدى: ${srv.facility?.name}`,
        subtitle: srv.payment?.messageAr || 'سداد المساهمة واستلام الخدمة',
        completed: false,
        isCurrent: isApproved,
      },
    ],
  };
}

function mapReferralToRequest(ref: PatientReferral): MedicalRequest {
  const isExpired = ref.isExpired;
  const status: MedicalRequestStatus = isExpired ? 'completed' : 'approved';

  return {
    id: ref.referralNumber || ref.id,
    title: `${ref.typeAr || 'إحالة'} - ${ref.specialty}`,
    category: 'إحالة تخصصية',
    iconName: 'git-pull-request-outline',
    status,
    statusLabel: ref.statusAr || (isExpired ? 'منتهية' : 'سارية'),
    statusColor: isExpired ? '#6B7280' : '#00838F',
    statusBg: isExpired ? '#F3F4F6' : '#E0F7FA',
    stepsDone: isExpired ? 3 : 2,
    stepsTotal: 3,
    currentStepDescription: ref.messageAr,
    providerName: ref.referringFacility?.name || 'المنشأة المحال إليها',
    providerAddress: ref.messageAr,
    referralUnit: ref.referringFacility?.name || 'وحدة طب الأسرة',
    doctorName: 'طبيب الأسرة المحيل',
    issueDate: ref.createdAt ? ref.createdAt.split('T')[0] : '2026-10-20',
    expiryDate: `تنتهي في ${ref.expiresAt ? ref.expiresAt.split('T')[0] : ''} (متبقي ${ref.daysRemaining} يوم)`,
    urgency: 'عاجل',
    preparationNotes: [ref.messageAr],
    journey: [
      {
        stepNumber: 1,
        title: 'إصدار الإحالة من طبيب الأسرة',
        subtitle: `الوحدة: ${ref.referringFacility?.name}`,
        date: 'تم بنجاح',
        completed: true,
      },
      {
        stepNumber: 2,
        title: 'اعتماد الإحالة وصلاحيتها',
        subtitle: `صالحة حتى: ${ref.expiresAt ? ref.expiresAt.split('T')[0] : ''}`,
        date: isExpired ? 'انتهت' : 'سارية',
        completed: true,
      },
      {
        stepNumber: 3,
        title: 'تلقي الخدمة بالمنشأة المحال إليها',
        subtitle: ref.messageAr,
        completed: isExpired,
        isCurrent: !isExpired,
      },
    ],
  };
}

export const useRequestsStore = create<RequestsState>((set) => ({
  requests: mockMedicalRequests,
  isLoading: false,

  fetchRequests: async () => {
    const sessionToken = useAuthSessionStore.getState().sessionToken;
    if (env.isDemoMode || sessionToken === 'demo-session-token') return;

    set({ isLoading: true });
    try {
      const [servicesRes, referralsRes] = await Promise.allSettled([
        repositories.services.getServices(1, 30),
        repositories.referrals.getReferrals(1, 30),
      ]);

      const liveRequests: MedicalRequest[] = [];

      if (servicesRes.status === 'fulfilled' && servicesRes.value?.items) {
        liveRequests.push(...servicesRes.value.items.map(mapServiceToRequest));
      }

      if (referralsRes.status === 'fulfilled' && referralsRes.value?.items) {
        liveRequests.push(...referralsRes.value.items.map(mapReferralToRequest));
      }

      if (liveRequests.length > 0) {
        set({ requests: liveRequests, isLoading: false });
      } else {
        set({ isLoading: false });
      }
    } catch {
      set({ isLoading: false });
    }
  },

  addRequest: (input) => {
    const randomSuffix = Math.floor(10000 + Math.random() * 90000);
    const newId = `UHIA-REQ-2026-${randomSuffix}`;

    const newRequest: MedicalRequest = {
      id: newId,
      title: input.title,
      category: input.category,
      iconName: input.iconName,
      status: 'awaiting_approval',
      statusLabel: 'قيد المراجعة والاعتماد',
      statusColor: '#2563EB',
      statusBg: '#EFF6FF',
      stepsDone: 1,
      stepsTotal: 3,
      currentStepDescription: 'تم تسجيل الطلب وجاري مراجعته باللجنة الطبية المركزية',
      providerName: input.providerName,
      providerAddress: input.providerAddress,
      providerPhone: input.providerPhone,
      referralUnit: input.referralUnit,
      doctorName: input.doctorName,
      issueDate: '20 أكتوبر 2026',
      expiryDate: 'المراجعة خلال 24 ساعة',
      urgency: input.urgency,
      preparationNotes: input.preparationNotes,
      journey: [
        {
          stepNumber: 1,
          title: 'تسجيل الطلب الطبي إلكترونياً',
          subtitle: `تم تقديم الطلب بوحدة: ${input.referralUnit}`,
          date: 'اليوم • تم بنجاح',
          completed: true,
        },
        {
          stepNumber: 2,
          title: 'المراجعة والاعتماد بالهيئة (UHIA)',
          subtitle: 'إدارة الموافقات الطبية المركزية',
          date: 'جاري التدقيق الإكلينيكي',
          completed: false,
          isCurrent: true,
        },
        {
          stepNumber: 3,
          title: `تنفيذ الخدمة لدى: ${input.providerName}`,
          subtitle: 'حجز الموعد وإجراء الخدمة',
          date: 'وفق الموافقة الصادرة',
          completed: false,
        },
      ],
    };

    set((state) => ({
      requests: [newRequest, ...state.requests],
    }));

    useNotificationsStore.getState().addNotification({
      title: 'تم تسجيل طلبك الطبي بنجاح',
      message: `تم قيد طلب "${newRequest.title}" برقم ${newId} وجاري مراجعته من قبل اللجنة الطبية.`,
      type: 'request',
    });

    return newRequest;
  },
}));

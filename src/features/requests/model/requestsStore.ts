import { create } from 'zustand';

import { useNotificationsStore } from '@/core/notifications/notificationsStore';
import type { MedicalRequest } from '../entities/MedicalRequest';
import { mockMedicalRequests } from '../mock/mockRequestsData';

type RequestsState = {
  requests: MedicalRequest[];
  addRequest: (newReq: Omit<MedicalRequest, 'id' | 'issueDate' | 'expiryDate' | 'status' | 'statusLabel' | 'statusColor' | 'statusBg' | 'stepsDone' | 'stepsTotal' | 'currentStepDescription' | 'journey'>) => MedicalRequest;
};

export const useRequestsStore = create<RequestsState>((set) => ({
  requests: mockMedicalRequests,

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

    // Trigger real notification in notificationsStore
    useNotificationsStore.getState().addNotification({
      title: 'تم تسجيل طلبك الطبي بنجاح',
      message: `تم قيد طلب "${newRequest.title}" برقم ${newId} وجاري مراجعته من قبل اللجنة الطبية.`,
      type: 'request',
    });

    return newRequest;
  },
}));

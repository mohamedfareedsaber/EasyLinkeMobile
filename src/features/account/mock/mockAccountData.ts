import type { AccountProfile } from '../entities/AccountData';

export const mockAccountProfile: AccountProfile = {
  fullName: 'أحمد محمد حسن',
  nationalId: '29801011234567',
  benefitNumber: 'UHIA-PS-20485931',
  familyFileId: 'PS-FM-005128',
  governorate: 'بورسعيد',
  coverageStatus: 'active',
  coverageStatusLabel: 'فعّالة',
  employerCategory: 'قطاع خاص معتمد',
  familyMembersCount: 3,
  familyMembers: [
    {
      id: 'fm-1',
      name: 'منى محمود السيد',
      relation: 'الزوجة',
      nationalId: '29904121239876',
      age: 32,
      coverageStatus: 'active',
      coverageStatusLabel: 'تغطية فعّالة',
    },
    {
      id: 'fm-2',
      name: 'عمر أحمد محمد حسن',
      relation: 'ابن',
      nationalId: '31802151234567',
      age: 8,
      coverageStatus: 'active',
      coverageStatusLabel: 'تغطية فعّالة',
    },
    {
      id: 'fm-3',
      name: 'مريم أحمد محمد حسن',
      relation: 'ابنة',
      nationalId: '32107091234567',
      age: 5,
      coverageStatus: 'active',
      coverageStatusLabel: 'تغطية فعّالة',
    },
  ],
  supportHotline: '15344',
  supportWhatsApp: '01015344000',
};

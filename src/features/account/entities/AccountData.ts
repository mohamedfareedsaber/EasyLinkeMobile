export type FamilyMember = {
  id: string;
  name: string;
  relation: string;
  nationalId: string;
  age: number;
  coverageStatus: 'active' | 'pending';
  coverageStatusLabel: string;
};

export type AccountProfile = {
  fullName: string;
  nationalId: string;
  benefitNumber: string;
  familyFileId: string;
  governorate: string;
  coverageStatus: 'active' | 'suspended' | 'inactive';
  coverageStatusLabel: string;
  employerCategory: string;
  familyMembersCount: number;
  familyMembers: FamilyMember[];
  supportHotline: string;
  supportWhatsApp: string;
};

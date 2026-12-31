export type PartyType = 'buyer' | 'seller';

export type IdentityDocType = 'national_id' | 'drivers_license' | 'passport';

export interface PartyProfile {
  id: string;
  partyType: PartyType;
  fullName: string;
  phone: string;
  email?: string;
  addressLine1: string;
  city: string;
  state: string;
  postalCode: string;
  idType: IdentityDocType;
  idNumber: string;
  verified: boolean;
}

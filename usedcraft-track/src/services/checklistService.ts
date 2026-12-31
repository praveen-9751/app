import { TransferType } from '@/types/transfer';
import { VehicleCategory } from '@/types/vehicle';

export type DocCompletionStatus = 'completed' | 'pending' | 'missing';

export interface RequiredDocItem {
  id: string;
  name: string;
  reason: string;
  status: DocCompletionStatus;
}

export function getRequiredDocuments(
  vehicleCategory: VehicleCategory,
  transferType: TransferType,
  stateCode: string,
  rtoOffice: string
): RequiredDocItem[] {
  const docs: RequiredDocItem[] = [
    {
      id: 'rc',
      name: 'Original Registration Certificate (RC)',
      reason: 'Mandatory for all vehicle transfers',
      status: 'completed',
    },
    {
      id: 'insurance',
      name: 'Valid Vehicle Insurance',
      reason: 'Active policy required by RTO',
      status: 'completed',
    },
    {
      id: 'form29_30',
      name: 'Signed Form 29 & Form 30',
      reason: `Required for ${transferType.replace('_', ' ')}`,
      status: 'pending',
    },
    {
      id: 'kyc',
      name: 'Buyer & Seller ID + Address Proof',
      reason: `KYC verification for ${rtoOffice || 'RTO'}`,
      status: 'pending',
    },
  ];

  if (transferType === 'interstate_noc') {
    docs.push({
      id: 'noc',
      name: 'Form 28 (Interstate NOC)',
      reason: `Interstate transfer (${stateCode || 'State'} clearance)`,
      status: 'missing',
    });
  }

  if (transferType === 'hypothecation_termination') {
    docs.push({
      id: 'form35',
      name: 'Form 35 & Bank NOC',
      reason: 'Loan hypothecation termination',
      status: 'missing',
    });
  }

  if (vehicleCategory === 'commercial') {
    docs.push({
      id: 'permit_fitness',
      name: 'Commercial Permit & Fitness Certificate',
      reason: 'Mandatory for commercial vehicles',
      status: 'missing',
    });
  }

  return docs;
}

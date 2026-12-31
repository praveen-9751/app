export type TransferType =
  | 'ownership_transfer'
  | 'interstate_noc'
  | 'hypothecation_termination'
  | 'commercial_permit';

export type TransferCaseStatus =
  | 'draft'
  | 'submitted'
  | 'rto_processing'
  | 'approved'
  | 'completed';

export interface TransferCase {
  id: string;
  applicationId: string;
  vehicleRc: string;
  buyerName: string;
  sellerName: string;
  rtoOffice: string;
  transferType: TransferType;
  status: TransferCaseStatus;
  createdAt: string;
}

export type TransferType =
  | 'ownership_transfer'
  | 'interstate_noc'
  | 'hypothecation_termination'
  | 'commercial_permit';

export type TransferCaseStatus =
  | 'created'
  | 'verified'
  | 'submitted'
  | 'rto_processing'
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

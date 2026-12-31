export type DocumentCategory =
  | 'rc'
  | 'insurance'
  | 'id_proof'
  | 'address_proof'
  | 'transfer_doc';

export interface VaultDocument {
  id: string;
  category: DocumentCategory;
  title: string;
  fileName: string;
  sizeLabel: string;
  encrypted: boolean;
  uploadedAt: string;
}

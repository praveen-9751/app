export type CraftCondition = 'like_new' | 'good' | 'fair' | 'restorable';

export type CraftStatus = 'in_stock' | 'listed' | 'sold' | 'in_transit';

export type TrackingEventType =
  | 'acquired'
  | 'inspected'
  | 'listed'
  | 'shipped'
  | 'delivered';

export interface CraftItem {
  id: string;
  ownerId: string;
  categoryId: string;
  title: string;
  description?: string;
  condition: CraftCondition;
  purchasePrice?: number;
  estimatedVal?: number;
  qrCode?: string;
  status: CraftStatus;
  createdAt: string;
  updatedAt: string;
}

export interface TrackingEvent {
  id: string;
  craftId: string;
  eventType: TrackingEventType;
  location?: string;
  notes?: string;
  recordedBy: string;
  recordedAt: string;
}

export type VehicleCategory = 'two_wheeler' | 'car' | 'commercial';

export interface VehicleRegistration {
  id: string;
  category: VehicleCategory;
  rcNumber: string;
  vinChassisNumber: string;
  engineNumber: string;
  make: string;
  model: string;
  manufactureYear?: string;
  createdAt: string;
}

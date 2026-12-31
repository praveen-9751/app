export type RtoVisitStatus =
  | 'scheduled'
  | 'rescheduled'
  | 'cancelled'
  | 'completed';

export interface RtoAppointment {
  id: string;
  applicationId: string;
  rtoOffice: string;
  date: string;
  timeSlot: string;
  reminderEnabled: boolean;
  status: RtoVisitStatus;
}

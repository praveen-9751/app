import { create } from 'zustand';
import { TransferCase, TransferCaseStatus } from '@/types/transfer';
import { AlertRecord } from '@/services/notificationService';
import { recordAuditEvent } from '@/security/auditLogger';

const STAGE_ORDER: TransferCaseStatus[] = [
  'created',
  'verified',
  'submitted',
  'rto_processing',
  'completed',
];

interface AppStoreState {
  transferCases: TransferCase[];
  alerts: AlertRecord[];
  addTransferCase: (tc: TransferCase) => void;
  advanceTransferCase: (id: string) => void;
}

export const useAppStore = create<AppStoreState>((set) => ({
  transferCases: [
    {
      id: 'tc-1',
      applicationId: 'UC-2026-849201',
      vehicleRc: 'KA-01-AB-1234',
      buyerName: 'Jordan Vance',
      sellerName: 'Alex Mercer',
      rtoOffice: 'KA-01 Koramangala RTO',
      transferType: 'ownership_transfer',
      status: 'rto_processing',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'tc-2',
      applicationId: 'UC-2026-773190',
      vehicleRc: 'MH-12-CD-9087',
      buyerName: 'Priya Nair',
      sellerName: 'Ravi Kumar',
      rtoOffice: 'MH-12 Pune RTO',
      transferType: 'interstate_noc',
      status: 'verified',
      createdAt: new Date().toISOString(),
    },
  ],
  alerts: [
    {
      id: 'alt-1',
      category: 'appointments',
      title: 'RTO Visit Reminder',
      message: 'Your KA-01 RTO visit is scheduled for Jan 02 at 09:30 AM.',
      channels: ['in_app', 'push', 'sms', 'email'],
      sentAt: '09:30 AM',
    },
  ],

  addTransferCase: (tc) => {
    recordAuditEvent({
      actorId: 'operator',
      actorRole: 'agent',
      action: 'CREATE_TRANSFER_CASE',
      target: tc.applicationId,
    });
    set((state) => ({
      transferCases: [tc, ...state.transferCases],
      alerts: [
        {
          id: `alt-${Date.now()}`,
          category: 'status',
          title: 'Transfer Case Created',
          message: `${tc.applicationId} (${tc.vehicleRc}) submitted to ${tc.rtoOffice}.`,
          channels: ['in_app', 'push', 'sms', 'email'],
          sentAt: new Date().toLocaleTimeString(),
        },
        ...state.alerts,
      ],
    }));
  },

  advanceTransferCase: (id) => {
    set((state) => {
      let updatedAppId = '';
      let nextStage: TransferCaseStatus = 'created';

      const transferCases = state.transferCases.map((c) => {
        if (c.id !== id) return c;
        const idx = STAGE_ORDER.indexOf(c.status);
        if (idx < 0 || idx >= STAGE_ORDER.length - 1) return c;
        nextStage = STAGE_ORDER[idx + 1];
        updatedAppId = c.applicationId;
        return { ...c, status: nextStage };
      });

      if (!updatedAppId) return state;

      recordAuditEvent({
        actorId: 'operator',
        actorRole: 'agent',
        action: `ADVANCE_STAGE_${nextStage.toUpperCase()}`,
        target: updatedAppId,
      });

      return {
        transferCases,
        alerts: [
          {
            id: `alt-${Date.now()}`,
            category: 'status',
            title: 'Case Stage Updated',
            message: `${updatedAppId} moved to ${nextStage.replace('_', ' ').toUpperCase()}.`,
            channels: ['in_app', 'push'],
            sentAt: new Date().toLocaleTimeString(),
          },
          ...state.alerts,
        ],
      };
    });
  },
}));

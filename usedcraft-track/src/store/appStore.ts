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

export interface ManagedUser {
  id: string;
  name: string;
  email: string;
  role: 'CUSTOMER' | 'AGENT';
  active: boolean;
}

export interface ServicePricing {
  ownershipFee: string;
  nocFee: string;
  conciergeFee: string;
}

interface AppStoreState {
  transferCases: TransferCase[];
  alerts: AlertRecord[];
  managedUsers: ManagedUser[];
  pricing: ServicePricing;
  autoOcr: boolean;
  maintenanceMode: boolean;
  addTransferCase: (tc: TransferCase) => void;
  advanceTransferCase: (id: string) => void;
  verifyCaseDocs: (id: string) => void;
  requestCaseUpdate: (id: string, note: string) => void;
  toggleManagedUser: (id: string) => void;
  updatePricing: (pricing: ServicePricing) => void;
  toggleAutoOcr: () => void;
  toggleMaintenanceMode: () => void;
}

const STORAGE_KEY = 'usedcraft_app_store_v1';

const DEFAULT_CASES: TransferCase[] = [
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
];

const DEFAULT_ALERTS: AlertRecord[] = [
  {
    id: 'alt-1',
    category: 'appointments',
    title: 'RTO Visit Reminder',
    message: 'Your KA-01 RTO visit is scheduled for Jan 02 at 09:30 AM.',
    channels: ['in_app', 'push', 'sms', 'email'],
    sentAt: '09:30 AM',
  },
];

const DEFAULT_USERS: ManagedUser[] = [
  { id: 'u1', name: 'Jordan Vance', email: 'customer@usedcraft.com', role: 'CUSTOMER', active: true },
  { id: 'u2', name: 'Ravi Kumar', email: 'agent@usedcraft.com', role: 'AGENT', active: true },
  { id: 'u3', name: 'Priya Nair', email: 'priya@usedcraft.com', role: 'AGENT', active: true },
];

function loadPersisted() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function persist(state: {
  transferCases: TransferCase[];
  alerts: AlertRecord[];
  managedUsers: ManagedUser[];
  pricing: ServicePricing;
  autoOcr: boolean;
  maintenanceMode: boolean;
}) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        transferCases: state.transferCases,
        alerts: state.alerts,
        managedUsers: state.managedUsers,
        pricing: state.pricing,
        autoOcr: state.autoOcr,
        maintenanceMode: state.maintenanceMode,
      })
    );
  } catch {
    // ignore storage quota errors
  }
}

const persisted = loadPersisted();

export const useAppStore = create<AppStoreState>((set, get) => ({
  transferCases: persisted?.transferCases || DEFAULT_CASES,
  alerts: persisted?.alerts || DEFAULT_ALERTS,
  managedUsers: persisted?.managedUsers || DEFAULT_USERS,
  pricing: persisted?.pricing || {
    ownershipFee: '1499',
    nocFee: '2499',
    conciergeFee: '999',
  },
  autoOcr: persisted?.autoOcr ?? true,
  maintenanceMode: persisted?.maintenanceMode ?? false,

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
    persist(get());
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
    persist(get());
  },

  verifyCaseDocs: (id) => {
    set((state) => {
      const target = state.transferCases.find((c) => c.id === id);
      if (!target) return state;
      return {
        transferCases: state.transferCases.map((c) =>
          c.id === id && c.status === 'created' ? { ...c, status: 'verified' } : c
        ),
        alerts: [
          {
            id: `alt-${Date.now()}`,
            category: 'documents',
            title: 'Documents Verified',
            message: `Agent verified documents for ${target.applicationId} (${target.vehicleRc}).`,
            channels: ['in_app', 'push', 'email'],
            sentAt: new Date().toLocaleTimeString(),
          },
          ...state.alerts,
        ],
      };
    });
    persist(get());
  },

  requestCaseUpdate: (id, note) => {
    set((state) => {
      const target = state.transferCases.find((c) => c.id === id);
      if (!target) return state;
      return {
        alerts: [
          {
            id: `alt-${Date.now()}`,
            category: 'documents',
            title: `Update Requested (${target.applicationId})`,
            message: note,
            channels: ['in_app', 'push', 'sms'],
            sentAt: new Date().toLocaleTimeString(),
          },
          ...state.alerts,
        ],
      };
    });
    persist(get());
  },

  toggleManagedUser: (id) => {
    set((state) => ({
      managedUsers: state.managedUsers.map((u) =>
        u.id === id ? { ...u, active: !u.active } : u
      ),
    }));
    persist(get());
  },

  updatePricing: (pricing) => {
    set({ pricing });
    persist(get());
  },
  toggleAutoOcr: () => {
    set((state) => ({ autoOcr: !state.autoOcr }));
    persist(get());
  },
  toggleMaintenanceMode: () => {
    set((state) => ({ maintenanceMode: !state.maintenanceMode }));
    persist(get());
  },
}));

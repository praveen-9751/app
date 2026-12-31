import { create } from 'zustand';
import { TransferCase, TransferCaseStatus } from '@/types/transfer';
import { VaultDocument } from '@/types/document';
import { PaymentTransaction } from '@/services/razorpayService';
import { AlertRecord } from '@/services/notificationService';
import { recordAuditEvent } from '@/security/auditLogger';
import { OcrResult } from '@/services/ocrService';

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
  documents: VaultDocument[];
  ocrMap: Record<string, OcrResult>;
  transactions: PaymentTransaction[];
  alerts: AlertRecord[];
  managedUsers: ManagedUser[];
  pricing: ServicePricing;
  autoOcr: boolean;
  maintenanceMode: boolean;
  addTransferCase: (tc: TransferCase) => void;
  advanceTransferCase: (id: string) => void;
  verifyCaseDocs: (id: string) => void;
  requestCaseUpdate: (id: string, note: string) => void;
  addDocument: (doc: VaultDocument) => void;
  setOcrResult: (docId: string, result: OcrResult) => void;
  addTransaction: (txn: PaymentTransaction) => void;
  markTransactionRefunded: (id: string, refundId: string) => void;
  toggleManagedUser: (id: string) => void;
  updatePricing: (pricing: ServicePricing) => void;
  toggleAutoOcr: () => void;
  toggleMaintenanceMode: () => void;
}

const STORAGE_KEY = 'usedcraft_app_store_v3';

function loadPersisted() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function persist(state: AppStoreState) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        transferCases: state.transferCases,
        documents: state.documents,
        ocrMap: state.ocrMap,
        transactions: state.transactions,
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
  transferCases: persisted?.transferCases || [],
  documents: persisted?.documents || [],
  ocrMap: persisted?.ocrMap || {},
  transactions: persisted?.transactions || [],
  alerts: persisted?.alerts || [],
  managedUsers: persisted?.managedUsers || [],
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
      actorRole: 'customer',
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

  addDocument: (doc) => {
    set((state) => ({
      documents: [doc, ...state.documents],
      alerts: [
        {
          id: `alt-${Date.now()}`,
          category: 'documents',
          title: 'Document Uploaded',
          message: `${doc.title} (${doc.category.replace('_', ' ').toUpperCase()}) uploaded to vault.`,
          channels: ['in_app', 'push'],
          sentAt: new Date().toLocaleTimeString(),
        },
        ...state.alerts,
      ],
    }));
    persist(get());
  },

  setOcrResult: (docId, result) => {
    set((state) => ({
      ocrMap: { ...state.ocrMap, [docId]: result },
    }));
    persist(get());
  },

  addTransaction: (txn) => {
    set((state) => ({
      transactions: [txn, ...state.transactions],
      alerts: [
        {
          id: `alt-${Date.now()}`,
          category: 'payments',
          title: 'Payment Received',
          message: `₹${txn.amountInr} paid for ${txn.serviceName} (${txn.applicationId}).`,
          channels: ['in_app', 'email'],
          sentAt: new Date().toLocaleTimeString(),
        },
        ...state.alerts,
      ],
    }));
    persist(get());
  },

  markTransactionRefunded: (id, refundId) => {
    set((state) => ({
      transactions: state.transactions.map((t) =>
        t.id === id ? { ...t, status: 'refunded', refundId } : t
      ),
    }));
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

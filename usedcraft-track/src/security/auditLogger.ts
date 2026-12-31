import { UserRole } from '@/types/auth';

export interface AuditEvent {
  id: string;
  actorId: string;
  actorRole: UserRole;
  action: string;
  target: string;
  timestamp: string;
}

const auditLog: AuditEvent[] = [];

export function recordAuditEvent(params: {
  actorId: string;
  actorRole: UserRole;
  action: string;
  target: string;
}): AuditEvent {
  const entry: AuditEvent = {
    id: `aud-${Date.now()}`,
    actorId: params.actorId,
    actorRole: params.actorRole,
    action: params.action,
    target: params.target,
    timestamp: new Date().toISOString(),
  };
  auditLog.unshift(entry);
  return entry;
}

export function getAuditLogs(): AuditEvent[] {
  return [...auditLog];
}

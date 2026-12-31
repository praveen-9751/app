import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors, spacing } from '@/theme/tokens';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { TransferCaseStatus } from '@/types/transfer';

interface AssignedCase {
  id: string;
  applicationId: string;
  vehicleRc: string;
  customerName: string;
  rtoOffice: string;
  docsVerified: boolean;
  updateRequested?: string;
  status: TransferCaseStatus;
}

const STAGES: TransferCaseStatus[] = [
  'created',
  'verified',
  'submitted',
  'rto_processing',
  'completed',
];

const INITIAL_ASSIGNED: AssignedCase[] = [
  {
    id: 'ac-1',
    applicationId: 'UC-2026-849201',
    vehicleRc: 'KA-01-AB-1234',
    customerName: 'Jordan Vance',
    rtoOffice: 'KA-01 Koramangala RTO',
    docsVerified: false,
    status: 'created',
  },
  {
    id: 'ac-2',
    applicationId: 'UC-2026-773190',
    vehicleRc: 'MH-12-CD-9087',
    customerName: 'Alex Mercer',
    rtoOffice: 'MH-12 Pune RTO',
    docsVerified: true,
    status: 'submitted',
  },
];

export default function AgentWorkspaceScreen() {
  const [cases, setCases] = useState<AssignedCase[]>(INITIAL_ASSIGNED);

  const verifyDocs = (id: string) => {
    setCases((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, docsVerified: true, updateRequested: undefined }
          : c
      )
    );
  };

  const requestUpdate = (id: string) => {
    setCases((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              updateRequested: 'Requested clear RC & ID re-upload from customer',
            }
          : c
      )
    );
  };

  const advanceStatus = (id: string) => {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const idx = STAGES.indexOf(c.status);
        if (idx < 0 || idx >= STAGES.length - 1) return c;
        return { ...c, status: STAGES[idx + 1] };
      })
    );
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.kicker}>AGENT WORKSPACE</Text>
      <Text style={styles.title}>Assigned Cases</Text>

      {cases.map((c) => (
        <Card key={c.id} style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.appId}>{c.applicationId}</Text>
            <Text style={styles.status}>
              {c.status.replace('_', ' ').toUpperCase()}
            </Text>
          </View>

          <Text style={styles.vehicle}>
            {c.vehicleRc} • {c.customerName}
          </Text>
          <Text style={styles.meta}>{c.rtoOffice}</Text>
          <Text style={styles.meta}>
            Documents: {c.docsVerified ? 'VERIFIED' : 'PENDING VERIFICATION'}
          </Text>

          {c.updateRequested ? (
            <Text style={styles.updateNote}>⚠ {c.updateRequested}</Text>
          ) : null}

          <View style={styles.actions}>
            <Button
              title={c.docsVerified ? 'Docs Verified' : 'Verify Docs'}
              variant="secondary"
              onPress={() => verifyDocs(c.id)}
              style={styles.btn}
            />
            <Button
              title="Request Update"
              variant="secondary"
              onPress={() => requestUpdate(c.id)}
              style={styles.btn}
            />
          </View>

          {c.status !== 'completed' ? (
            <Button
              title="Advance Progress Status"
              onPress={() => advanceStatus(c.id)}
              style={styles.advanceBtn}
            />
          ) : null}
        </Card>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  kicker: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 26,
    fontWeight: '700',
  },
  card: {
    gap: spacing.xs + 2,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appId: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: '800',
  },
  status: {
    color: colors.info,
    fontSize: 11,
    fontWeight: '700',
  },
  vehicle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  meta: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  updateNote: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  btn: {
    flex: 1,
    height: 40,
  },
  advanceBtn: {
    height: 42,
    marginTop: spacing.xs,
  },
});

import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors, spacing } from '@/theme/tokens';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { RoleGuard } from '@/components/RoleGuard';
import { useAppStore } from '@/store/appStore';

export default function AgentWorkspaceScreen() {
  const {
    transferCases,
    verifyCaseDocs,
    requestCaseUpdate,
    advanceTransferCase,
  } = useAppStore();
  const [notes, setNotes] = useState<Record<string, string>>({});

  const handleRequestUpdate = (id: string) => {
    const msg = 'Requested clear RC & ID re-upload from customer';
    requestCaseUpdate(id, msg);
    setNotes((prev) => ({ ...prev, [id]: msg }));
  };

  return (
    <RoleGuard allowedRoles={['agent', 'admin']}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.kicker}>AGENT WORKSPACE</Text>
        <Text style={styles.title}>Assigned Cases ({transferCases.length})</Text>

        {transferCases.map((c) => {
          const verified = c.status !== 'created';
          return (
            <Card key={c.id} style={styles.card}>
              <View style={styles.row}>
                <Text style={styles.appId}>{c.applicationId}</Text>
                <Text style={styles.status}>
                  {c.status.replace('_', ' ').toUpperCase()}
                </Text>
              </View>

              <Text style={styles.vehicle}>
                {c.vehicleRc} • {c.buyerName}
              </Text>
              <Text style={styles.meta}>
                Seller: {c.sellerName} • {c.rtoOffice}
              </Text>
              <Text style={styles.meta}>
                Documents: {verified ? 'VERIFIED' : 'PENDING VERIFICATION'}
              </Text>

              {notes[c.id] ? (
                <Text style={styles.updateNote}>⚠ {notes[c.id]}</Text>
              ) : null}

              <View style={styles.actions}>
                <Button
                  title={verified ? 'Docs Verified' : 'Verify Docs'}
                  variant="secondary"
                  onPress={() => verifyCaseDocs(c.id)}
                  style={styles.btn}
                />
                <Button
                  title="Request Update"
                  variant="secondary"
                  onPress={() => handleRequestUpdate(c.id)}
                  style={styles.btn}
                />
              </View>

              {c.status !== 'completed' ? (
                <Button
                  title="Advance Progress Status"
                  onPress={() => advanceTransferCase(c.id)}
                  style={styles.advanceBtn}
                />
              ) : null}
            </Card>
          );
        })}
      </ScrollView>
    </RoleGuard>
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

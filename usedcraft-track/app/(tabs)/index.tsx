import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, radius, spacing } from '@/theme/tokens';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { StatusBadge } from '@/components/StatusBadge';
import { useAppStore } from '@/store/appStore';
import { useAuthStore } from '@/store/authStore';
import { UserRole } from '@/types/auth';

export default function DashboardScreen() {
  const router = useRouter();
  const { transferCases, alerts } = useAppStore();
  const { user, loginWithEmail } = useAuthStore();
  const activeRole: UserRole = user?.role || 'customer';
  const activeCount = transferCases.filter((c) => c.status !== 'completed').length;
  const completedCount = transferCases.filter((c) => c.status === 'completed').length;
  const latestCase = transferCases[0];

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.kicker}>USEDCRAFT TRACK • {activeRole.toUpperCase()}</Text>
      <Text style={styles.title}>Command Center</Text>

      <View style={styles.roleRow}>
        {(['customer', 'agent', 'admin'] as UserRole[]).map((r) => (
          <TouchableOpacity
            key={r}
            onPress={() => loginWithEmail(`${r}@usedcraft.com`, 'demo', r)}
            style={[
              styles.roleChip,
              activeRole === r && styles.roleChipActive,
            ]}
          >
            <Text
              style={[
                styles.roleText,
                activeRole === r && styles.roleTextActive,
              ]}
            >
              {r.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Summary Metrics */}
      <View style={styles.metricsRow}>
        <Card style={styles.metricCard}>
          <Text style={[styles.metricValue, { color: colors.info }]}>
            {String(activeCount).padStart(2, '0')}
          </Text>
          <Text style={styles.metricLabel}>Active Transfers</Text>
        </Card>
        <Card style={styles.metricCard}>
          <Text style={[styles.metricValue, { color: colors.accent }]}>05</Text>
          <Text style={styles.metricLabel}>Pending Docs</Text>
        </Card>
        <Card style={styles.metricCard}>
          <Text style={[styles.metricValue, { color: colors.success }]}>
            {String(completedCount).padStart(2, '0')}
          </Text>
          <Text style={styles.metricLabel}>Completed</Text>
        </Card>
      </View>

      {/* Active Transfer */}
      {latestCase ? (
        <Card
          style={styles.sectionCard}
          onPress={() => router.push('/(tabs)/transfers')}
        >
          <View style={styles.row}>
            <Text style={styles.sectionTitle}>Latest Transfer</Text>
            <StatusBadge status="in_transit" />
          </View>
          <Text style={styles.itemTitle}>
            {latestCase.applicationId} • {latestCase.vehicleRc}
          </Text>
          <Text style={styles.mutedText}>
            {latestCase.rtoOffice} • Stage: {latestCase.status.replace('_', ' ').toUpperCase()}
          </Text>
        </Card>
      ) : null}

      {/* Pending Documents */}
      <Card style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Pending Documents</Text>
        <Text style={styles.listItem}>• Form 29 & Form 30 — KA-01-AB-1234</Text>
        <Text style={styles.listItem}>• Insurance Release — MH-12-CD-9087</Text>
        <Text style={styles.listItem}>• Buyer KYC Verification — UC-2026-773190</Text>
      </Card>

      {/* Alerts */}
      <Card style={[styles.sectionCard, styles.alertCard]}>
        <Text style={styles.alertTitle}>Alerts ({alerts.length})</Text>
        {alerts.slice(0, 2).map((a) => (
          <Text key={a.id} style={styles.listItem}>
            • {a.title}: {a.message}
          </Text>
        ))}
      </Card>

      {/* Role-Specific Modules */}
      <Card style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>
          {activeRole.toUpperCase()} Modules
        </Text>
        <View style={styles.actions}>
          <Button
            title="Register Vehicle (2W / Car / Commercial)"
            onPress={() => router.push('/(tabs)/register-vehicle')}
          />
          <Button
            title="RTO Visit Scheduling"
            variant="secondary"
            onPress={() => router.push('/(tabs)/rto-visits')}
          />
          <Button
            title="Alerts & Notifications"
            variant="secondary"
            onPress={() => router.push('/(tabs)/alerts')}
          />
          {activeRole === 'agent' || activeRole === 'admin' ? (
            <Button
              title="Buyer & Seller Profiles"
              variant="secondary"
              onPress={() => router.push('/(tabs)/parties')}
            />
          ) : null}
          {activeRole === 'admin' ? (
            <>
              <Button
                title="Agent Workspace"
                variant="secondary"
                onPress={() => router.push('/(tabs)/agent-workspace')}
              />
              <Button
                title="Payments & Receipts"
                variant="secondary"
                onPress={() => router.push('/(tabs)/payments')}
              />
            </>
          ) : null}
          {activeRole === 'agent' ? (
            <Button
              title="Analytics & Reports"
              variant="secondary"
              onPress={() => router.push('/(tabs)/reports')}
            />
          ) : null}
        </View>
      </Card>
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
    fontSize: 28,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  metricCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: '800',
  },
  metricLabel: {
    color: colors.textSecondary,
    fontSize: 11,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  sectionCard: {
    gap: spacing.xs + 2,
  },
  alertCard: {
    borderColor: colors.accent,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  alertTitle: {
    color: colors.accent,
    fontSize: 16,
    fontWeight: '700',
  },
  itemTitle: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '600',
  },
  mutedText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  listItem: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
  actions: {
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  roleRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  roleChip: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  roleChipActive: {
    borderColor: colors.accent,
    backgroundColor: colors.accentMuted,
  },
  roleText: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: '700',
  },
  roleTextActive: {
    color: colors.accent,
  },
});

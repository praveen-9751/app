import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/theme/tokens';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { StatusBadge } from '@/components/StatusBadge';

export default function DashboardScreen() {
  const router = useRouter();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.kicker}>USEDCRAFT TRACK</Text>
      <Text style={styles.title}>Command Center</Text>

      {/* Summary Metrics */}
      <View style={styles.metricsRow}>
        <Card style={styles.metricCard}>
          <Text style={[styles.metricValue, { color: colors.info }]}>03</Text>
          <Text style={styles.metricLabel}>Active Transfers</Text>
        </Card>
        <Card style={styles.metricCard}>
          <Text style={[styles.metricValue, { color: colors.accent }]}>05</Text>
          <Text style={styles.metricLabel}>Pending Docs</Text>
        </Card>
        <Card style={styles.metricCard}>
          <Text style={[styles.metricValue, { color: colors.success }]}>42</Text>
          <Text style={styles.metricLabel}>Completed</Text>
        </Card>
      </View>

      {/* Active Transfer */}
      <Card
        style={styles.sectionCard}
        onPress={() => router.push('/crafts/103')}
      >
        <View style={styles.row}>
          <Text style={styles.sectionTitle}>Active Transfer</Text>
          <StatusBadge status="in_transit" />
        </View>
        <Text style={styles.itemTitle}>Carrier #TR-409 • Austin → Dallas</Text>
        <Text style={styles.mutedText}>
          ETA: Today, 4:30 PM • Checkpoint: Waco Hub
        </Text>
      </Card>

      {/* Pending Documents */}
      <Card style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Pending Documents</Text>
        <Text style={styles.listItem}>• Bill of Lading — Craft #102</Text>
        <Text style={styles.listItem}>• Condition Inspection — Craft #103</Text>
        <Text style={styles.listItem}>• Insurance Release — Transfer #TR-409</Text>
      </Card>

      {/* Alerts */}
      <Card style={[styles.sectionCard, styles.alertCard]}>
        <Text style={styles.alertTitle}>Alerts (2)</Text>
        <Text style={styles.listItem}>
          • Craft #103 awaiting recipient OTP sign-off at Dallas Hub
        </Text>
        <Text style={styles.listItem}>
          • 1 craft listing expires in 24 hours
        </Text>
      </Card>

      {/* Quick Actions */}
      <Card style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actions}>
          <Button
            title="Open Inventory"
            onPress={() => router.push('/(tabs)/inventory')}
          />
          <Button
            title="Scan Craft Tag"
            variant="secondary"
            onPress={() => router.push('/(tabs)/scan')}
          />
          <Button
            title="Profile Setup"
            variant="ghost"
            onPress={() => router.push('/(auth)/profile-setup')}
          />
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
});

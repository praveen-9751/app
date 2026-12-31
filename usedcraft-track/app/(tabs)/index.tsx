import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/theme/tokens';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';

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

      <View style={styles.metricsRow}>
        <Card style={styles.metricCard}>
          <Text style={styles.metricValue}>24</Text>
          <Text style={styles.metricLabel}>In Stock</Text>
        </Card>
        <Card style={styles.metricCard}>
          <Text style={[styles.metricValue, { color: colors.accent }]}>08</Text>
          <Text style={styles.metricLabel}>Listed</Text>
        </Card>
        <Card style={styles.metricCard}>
          <Text style={[styles.metricValue, { color: colors.info }]}>03</Text>
          <Text style={styles.metricLabel}>In Transit</Text>
        </Card>
      </View>

      <Card style={styles.heroCard}>
        <Text style={styles.cardTitle}>Quick Actions</Text>
        <Text style={styles.cardSubtitle}>
          Scan a craft QR tag or inspect your active inventory.
        </Text>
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
    marginBottom: spacing.sm,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  metricCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  metricValue: {
    color: colors.textPrimary,
    fontSize: 26,
    fontWeight: '800',
  },
  metricLabel: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: spacing.xs,
  },
  heroCard: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  cardTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
  },
  cardSubtitle: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
  actions: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
});

import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { colors, spacing } from '@/theme/tokens';
import { Card } from '@/components/Card';
import { StatusBadge } from '@/components/StatusBadge';

export default function CraftDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Card style={styles.headerCard}>
        <Text style={styles.idText}>CRAFT ID #{id}</Text>
        <Text style={styles.title}>Craft Telemetry & History</Text>
        <StatusBadge status="in_stock" />
      </Card>

      <Card style={styles.timelineCard}>
        <Text style={styles.sectionTitle}>Tracking Timeline</Text>
        <View style={styles.eventRow}>
          <View style={styles.dot} />
          <View style={styles.eventBody}>
            <Text style={styles.eventTitle}>Inspected & Logged</Text>
            <Text style={styles.eventMeta}>Today • Warehouse Bay A</Text>
          </View>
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
  headerCard: {
    gap: spacing.sm,
  },
  idText: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 22,
    fontWeight: '700',
  },
  timelineCard: {
    gap: spacing.md,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  eventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.accent,
  },
  eventBody: {
    flex: 1,
  },
  eventTitle: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '600',
  },
  eventMeta: {
    color: colors.textSecondary,
    fontSize: 13,
    marginTop: 2,
  },
});

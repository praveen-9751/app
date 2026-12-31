import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors, spacing } from '@/theme/tokens';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { RoleGuard } from '@/components/RoleGuard';
import { useAppStore } from '@/store/appStore';

const AGENT_STATS: Array<{ name: string; completed: number; avgDays: string }> = [];

export default function ReportsScreen() {
  const { transferCases, managedUsers, transactions } = useAppStore();
  const [downloadNotice, setDownloadNotice] = useState('');

  const totalApps = transferCases.length;
  const completedApps = transferCases.filter((c) => c.status === 'completed').length;
  const completionRate = totalApps
    ? Math.round((completedApps / totalApps) * 100)
    : 0;
  const totalRevenue = transactions
    .filter((t) => t.status === 'paid')
    .reduce((sum, t) => sum + t.amountInr, 0);
  const activeAgents = managedUsers.filter(
    (u) => u.role === 'AGENT' && u.active
  ).length;

  const handleDownload = (reportName: string) => {
    setDownloadNotice(`Downloaded ${reportName}`);
    setTimeout(() => setDownloadNotice(''), 3000);
  };

  return (
    <RoleGuard allowedRoles={['agent', 'admin']}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.kicker}>ANALYTICS & EXPORTS</Text>
        <Text style={styles.title}>Statistics & Reports</Text>

        <View style={styles.grid}>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>{totalApps}</Text>
            <Text style={styles.statLabel}>Applications</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={[styles.statValue, { color: colors.success }]}>
              {completionRate}%
            </Text>
            <Text style={styles.statLabel}>Completion Rate</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={[styles.statValue, { color: colors.accent }]}>
              ₹{totalRevenue.toLocaleString('en-IN')}
            </Text>
            <Text style={styles.statLabel}>Total Revenue</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={[styles.statValue, { color: colors.info }]}>
              {activeAgents}
            </Text>
            <Text style={styles.statLabel}>Active Agents</Text>
          </Card>
        </View>

        <Card style={styles.card}>
          <Text style={styles.sectionTitle}>Agent Performance</Text>
          {AGENT_STATS.length === 0 ? (
            <Text style={styles.agentMeta}>No completed agent stats yet.</Text>
          ) : (
            AGENT_STATS.map((a) => (
              <View key={a.name} style={styles.agentRow}>
                <Text style={styles.agentName}>{a.name}</Text>
                <Text style={styles.agentMeta}>
                  {a.completed} cases • Avg {a.avgDays}
                </Text>
              </View>
            ))
          )}
        </Card>

        <Card style={styles.card}>
          <Text style={styles.sectionTitle}>Downloadable Reports</Text>
          {downloadNotice ? (
            <Text style={styles.notice}>{downloadNotice}</Text>
          ) : null}
          <Button
            title="Download Applications Report (CSV)"
            variant="secondary"
            onPress={() => handleDownload('applications_report_2026.csv')}
          />
          <Button
            title="Download Revenue & Razorpay Report (CSV)"
            variant="secondary"
            onPress={() => handleDownload('revenue_razorpay_2026.csv')}
          />
          <Button
            title="Download Agent Statistics (PDF)"
            onPress={() => handleDownload('agent_statistics_2026.pdf')}
          />
        </Card>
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  statCard: {
    width: '48%',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  statValue: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: '800',
  },
  statLabel: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: spacing.xs,
  },
  card: {
    gap: spacing.sm,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  agentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  agentName: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  agentMeta: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  notice: {
    color: colors.success,
    fontSize: 13,
    fontWeight: '600',
  },
});

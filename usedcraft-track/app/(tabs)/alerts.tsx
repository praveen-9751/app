import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { colors, radius, spacing } from '@/theme/tokens';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import {
  AlertCategory,
  AlertChannel,
  AlertRecord,
  sendMultiChannelAlert,
} from '@/services/notificationService';

const CHANNELS: Array<{ key: AlertChannel; label: string }> = [
  { key: 'in_app', label: 'In-App' },
  { key: 'push', label: 'Push' },
  { key: 'sms', label: 'SMS' },
  { key: 'email', label: 'Email' },
];

const SAMPLE_TRIGGERS: Array<{
  category: AlertCategory;
  label: string;
  title: string;
  message: string;
}> = [
  {
    category: 'documents',
    label: 'Document Alert',
    title: 'Document Verified / Flagged',
    message: 'RC document for KA-01-AB-1234 has been processed.',
  },
  {
    category: 'payments',
    label: 'Payment Alert',
    title: 'Razorpay Receipt Issued',
    message: 'Payment of ₹1,499 confirmed for Ownership Transfer.',
  },
  {
    category: 'appointments',
    label: 'Appointment Alert',
    title: 'RTO Visit Reminder',
    message: 'Your KA-01 RTO visit is scheduled for 09:30 AM.',
  },
  {
    category: 'status',
    label: 'Status Alert',
    title: 'Case Stage Updated',
    message: 'Transfer case UC-2026-849201 moved to RTO Processing.',
  },
];

export default function AlertsScreen() {
  const [activeChannels, setActiveChannels] = useState<AlertChannel[]>([
    'in_app',
    'push',
    'sms',
    'email',
  ]);
  const [alerts, setAlerts] = useState<AlertRecord[]>([
    {
      id: 'alt-1',
      category: 'appointments',
      title: 'RTO Visit Reminder',
      message: 'Your KA-01 RTO visit is scheduled for Jan 02 at 09:30 AM.',
      channels: ['in_app', 'push', 'sms', 'email'],
      sentAt: '09:30 AM',
    },
    {
      id: 'alt-2',
      category: 'payments',
      title: 'Razorpay Receipt Issued',
      message: 'Payment of ₹1,499 confirmed for Ownership Transfer (UC-2026-849201).',
      channels: ['in_app', 'email'],
      sentAt: '09:45 AM',
    },
  ]);

  const toggleChannel = (ch: AlertChannel) => {
    setActiveChannels((prev) =>
      prev.includes(ch) ? prev.filter((c) => c !== ch) : [...prev, ch]
    );
  };

  const triggerAlert = async (item: (typeof SAMPLE_TRIGGERS)[number]) => {
    if (activeChannels.length === 0) return;
    const record = await sendMultiChannelAlert({
      category: item.category,
      title: item.title,
      message: item.message,
      channels: activeChannels,
    });
    setAlerts((prev) => [record, ...prev]);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.kicker}>MULTI-CHANNEL</Text>
      <Text style={styles.title}>Alerts & Notifications</Text>

      <Card style={styles.card}>
        <Text style={styles.sectionTitle}>Active Delivery Channels</Text>
        <View style={styles.chipRow}>
          {CHANNELS.map((c) => {
            const on = activeChannels.includes(c.key);
            return (
              <TouchableOpacity
                key={c.key}
                onPress={() => toggleChannel(c.key)}
                style={[styles.chip, on && styles.chipActive]}
              >
                <Text style={[styles.chipText, on && styles.chipTextActive]}>
                  {c.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Dispatch Test Alert</Text>
        <View style={styles.triggerGrid}>
          {SAMPLE_TRIGGERS.map((t) => (
            <Button
              key={t.category}
              title={t.label}
              variant="secondary"
              onPress={() => triggerAlert(t)}
              style={styles.triggerBtn}
            />
          ))}
        </View>
      </Card>

      {alerts.map((a) => (
        <Card key={a.id} style={styles.alertCard}>
          <View style={styles.row}>
            <Text style={styles.category}>{a.category.toUpperCase()}</Text>
            <Text style={styles.time}>{a.sentAt}</Text>
          </View>
          <Text style={styles.alertTitle}>{a.title}</Text>
          <Text style={styles.alertMsg}>{a.message}</Text>
          <Text style={styles.channels}>
            Sent via: {a.channels.join(', ').toUpperCase()}
          </Text>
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
    gap: spacing.md,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  chipRow: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  chip: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
  },
  chipActive: {
    borderColor: colors.accent,
    backgroundColor: colors.accentMuted,
  },
  chipText: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  chipTextActive: {
    color: colors.accent,
  },
  triggerGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  triggerBtn: {
    width: '48%',
    height: 42,
  },
  alertCard: {
    gap: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  category: {
    color: colors.accent,
    fontSize: 11,
    fontWeight: '800',
  },
  time: {
    color: colors.textSecondary,
    fontSize: 11,
  },
  alertTitle: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  alertMsg: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  channels: {
    color: colors.info,
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
});

import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/theme/tokens';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useAuthStore } from '@/store/authStore';

export default function SettingsScreen() {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const [pushAlerts, setPushAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [autoOcr, setAutoOcr] = useState(true);

  const handleLogout = () => {
    logout();
    router.replace('/(auth)/login');
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.kicker}>ACCOUNT & PREFERENCES</Text>
      <Text style={styles.title}>Settings</Text>

      <Card style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.sectionTitle}>Profile Details</Text>
          <Text style={styles.roleBadge}>
            {(user?.role || 'customer').toUpperCase()}
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Full Name</Text>
          <Text style={styles.value}>{user?.name || 'Jordan Vance'}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>
            {user?.email || 'jordan@usedcraft.com'}
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Phone</Text>
          <Text style={styles.value}>{user?.phone || '+91 98765 43210'}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Verification</Text>
          <Text style={[styles.value, { color: colors.success }]}>
            {user?.isVerified ? 'VERIFIED' : 'DEMO VERIFIED'}
          </Text>
        </View>
      </Card>

      <Card style={styles.card}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <Button
          title={`Push Notifications: ${pushAlerts ? 'ON' : 'OFF'}`}
          variant="secondary"
          onPress={() => setPushAlerts((v) => !v)}
        />
        <Button
          title={`SMS Alerts: ${smsAlerts ? 'ON' : 'OFF'}`}
          variant="secondary"
          onPress={() => setSmsAlerts((v) => !v)}
        />
        <Button
          title={`Auto-OCR Verification: ${autoOcr ? 'ON' : 'OFF'}`}
          variant="secondary"
          onPress={() => setAutoOcr((v) => !v)}
        />
      </Card>

      <Button title="Log Out" onPress={handleLogout} />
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
    gap: spacing.sm,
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
  roleBadge: {
    color: colors.accent,
    fontSize: 11,
    fontWeight: '800',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  value: {
    color: colors.textPrimary,
    fontSize: 13,
    fontWeight: '600',
  },
});

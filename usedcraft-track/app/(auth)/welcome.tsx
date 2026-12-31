import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/theme/tokens';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';

const TRANSFER_HIGHLIGHTS = [
  {
    title: 'Insured Vehicle Transfer',
    desc: 'Door-to-door enclosed & open carrier transport with full transit coverage.',
  },
  {
    title: 'Live Telemetry & Milestones',
    desc: 'Real-time pickup, inspection, and delivery checkpoints at every hub.',
  },
  {
    title: 'Verified Handoff',
    desc: 'QR tag & OTP-backed release so only authorized recipients sign off.',
  },
];

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.kicker}>USEDCRAFT TRACK</Text>
      <Text style={styles.title}>
        Precision Craft & Vehicle Transfer Services
      </Text>
      <Text style={styles.subtitle}>
        Manage used crafts, verify condition, and coordinate seamless vehicle
        transfers from pickup to final handoff.
      </Text>

      <View style={styles.list}>
        {TRANSFER_HIGHLIGHTS.map((item) => (
          <Card key={item.title} style={styles.featureCard}>
            <Text style={styles.featureTitle}>{item.title}</Text>
            <Text style={styles.featureDesc}>{item.desc}</Text>
          </Card>
        ))}
      </View>

      <View style={styles.actions}>
        <Button
          title="Get Started"
          onPress={() => router.push('/(auth)/login')}
        />
        <Button
          title="Quick Demo Access"
          variant="secondary"
          onPress={() => router.replace('/(tabs)')}
        />
        <Button
          title="Complete Profile Setup"
          variant="ghost"
          onPress={() => router.push('/(auth)/profile-setup')}
        />
      </View>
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
    paddingTop: spacing.xl * 2,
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
    fontWeight: '800',
    lineHeight: 34,
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 15,
    lineHeight: 22,
  },
  list: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  featureCard: {
    gap: spacing.xs,
  },
  featureTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  featureDesc: {
    color: colors.textSecondary,
    fontSize: 13,
    lineHeight: 19,
  },
  actions: {
    gap: spacing.sm,
    marginTop: spacing.md,
  },
});

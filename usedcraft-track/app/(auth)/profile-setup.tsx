import { useState } from 'react';
import { Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/theme/tokens';
import { Card } from '@/components/Card';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';

export default function ProfileSetupScreen() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [cityHub, setCityHub] = useState('');

  const handleSave = () => {
    if (!fullName.trim()) return;
    router.replace('/(tabs)');
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.kicker}>ONBOARDING</Text>
      <Text style={styles.title}>Profile Setup</Text>
      <Text style={styles.subtitle}>
        Configure your operator details for craft tracking and vehicle transfer
        dispatch.
      </Text>

      <Card style={styles.card}>
        <Input
          label="Full Name"
          value={fullName}
          onChangeText={setFullName}
          placeholder="Alex Mercer"
        />
        <Input
          label="Contact Phone"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          placeholder="+1 555 019 2834"
        />
        <Input
          label="Primary City / Hub"
          value={cityHub}
          onChangeText={setCityHub}
          placeholder="Austin, TX"
        />
        <Button title="Save & Continue" onPress={handleSave} />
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
    fontSize: 26,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
  card: {
    gap: spacing.md,
    marginTop: spacing.xs,
  },
});

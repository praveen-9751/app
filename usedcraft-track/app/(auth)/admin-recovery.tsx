import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/theme/tokens';
import { Card } from '@/components/Card';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import { useAuthStore } from '@/store/authStore';

export default function AdminRecoveryScreen() {
  const router = useRouter();
  const { recoverAdminRole, isLoading } = useAuthStore();
  const [email, setEmail] = useState('');
  const [recoveryKey, setRecoveryKey] = useState('');
  const [error, setError] = useState('');

  const handleRecover = async () => {
    setError('');
    try {
      await recoverAdminRole(email.trim(), recoveryKey);
      router.replace('/(tabs)');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Recovery failed');
    }
  };

  return (
    <View style={styles.screen}>
      <Card style={styles.card}>
        <Text style={styles.title}>Admin Role Recovery</Text>
        <Text style={styles.subtitle}>
          Restore admin access using your registered admin email and recovery
          key.
        </Text>
        <Input
          label="Admin Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholder="admin@usedcraft.com"
        />
        <Input
          label="Recovery Key"
          value={recoveryKey}
          onChangeText={setRecoveryKey}
          secureTextEntry
          placeholder="Enter recovery key"
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <Button
          title="Restore Admin Access"
          onPress={handleRecover}
          loading={isLoading}
        />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
    justifyContent: 'center',
  },
  card: {
    gap: spacing.md,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
  error: {
    color: colors.danger,
    fontSize: 13,
  },
});

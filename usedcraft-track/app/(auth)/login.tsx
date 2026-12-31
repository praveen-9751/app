import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { colors, radius, spacing } from '@/theme/tokens';
import { Card } from '@/components/Card';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import { useAuthStore } from '@/store/authStore';
import { UserRole } from '@/types/auth';

const ROLES: UserRole[] = ['customer', 'agent', 'admin'];

const DEMO_CREDENTIALS: Record<UserRole, { email: string; password: string }> = {
  customer: { email: 'customer@usedcraft.com', password: 'customer123' },
  agent: { email: 'agent@usedcraft.com', password: 'agent123' },
  admin: { email: 'admin@usedcraft.com', password: 'admin123' },
};

export default function LoginScreen() {
  const router = useRouter();
  const { loginWithEmail, setPendingPhone, isLoading } = useAuthStore();

  const [mode, setMode] = useState<'email' | 'phone'>('email');
  const [role, setRole] = useState<UserRole>('customer');
  const [email, setEmail] = useState(DEMO_CREDENTIALS.customer.email);
  const [password, setPassword] = useState(DEMO_CREDENTIALS.customer.password);
  const [phone, setPhone] = useState('+91 98765 43210');

  const handleSelectRole = (nextRole: UserRole) => {
    setRole(nextRole);
    setEmail(DEMO_CREDENTIALS[nextRole].email);
    setPassword(DEMO_CREDENTIALS[nextRole].password);
  };

  const handleEmailLogin = async () => {
    if (!email.trim() || !password.trim()) return;
    await loginWithEmail(email.trim(), password, role);
    router.replace('/(tabs)');
  };

  const handleSendOtp = () => {
    if (!phone.trim()) return;
    setPendingPhone(phone.trim());
    router.push({ pathname: '/(auth)/otp', params: { role } });
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.kicker}>USEDCRAFT TRACK</Text>
      <Text style={styles.title}>Sign In</Text>

      <View style={styles.roleRow}>
        {ROLES.map((r) => (
          <TouchableOpacity
            key={r}
            onPress={() => handleSelectRole(r)}
            style={[styles.roleChip, role === r && styles.roleChipActive]}
          >
            <Text
              style={[
                styles.roleText,
                role === r && styles.roleTextActive,
              ]}
            >
              {r.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.modeRow}>
        <TouchableOpacity
          onPress={() => setMode('email')}
          style={[styles.modeTab, mode === 'email' && styles.modeTabActive]}
        >
          <Text style={styles.modeText}>Email Login</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setMode('phone')}
          style={[styles.modeTab, mode === 'phone' && styles.modeTabActive]}
        >
          <Text style={styles.modeText}>Phone OTP</Text>
        </TouchableOpacity>
      </View>

      <Card style={styles.card}>
        {mode === 'email' ? (
          <>
            <Input
              label="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="you@usedcraft.com"
            />
            <Input
              label="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholder="••••••••"
            />
            <Button
              title="Sign In with Email"
              onPress={handleEmailLogin}
              loading={isLoading}
            />
          </>
        ) : (
          <>
            <Input
              label="Phone Number"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              placeholder="+1 555 019 2834"
            />
            <Button title="Send Secure OTP" onPress={handleSendOtp} />
          </>
        )}
      </Card>

      <Button
        title="Quick Demo Access"
        variant="secondary"
        onPress={() => router.replace('/(tabs)')}
      />

      <Button
        title="Admin Role Recovery"
        variant="ghost"
        onPress={() => router.push('/(auth)/admin-recovery')}
      />

      <Card style={styles.card}>
        <Text style={styles.quickTitle}>All Modules & Quick Actions</Text>
        <Button
          title="Register Vehicle (2W / Car / Commercial)"
          onPress={() => router.push('/(tabs)/register-vehicle')}
        />
        <Button
          title="Buyer & Seller Profiles"
          variant="secondary"
          onPress={() => router.push('/(tabs)/parties')}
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
        <Button
          title="Agent Workspace"
          variant="secondary"
          onPress={() => router.push('/(tabs)/agent-workspace')}
        />
        <Button
          title="Admin Panel & Reports"
          variant="secondary"
          onPress={() => router.push('/(tabs)/admin-panel')}
        />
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
    fontWeight: '700',
  },
  roleRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  roleChip: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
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
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  roleTextActive: {
    color: colors.accent,
  },
  modeRow: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  modeTab: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderRadius: radius.sm,
  },
  modeTabActive: {
    backgroundColor: colors.surfaceElevated,
  },
  modeText: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  card: {
    gap: spacing.md,
  },
  quickTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
});

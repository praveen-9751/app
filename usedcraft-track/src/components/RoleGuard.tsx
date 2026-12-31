import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/theme/tokens';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useAuthStore } from '@/store/authStore';
import { UserRole } from '@/types/auth';
import { Permission, hasPermission } from '@/security/permissions';

interface RoleGuardProps {
  allowedRoles?: UserRole[];
  permission?: Permission;
  children: React.ReactNode;
}

export function RoleGuard({
  allowedRoles,
  permission,
  children,
}: RoleGuardProps) {
  const router = useRouter();
  const { user } = useAuthStore();
  const activeRole: UserRole = user?.role || 'customer';

  const roleAllowed = allowedRoles ? allowedRoles.includes(activeRole) : true;
  const permAllowed = permission ? hasPermission(activeRole, permission) : true;

  if (roleAllowed && permAllowed) {
    return <>{children}</>;
  }

  return (
    <View style={styles.screen}>
      <Card style={styles.card}>
        <Text style={styles.kicker}>ACCESS RESTRICTED</Text>
        <Text style={styles.title}>Page Not Available for Your Role</Text>
        <Text style={styles.message}>
          You are signed in as{' '}
          <Text style={styles.bold}>{activeRole.toUpperCase()}</Text>.
          {allowedRoles
            ? ` This page is only available to: ${allowedRoles
                .map((r) => r.toUpperCase())
                .join(', ')}.`
            : ' You do not have permission to view this module.'}
        </Text>
        <View style={styles.actions}>
          <Button
            title="Go to Dashboard"
            onPress={() => router.replace('/(tabs)')}
          />
          <Button
            title="Switch Account / Sign In"
            variant="secondary"
            onPress={() => router.replace('/(auth)/login')}
          />
        </View>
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
    padding: spacing.lg,
  },
  kicker: {
    color: colors.danger,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 22,
    fontWeight: '700',
  },
  message: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 21,
  },
  bold: {
    color: colors.textPrimary,
    fontWeight: '700',
  },
  actions: {
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
});

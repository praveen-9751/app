import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme/tokens';
import { CraftStatus } from '@/types/craft';

const STATUS_CONFIG: Record<
  CraftStatus,
  { label: string; color: string; bg: string }
> = {
  in_stock: {
    label: 'IN STOCK',
    color: colors.success,
    bg: colors.successMuted,
  },
  listed: {
    label: 'LISTED',
    color: colors.accent,
    bg: colors.accentMuted,
  },
  in_transit: {
    label: 'IN TRANSIT',
    color: colors.info,
    bg: colors.infoMuted,
  },
  sold: {
    label: 'SOLD',
    color: colors.textSecondary,
    bg: colors.surfaceElevated,
  },
};

export function StatusBadge({ status }: { status: CraftStatus }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <View style={[styles.badge, { backgroundColor: cfg.bg }]}>
      <Text style={[styles.text, { color: cfg.color }]}>{cfg.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
});

import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '@/theme/tokens';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';

export default function ScanScreen() {
  return (
    <View style={styles.screen}>
      <Card style={styles.scannerBox}>
        <Text style={styles.title}>QR / Tag Scanner</Text>
        <Text style={styles.subtitle}>
          Point your camera at a UsedCraft QR tag to log inspection or transit
          events.
        </Text>
        <Button title="Activate Camera" onPress={() => {}} />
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
  scannerBox: {
    gap: spacing.md,
    padding: spacing.lg,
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
});

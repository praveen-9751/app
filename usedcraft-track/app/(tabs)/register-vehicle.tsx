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
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import { VehicleCategory } from '@/types/vehicle';

const CATEGORIES: Array<{ key: VehicleCategory; label: string }> = [
  { key: 'two_wheeler', label: 'Two Wheeler' },
  { key: 'car', label: 'Car' },
  { key: 'commercial', label: 'Commercial' },
];

export default function RegisterVehicleScreen() {
  const [category, setCategory] = useState<VehicleCategory>('car');
  const [rcNumber, setRcNumber] = useState('');
  const [vinChassis, setVinChassis] = useState('');
  const [engineNumber, setEngineNumber] = useState('');
  const [makeModel, setMakeModel] = useState('');
  const [year, setYear] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleRegister = () => {
    if (!rcNumber.trim() || !vinChassis.trim() || !engineNumber.trim()) return;
    setSubmitted(true);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.kicker}>FLEET & TRANSFER</Text>
      <Text style={styles.title}>Register Vehicle</Text>

      <View style={styles.categoryRow}>
        {CATEGORIES.map((item) => (
          <TouchableOpacity
            key={item.key}
            onPress={() => {
              setCategory(item.key);
              setSubmitted(false);
            }}
            style={[
              styles.categoryChip,
              category === item.key && styles.categoryChipActive,
            ]}
          >
            <Text
              style={[
                styles.categoryText,
                category === item.key && styles.categoryTextActive,
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Card style={styles.card}>
        <Input
          label="RC Registration Number"
          value={rcNumber}
          onChangeText={setRcNumber}
          autoCapitalize="characters"
          placeholder="KA-01-AB-1234"
        />
        <Input
          label="VIN / Chassis Number"
          value={vinChassis}
          onChangeText={setVinChassis}
          autoCapitalize="characters"
          placeholder="1HGBH41JXMN109186"
        />
        <Input
          label="Engine Number"
          value={engineNumber}
          onChangeText={setEngineNumber}
          autoCapitalize="characters"
          placeholder="ENG-99482710"
        />
        <Input
          label="Make & Model"
          value={makeModel}
          onChangeText={setMakeModel}
          placeholder="Toyota Hilux / Honda Activa"
        />
        <Input
          label="Manufacture Year"
          value={year}
          onChangeText={setYear}
          keyboardType="number-pad"
          maxLength={4}
          placeholder="2023"
        />

        {submitted ? (
          <Text style={styles.success}>
            Vehicle registered ({category.replace('_', ' ')}) with RC{' '}
            {rcNumber.toUpperCase()}.
          </Text>
        ) : null}

        <Button title="Register Vehicle & RC" onPress={handleRegister} />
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
  categoryRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  categoryChip: {
    flex: 1,
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  categoryChipActive: {
    borderColor: colors.accent,
    backgroundColor: colors.accentMuted,
  },
  categoryText: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  categoryTextActive: {
    color: colors.accent,
  },
  card: {
    gap: spacing.md,
  },
  success: {
    color: colors.success,
    fontSize: 13,
    fontWeight: '600',
  },
});

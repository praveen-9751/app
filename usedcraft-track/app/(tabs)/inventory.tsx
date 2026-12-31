import { FlatList, View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/theme/tokens';
import { Card } from '@/components/Card';
import { StatusBadge } from '@/components/StatusBadge';
import { CraftStatus } from '@/types/craft';

const SAMPLE_CRAFTS: Array<{
  id: string;
  title: string;
  condition: string;
  status: CraftStatus;
  value: string;
}> = [
  {
    id: '101',
    title: 'Hand-Turned Walnut Bowl',
    condition: 'Like New',
    status: 'in_stock',
    value: '$120',
  },
  {
    id: '102',
    title: 'Vintage Ceramic Vase',
    condition: 'Good',
    status: 'listed',
    value: '$85',
  },
  {
    id: '103',
    title: 'Woven Brass Wall Hanging',
    condition: 'Fair',
    status: 'in_transit',
    value: '$160',
  },
];

export default function InventoryScreen() {
  const router = useRouter();

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.list}
      data={SAMPLE_CRAFTS}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Card
          style={styles.itemCard}
          onPress={() => router.push(`/crafts/${item.id}`)}
        >
          <View style={styles.row}>
            <Text style={styles.itemTitle}>{item.title}</Text>
            <Text style={styles.itemValue}>{item.value}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.itemMeta}>Condition: {item.condition}</Text>
            <StatusBadge status={item.status} />
          </View>
        </Card>
      )}
    />
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  itemCard: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
    marginRight: spacing.sm,
  },
  itemValue: {
    color: colors.accent,
    fontSize: 16,
    fontWeight: '700',
  },
  itemMeta: {
    color: colors.textSecondary,
    fontSize: 13,
  },
});

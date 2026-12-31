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
import { RoleGuard } from '@/components/RoleGuard';
import { useAppStore } from '@/store/appStore';

type AdminSection =
  | 'users'
  | 'applications'
  | 'documents'
  | 'pricing'
  | 'settings';

export default function AdminPanelScreen() {
  const [section, setSection] = useState<AdminSection>('users');
  const {
    transferCases,
    documents,
    ocrMap,
    managedUsers,
    pricing,
    autoOcr,
    maintenanceMode,
    toggleManagedUser,
    updatePricing,
    toggleAutoOcr,
    toggleMaintenanceMode,
  } = useAppStore();

  const [ownershipFee, setOwnershipFee] = useState(pricing.ownershipFee);
  const [nocFee, setNocFee] = useState(pricing.nocFee);
  const [conciergeFee, setConciergeFee] = useState(pricing.conciergeFee);
  const [savedNotice, setSavedNotice] = useState('');

  const handleSavePricing = () => {
    updatePricing({ ownershipFee, nocFee, conciergeFee });
    setSavedNotice('Pricing saved across platform');
    setTimeout(() => setSavedNotice(''), 2500);
  };

  return (
    <RoleGuard allowedRoles={['admin']}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.kicker}>ADMINISTRATION</Text>
        <Text style={styles.title}>Admin Control Panel</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.chipRow}>
            {(
              [
                { key: 'users', label: 'Users & Agents' },
                { key: 'applications', label: 'Applications' },
                { key: 'documents', label: 'Documents' },
                { key: 'pricing', label: 'Payments & Pricing' },
                { key: 'settings', label: 'Settings' },
              ] as Array<{ key: AdminSection; label: string }>
            ).map((s) => (
              <TouchableOpacity
                key={s.key}
                onPress={() => setSection(s.key)}
                style={[styles.chip, section === s.key && styles.chipActive]}
              >
                <Text
                  style={[
                    styles.chipText,
                    section === s.key && styles.chipTextActive,
                  ]}
                >
                  {s.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {section === 'users' ? (
          <View style={styles.gap}>
            {managedUsers.map((u) => (
              <Card key={u.id} style={styles.card}>
                <View style={styles.row}>
                  <Text style={styles.cardTitle}>{u.name}</Text>
                  <Text style={styles.badge}>{u.role}</Text>
                </View>
                <Text style={styles.meta}>
                  {u.email} • Status: {u.active ? 'ACTIVE' : 'SUSPENDED'}
                </Text>
                <Button
                  title={u.active ? 'Suspend Account' : 'Activate Account'}
                  variant="secondary"
                  onPress={() => toggleManagedUser(u.id)}
                  style={styles.smallBtn}
                />
              </Card>
            ))}
          </View>
        ) : null}

        {section === 'applications' ? (
          <Card style={styles.card}>
            <Text style={styles.cardTitle}>
              Transfer Applications ({transferCases.length})
            </Text>
            {transferCases.map((tc) => (
              <Text key={tc.id} style={styles.meta}>
                • {tc.applicationId} — {tc.vehicleRc} (
                {tc.status.replace('_', ' ').toUpperCase()})
              </Text>
            ))}
          </Card>
        ) : null}

        {section === 'documents' ? (
          <Card style={styles.card}>
            <Text style={styles.cardTitle}>
              Document Audit Queue ({documents.length})
            </Text>
            {documents.length === 0 ? (
              <Text style={styles.meta}>No documents uploaded yet.</Text>
            ) : (
              documents.map((d) => (
                <Text key={d.id} style={styles.meta}>
                  • {d.title} ({d.category.replace('_', ' ').toUpperCase()}) —{' '}
                  {(ocrMap[d.id]?.status || 'pending').toUpperCase()}
                </Text>
              ))
            )}
          </Card>
        ) : null}

        {section === 'pricing' ? (
          <Card style={styles.card}>
            <Text style={styles.cardTitle}>Service Pricing (INR)</Text>
            <Input
              label="Ownership Transfer Fee (₹)"
              value={ownershipFee}
              onChangeText={setOwnershipFee}
              keyboardType="number-pad"
            />
            <Input
              label="Interstate NOC Fee (₹)"
              value={nocFee}
              onChangeText={setNocFee}
              keyboardType="number-pad"
            />
            <Input
              label="RTO Concierge Fee (₹)"
              value={conciergeFee}
              onChangeText={setConciergeFee}
              keyboardType="number-pad"
            />
            {savedNotice ? (
              <Text style={styles.success}>{savedNotice}</Text>
            ) : null}
            <Button title="Save Pricing" onPress={handleSavePricing} />
          </Card>
        ) : null}

        {section === 'settings' ? (
          <Card style={styles.card}>
            <Text style={styles.cardTitle}>Platform Settings</Text>
            <Button
              title={`Auto-OCR Verification: ${autoOcr ? 'ON' : 'OFF'}`}
              variant="secondary"
              onPress={toggleAutoOcr}
            />
            <Button
              title={`Maintenance Mode: ${maintenanceMode ? 'ON' : 'OFF'}`}
              variant="secondary"
              onPress={toggleMaintenanceMode}
            />
          </Card>
        ) : null}
      </ScrollView>
    </RoleGuard>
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
  chipRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipActive: {
    borderColor: colors.accent,
    backgroundColor: colors.accentMuted,
  },
  chipText: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  chipTextActive: {
    color: colors.accent,
  },
  gap: {
    gap: spacing.md,
  },
  card: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  badge: {
    color: colors.accent,
    fontSize: 11,
    fontWeight: '800',
  },
  meta: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  success: {
    color: colors.success,
    fontSize: 13,
    fontWeight: '600',
  },
  smallBtn: {
    height: 40,
    marginTop: spacing.xs,
  },
});

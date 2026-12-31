import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { colors, radius, spacing } from '@/theme/tokens';
import { Card } from '@/components/Card';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import {
  TransferCase,
  TransferCaseStatus,
  TransferType,
} from '@/types/transfer';
import {
  generateForm29,
  generateForm30,
  generateApplicationPacket,
} from '@/services/formGenerator';
import {
  getRequiredDocuments,
  DocCompletionStatus,
} from '@/services/checklistService';
import { VehicleCategory } from '@/types/vehicle';

const TRANSFER_TYPES: Array<{ key: TransferType; label: string }> = [
  { key: 'ownership_transfer', label: 'Ownership' },
  { key: 'interstate_noc', label: 'Interstate NOC' },
  { key: 'hypothecation_termination', label: 'Hypothecation' },
  { key: 'commercial_permit', label: 'Commercial' },
];

const CASE_STAGES: Array<{ key: TransferCaseStatus; label: string }> = [
  { key: 'created', label: 'Created' },
  { key: 'verified', label: 'Verified' },
  { key: 'submitted', label: 'Submitted' },
  { key: 'rto_processing', label: 'RTO' },
  { key: 'completed', label: 'Done' },
];

function generateApplicationId() {
  const year = new Date().getFullYear();
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `UC-${year}-${rand}`;
}

export default function TransfersScreen() {
  const [vehicleRc, setVehicleRc] = useState('');
  const [buyerName, setBuyerName] = useState('');
  const [sellerName, setSellerName] = useState('');
  const [rtoOffice, setRtoOffice] = useState('');
  const [stateCode, setStateCode] = useState('KA');
  const [vehicleCategory, setVehicleCategory] =
    useState<VehicleCategory>('car');
  const [transferType, setTransferType] =
    useState<TransferType>('ownership_transfer');
  const [docStatuses, setDocStatuses] = useState<
    Record<string, DocCompletionStatus>
  >({});
  const [cases, setCases] = useState<TransferCase[]>([
    {
      id: 'tc-1',
      applicationId: 'UC-2026-849201',
      vehicleRc: 'KA-01-AB-1234',
      buyerName: 'Jordan Vance',
      sellerName: 'Alex Mercer',
      rtoOffice: 'KA-01 Koramangala RTO',
      transferType: 'ownership_transfer',
      status: 'rto_processing',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'tc-2',
      applicationId: 'UC-2026-773190',
      vehicleRc: 'MH-12-CD-9087',
      buyerName: 'Priya Nair',
      sellerName: 'Ravi Kumar',
      rtoOffice: 'MH-12 Pune RTO',
      transferType: 'interstate_noc',
      status: 'verified',
      createdAt: new Date().toISOString(),
    },
  ]);
  const [printPreview, setPrintPreview] = useState<{
    title: string;
    body: string;
  } | null>(null);

  const handleCreate = () => {
    if (
      !vehicleRc.trim() ||
      !buyerName.trim() ||
      !sellerName.trim() ||
      !rtoOffice.trim()
    ) {
      return;
    }

    const newCase: TransferCase = {
      id: Date.now().toString(),
      applicationId: generateApplicationId(),
      vehicleRc: vehicleRc.trim().toUpperCase(),
      buyerName: buyerName.trim(),
      sellerName: sellerName.trim(),
      rtoOffice: rtoOffice.trim(),
      transferType,
      status: 'created',
      createdAt: new Date().toISOString(),
    };

    setCases((prev) => [newCase, ...prev]);
    setVehicleRc('');
    setBuyerName('');
    setSellerName('');
    setRtoOffice('');
  };

  const advanceCaseStage = (id: string) => {
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const idx = CASE_STAGES.findIndex((s) => s.key === c.status);
        if (idx < 0 || idx >= CASE_STAGES.length - 1) return c;
        return { ...c, status: CASE_STAGES[idx + 1].key };
      })
    );
  };

  const requiredDocs = getRequiredDocuments(
    vehicleCategory,
    transferType,
    stateCode,
    rtoOffice
  ).map((d) => ({
    ...d,
    status: docStatuses[d.id] || d.status,
  }));

  const cycleDocStatus = (id: string, current: DocCompletionStatus) => {
    const next: DocCompletionStatus =
      current === 'missing'
        ? 'pending'
        : current === 'pending'
          ? 'completed'
          : 'missing';
    setDocStatuses((prev) => ({ ...prev, [id]: next }));
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.kicker}>RTO & DISPATCH</Text>
      <Text style={styles.title}>Transfer Cases</Text>

      <Card style={styles.card}>
        <Text style={styles.appId}>RTO COMPLIANCE NOTICE</Text>
        <Text style={styles.caseMeta}>
          Always verify current state/RTO requirements and official form
          formats. UsedCraft Track manages paperwork and tracking, but final
          ownership transfer approval is made solely by the competent RTO.
        </Text>
      </Card>

      <Card style={styles.card}>
        <Input
          label="Vehicle RC Number"
          value={vehicleRc}
          onChangeText={setVehicleRc}
          autoCapitalize="characters"
          placeholder="KA-01-AB-1234"
        />
        <Input
          label="Buyer Name / ID"
          value={buyerName}
          onChangeText={setBuyerName}
          placeholder="Jordan Vance"
        />
        <Input
          label="Seller Name / ID"
          value={sellerName}
          onChangeText={setSellerName}
          placeholder="Alex Mercer"
        />
        <Input
          label="RTO Office"
          value={rtoOffice}
          onChangeText={setRtoOffice}
          placeholder="KA-01 Koramangala RTO"
        />
        <Input
          label="State Code"
          value={stateCode}
          onChangeText={setStateCode}
          autoCapitalize="characters"
          placeholder="KA"
        />

        <Text style={styles.label}>VEHICLE CATEGORY</Text>
        <View style={styles.typeGrid}>
          {(
            [
              { key: 'two_wheeler', label: 'Two Wheeler' },
              { key: 'car', label: 'Car' },
              { key: 'commercial', label: 'Commercial' },
            ] as Array<{ key: VehicleCategory; label: string }>
          ).map((v) => (
            <TouchableOpacity
              key={v.key}
              onPress={() => setVehicleCategory(v.key)}
              style={[
                styles.chip,
                vehicleCategory === v.key && styles.chipActive,
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  vehicleCategory === v.key && styles.chipTextActive,
                ]}
              >
                {v.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>TRANSFER TYPE</Text>
        <View style={styles.typeGrid}>
          {TRANSFER_TYPES.map((t) => (
            <TouchableOpacity
              key={t.key}
              onPress={() => setTransferType(t.key)}
              style={[
                styles.chip,
                transferType === t.key && styles.chipActive,
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  transferType === t.key && styles.chipTextActive,
                ]}
              >
                {t.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Button title="Create Transfer Case" onPress={handleCreate} />
      </Card>

      <Card style={styles.card}>
        <Text style={styles.caseTitle}>
          Required Documents ({requiredDocs.filter((d) => d.status === 'completed').length}/
          {requiredDocs.length} Completed)
        </Text>
        {requiredDocs.map((doc) => (
          <TouchableOpacity
            key={doc.id}
            onPress={() => cycleDocStatus(doc.id, doc.status)}
            style={styles.docCheckRow}
          >
            <View style={styles.docCheckInfo}>
              <Text style={styles.docCheckName}>{doc.name}</Text>
              <Text style={styles.caseMeta}>{doc.reason}</Text>
            </View>
            <Text
              style={[
                styles.docCheckStatus,
                doc.status === 'completed' && styles.statusDone,
                doc.status === 'pending' && styles.statusPending,
                doc.status === 'missing' && styles.statusMissing,
              ]}
            >
              {doc.status.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </Card>

      {cases.map((c) => (
        <Card key={c.id} style={styles.caseCard}>
          <View style={styles.row}>
            <Text style={styles.appId}>{c.applicationId}</Text>
            <Text style={styles.status}>{c.status.toUpperCase()}</Text>
          </View>
          <Text style={styles.caseTitle}>
            {c.vehicleRc} • {c.rtoOffice}
          </Text>
          <Text style={styles.caseMeta}>
            Seller: {c.sellerName} → Buyer: {c.buyerName}
          </Text>
          <Text style={styles.caseMeta}>
            Type: {c.transferType.replace('_', ' ')}
          </Text>

          <View style={styles.stageRow}>
            {CASE_STAGES.map((stage, idx) => {
              const currentIdx = CASE_STAGES.findIndex(
                (s) => s.key === c.status
              );
              const active = idx <= currentIdx;
              return (
                <View key={stage.key} style={styles.stageItem}>
                  <View
                    style={[
                      styles.stageDot,
                      active && styles.stageDotActive,
                    ]}
                  />
                  <Text
                    style={[
                      styles.stageLabel,
                      active && styles.stageLabelActive,
                    ]}
                  >
                    {stage.label}
                  </Text>
                </View>
              );
            })}
          </View>

          {c.status !== 'completed' ? (
            <Button
              title="Advance Stage"
              variant="secondary"
              onPress={() => advanceCaseStage(c.id)}
              style={styles.advanceBtn}
            />
          ) : null}

          <View style={styles.formActions}>
            <Button
              title="Form 29"
              variant="secondary"
              onPress={() =>
                setPrintPreview({
                  title: `Form 29 — ${c.applicationId}`,
                  body: generateForm29(c),
                })
              }
              style={styles.formBtn}
            />
            <Button
              title="Form 30"
              variant="secondary"
              onPress={() =>
                setPrintPreview({
                  title: `Form 30 — ${c.applicationId}`,
                  body: generateForm30(c),
                })
              }
              style={styles.formBtn}
            />
            <Button
              title="Packet"
              onPress={() =>
                setPrintPreview({
                  title: `Application Packet — ${c.applicationId}`,
                  body: generateApplicationPacket(c),
                })
              }
              style={styles.formBtn}
            />
          </View>
        </Card>
      ))}

      <Modal visible={!!printPreview} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <Card style={styles.modalCard}>
            <Text style={styles.appId}>PRINTABLE PAPERWORK</Text>
            <Text style={styles.caseTitle}>{printPreview?.title}</Text>
            <ScrollView style={styles.paperScroll}>
              <Text style={styles.paperText}>{printPreview?.body}</Text>
            </ScrollView>
            <Button
              title="Close Print Preview"
              onPress={() => setPrintPreview(null)}
            />
          </Card>
        </View>
      </Modal>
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
  card: {
    gap: spacing.md,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    width: '48%',
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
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
  caseCard: {
    gap: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appId: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  status: {
    color: colors.info,
    fontSize: 11,
    fontWeight: '700',
  },
  caseTitle: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  caseMeta: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  formActions: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  formBtn: {
    flex: 1,
    height: 40,
    paddingHorizontal: spacing.xs,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  modalCard: {
    gap: spacing.md,
    maxHeight: '80%',
  },
  paperScroll: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.md,
    padding: spacing.md,
    maxHeight: 320,
  },
  paperText: {
    color: colors.textPrimary,
    fontFamily: 'monospace',
    fontSize: 12,
    lineHeight: 18,
  },
  docCheckRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  docCheckInfo: {
    flex: 1,
    marginRight: spacing.sm,
  },
  docCheckName: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  docCheckStatus: {
    fontSize: 11,
    fontWeight: '800',
  },
  statusDone: {
    color: colors.success,
  },
  statusPending: {
    color: colors.accent,
  },
  statusMissing: {
    color: colors.danger,
  },
  stageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
    paddingVertical: spacing.xs,
  },
  stageItem: {
    alignItems: 'center',
    flex: 1,
    gap: 4,
  },
  stageDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.border,
  },
  stageDotActive: {
    backgroundColor: colors.accent,
  },
  stageLabel: {
    color: colors.textSecondary,
    fontSize: 10,
    fontWeight: '600',
  },
  stageLabelActive: {
    color: colors.textPrimary,
  },
  advanceBtn: {
    height: 38,
    marginTop: spacing.xs,
  },
});

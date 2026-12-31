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
import { RoleGuard } from '@/components/RoleGuard';
import {
  initiateRazorpayPayment,
  requestRazorpayRefund,
  PaymentTransaction,
} from '@/services/razorpayService';

const SERVICES = [
  { name: 'Ownership Transfer', amountInr: 1499 },
  { name: 'Interstate NOC', amountInr: 2499 },
  { name: 'RTO Concierge', amountInr: 999 },
];

export default function PaymentsScreen() {
  const [applicationId, setApplicationId] = useState('');
  const [selectedService, setSelectedService] = useState(SERVICES[0]);
  const [loading, setLoading] = useState(false);
  const [transactions, setTransactions] = useState<PaymentTransaction[]>([
    {
      id: 'txn-1',
      applicationId: 'UC-2026-849201',
      serviceName: 'Ownership Transfer',
      amountInr: 1499,
      razorpayOrderId: 'order_UC849201',
      razorpayPaymentId: 'pay_RZP849201',
      receiptNumber: 'RCPT-2026-849201',
      status: 'paid',
      createdAt: 'Today, 09:45 AM',
    },
    {
      id: 'txn-2',
      applicationId: 'UC-2026-773190',
      serviceName: 'Interstate NOC',
      amountInr: 2499,
      razorpayOrderId: 'order_UC773190',
      razorpayPaymentId: 'pay_RZP773190',
      receiptNumber: 'RCPT-2026-773190',
      status: 'paid',
      createdAt: 'Yesterday, 04:15 PM',
    },
  ]);
  const [receiptTxn, setReceiptTxn] = useState<PaymentTransaction | null>(null);

  const handlePay = async () => {
    if (!applicationId.trim()) return;
    setLoading(true);
    try {
      const txn = await initiateRazorpayPayment({
        applicationId: applicationId.trim().toUpperCase(),
        serviceName: selectedService.name,
        amountInr: selectedService.amountInr,
      });
      setTransactions((prev) => [txn, ...prev]);
      setApplicationId('');
    } finally {
      setLoading(false);
    }
  };

  const handleRefund = async (txn: PaymentTransaction) => {
    if (txn.status !== 'paid') return;
    const { refundId } = await requestRazorpayRefund(txn.razorpayPaymentId);
    setTransactions((prev) =>
      prev.map((t) =>
        t.id === txn.id ? { ...t, status: 'refunded', refundId } : t
      )
    );
  };

  return (
    <RoleGuard allowedRoles={['customer', 'admin']}>
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.kicker}>RAZORPAY CHECKOUT</Text>
      <Text style={styles.title}>Payments & Receipts</Text>

      <Card style={styles.card}>
        <Input
          label="Application ID"
          value={applicationId}
          onChangeText={setApplicationId}
          autoCapitalize="characters"
          placeholder="UC-2026-849201"
        />

        <Text style={styles.label}>SELECT SERVICE</Text>
        <View style={styles.serviceList}>
          {SERVICES.map((s) => (
            <TouchableOpacity
              key={s.name}
              onPress={() => setSelectedService(s)}
              style={[
                styles.serviceChip,
                selectedService.name === s.name && styles.serviceChipActive,
              ]}
            >
              <Text
                style={[
                  styles.serviceText,
                  selectedService.name === s.name && styles.serviceTextActive,
                ]}
              >
                {s.name} — ₹{s.amountInr}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Button
          title={`Pay ₹${selectedService.amountInr} with Razorpay`}
          onPress={handlePay}
          loading={loading}
        />
      </Card>

      <Text style={styles.sectionHeader}>Transaction History</Text>

      {transactions.map((txn) => (
        <Card key={txn.id} style={styles.txnCard}>
          <View style={styles.row}>
            <Text style={styles.receiptNo}>{txn.receiptNumber}</Text>
            <Text
              style={[
                styles.status,
                txn.status === 'refunded' && styles.statusRefunded,
              ]}
            >
              {txn.status.toUpperCase()}
            </Text>
          </View>
          <Text style={styles.txnTitle}>
            {txn.serviceName} • ₹{txn.amountInr}
          </Text>
          <Text style={styles.txnMeta}>
            App: {txn.applicationId} • {txn.razorpayPaymentId}
          </Text>
          {txn.refundId ? (
            <Text style={styles.refundMeta}>Refund ID: {txn.refundId}</Text>
          ) : null}

          <View style={styles.actionsRow}>
            <Button
              title="Receipt"
              variant="secondary"
              onPress={() => setReceiptTxn(txn)}
              style={styles.actionBtn}
            />
            {txn.status === 'paid' ? (
              <Button
                title="Refund"
                variant="ghost"
                onPress={() => handleRefund(txn)}
                style={styles.actionBtn}
              />
            ) : null}
          </View>
        </Card>
      ))}

      <Modal visible={!!receiptTxn} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <Card style={styles.modalCard}>
            <Text style={styles.receiptNo}>OFFICIAL RECEIPT</Text>
            <Text style={styles.txnTitle}>{receiptTxn?.receiptNumber}</Text>
            <Text style={styles.txnMeta}>
              Application: {receiptTxn?.applicationId}
            </Text>
            <Text style={styles.txnMeta}>
              Service: {receiptTxn?.serviceName}
            </Text>
            <Text style={styles.txnMeta}>
              Amount Paid: ₹{receiptTxn?.amountInr}
            </Text>
            <Text style={styles.txnMeta}>
              Razorpay Order: {receiptTxn?.razorpayOrderId}
            </Text>
            <Text style={styles.txnMeta}>
              Razorpay Payment: {receiptTxn?.razorpayPaymentId}
            </Text>
            <Text style={styles.txnMeta}>Date: {receiptTxn?.createdAt}</Text>
            <Button
              title="Close Receipt"
              onPress={() => setReceiptTxn(null)}
            />
          </Card>
        </View>
      </Modal>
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
  card: {
    gap: spacing.md,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  serviceList: {
    gap: spacing.xs,
  },
  serviceChip: {
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceElevated,
  },
  serviceChipActive: {
    borderColor: colors.accent,
    backgroundColor: colors.accentMuted,
  },
  serviceText: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '700',
  },
  serviceTextActive: {
    color: colors.accent,
  },
  sectionHeader: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  txnCard: {
    gap: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  receiptNo: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '800',
  },
  status: {
    color: colors.success,
    fontSize: 11,
    fontWeight: '700',
  },
  statusRefunded: {
    color: colors.info,
  },
  txnTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  txnMeta: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  refundMeta: {
    color: colors.info,
    fontSize: 12,
    fontWeight: '600',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  actionBtn: {
    flex: 1,
    height: 38,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  modalCard: {
    gap: spacing.sm,
  },
});

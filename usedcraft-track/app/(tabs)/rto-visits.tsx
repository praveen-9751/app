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
import { RtoAppointment } from '@/types/appointment';

const DATES = ['Jan 02', 'Jan 03', 'Jan 04', 'Jan 05'];
const TIME_SLOTS = ['09:30 AM', '11:00 AM', '02:00 PM', '04:00 PM'];

export default function RtoVisitsScreen() {
  const [applicationId, setApplicationId] = useState('');
  const [rtoOffice, setRtoOffice] = useState('');
  const [selectedDate, setSelectedDate] = useState(DATES[0]);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0]);
  const [reminderEnabled, setReminderEnabled] = useState(true);
  const [visits, setVisits] = useState<RtoAppointment[]>([
    {
      id: 'visit-1',
      applicationId: 'UC-2026-849201',
      rtoOffice: 'KA-01 Koramangala RTO',
      date: 'Jan 02',
      timeSlot: '09:30 AM',
      reminderEnabled: true,
      status: 'scheduled',
    },
    {
      id: 'visit-2',
      applicationId: 'UC-2026-773190',
      rtoOffice: 'MH-12 Pune RTO',
      date: 'Jan 03',
      timeSlot: '11:00 AM',
      reminderEnabled: true,
      status: 'rescheduled',
    },
  ]);

  const handleSchedule = () => {
    if (!applicationId.trim() || !rtoOffice.trim()) return;
    const next: RtoAppointment = {
      id: `visit-${Date.now()}`,
      applicationId: applicationId.trim().toUpperCase(),
      rtoOffice: rtoOffice.trim(),
      date: selectedDate,
      timeSlot: selectedSlot,
      reminderEnabled,
      status: 'scheduled',
    };
    setVisits((prev) => [next, ...prev]);
    setApplicationId('');
    setRtoOffice('');
  };

  const handleReschedule = (id: string) => {
    setVisits((prev) =>
      prev.map((v) => {
        if (v.id !== id || v.status === 'cancelled') return v;
        const nextSlotIdx =
          (TIME_SLOTS.indexOf(v.timeSlot) + 1) % TIME_SLOTS.length;
        return {
          ...v,
          timeSlot: TIME_SLOTS[nextSlotIdx],
          status: 'rescheduled',
        };
      })
    );
  };

  const handleCancel = (id: string) => {
    setVisits((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status: 'cancelled' } : v))
    );
  };

  const toggleVisitReminder = (id: string) => {
    setVisits((prev) =>
      prev.map((v) =>
        v.id === id ? { ...v, reminderEnabled: !v.reminderEnabled } : v
      )
    );
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.kicker}>APPOINTMENTS</Text>
      <Text style={styles.title}>RTO Visit Scheduling</Text>

      <Card style={styles.card}>
        <Input
          label="Application ID"
          value={applicationId}
          onChangeText={setApplicationId}
          autoCapitalize="characters"
          placeholder="UC-2026-849201"
        />
        <Input
          label="RTO Office"
          value={rtoOffice}
          onChangeText={setRtoOffice}
          placeholder="KA-01 Koramangala RTO"
        />

        <Text style={styles.label}>SELECT DATE</Text>
        <View style={styles.chipRow}>
          {DATES.map((d) => (
            <TouchableOpacity
              key={d}
              onPress={() => setSelectedDate(d)}
              style={[styles.chip, selectedDate === d && styles.chipActive]}
            >
              <Text
                style={[
                  styles.chipText,
                  selectedDate === d && styles.chipTextActive,
                ]}
              >
                {d}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>CALENDAR SLOTS</Text>
        <View style={styles.slotGrid}>
          {TIME_SLOTS.map((slot) => (
            <TouchableOpacity
              key={slot}
              onPress={() => setSelectedSlot(slot)}
              style={[
                styles.slotChip,
                selectedSlot === slot && styles.chipActive,
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  selectedSlot === slot && styles.chipTextActive,
                ]}
              >
                {slot}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          onPress={() => setReminderEnabled((r) => !r)}
          style={styles.reminderRow}
        >
          <Text style={styles.reminderText}>
            Reminder (2h before visit): {reminderEnabled ? 'ON' : 'OFF'}
          </Text>
        </TouchableOpacity>

        <Button title="Book RTO Slot" onPress={handleSchedule} />
      </Card>

      {visits.map((v) => (
        <Card key={v.id} style={styles.visitCard}>
          <View style={styles.row}>
            <Text style={styles.appId}>{v.applicationId}</Text>
            <Text
              style={[
                styles.status,
                v.status === 'cancelled' && styles.statusCancelled,
              ]}
            >
              {v.status.toUpperCase()}
            </Text>
          </View>
          <Text style={styles.visitTitle}>{v.rtoOffice}</Text>
          <Text style={styles.visitMeta}>
            {v.date} • {v.timeSlot} • Reminder:{' '}
            {v.reminderEnabled ? 'ON' : 'OFF'}
          </Text>

          {v.status !== 'cancelled' ? (
            <View style={styles.actionsRow}>
              <Button
                title="Reschedule"
                variant="secondary"
                onPress={() => handleReschedule(v.id)}
                style={styles.actionBtn}
              />
              <Button
                title="Reminder"
                variant="secondary"
                onPress={() => toggleVisitReminder(v.id)}
                style={styles.actionBtn}
              />
              <Button
                title="Cancel"
                variant="ghost"
                onPress={() => handleCancel(v.id)}
                style={styles.actionBtn}
              />
            </View>
          ) : null}
        </Card>
      ))}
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
  chipRow: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  chip: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
  },
  slotGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  slotChip: {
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
  reminderRow: {
    paddingVertical: spacing.xs,
  },
  reminderText: {
    color: colors.info,
    fontSize: 13,
    fontWeight: '600',
  },
  visitCard: {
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
  },
  status: {
    color: colors.success,
    fontSize: 11,
    fontWeight: '700',
  },
  statusCancelled: {
    color: colors.danger,
  },
  visitTitle: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  visitMeta: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  actionBtn: {
    flex: 1,
    height: 38,
    paddingHorizontal: spacing.xs,
  },
});

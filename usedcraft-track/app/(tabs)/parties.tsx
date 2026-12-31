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
import { IdentityDocType, PartyProfile, PartyType } from '@/types/party';

const ID_TYPES: Array<{ key: IdentityDocType; label: string }> = [
  { key: 'national_id', label: 'National ID' },
  { key: 'drivers_license', label: 'Driver License' },
  { key: 'passport', label: 'Passport' },
];

export default function PartiesScreen() {
  const [partyType, setPartyType] = useState<PartyType>('buyer');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateCode, setStateCode] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [idType, setIdType] = useState<IdentityDocType>('drivers_license');
  const [idNumber, setIdNumber] = useState('');
  const [profiles, setProfiles] = useState<PartyProfile[]>([
    {
      id: 'p-1',
      partyType: 'buyer',
      fullName: 'Jordan Vance',
      phone: '+91 98765 43210',
      email: 'jordan@usedcraft.com',
      addressLine1: '12 MG Road',
      city: 'Bengaluru',
      state: 'KA',
      postalCode: '560001',
      idType: 'drivers_license',
      idNumber: 'KA01-2022009182',
      verified: true,
    },
    {
      id: 'p-2',
      partyType: 'seller',
      fullName: 'Alex Mercer',
      phone: '+91 98220 11223',
      email: 'alex@usedcraft.com',
      addressLine1: '44 FC Road',
      city: 'Pune',
      state: 'MH',
      postalCode: '411004',
      idType: 'national_id',
      idNumber: 'ID-8849-2201',
      verified: true,
    },
  ]);

  const handleSave = () => {
    if (!fullName.trim() || !phone.trim() || !idNumber.trim()) return;
    const next: PartyProfile = {
      id: Date.now().toString(),
      partyType,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      addressLine1: address.trim(),
      city: city.trim(),
      state: stateCode.trim(),
      postalCode: postalCode.trim(),
      idType,
      idNumber: idNumber.trim(),
      verified: false,
    };
    setProfiles((prev) => [next, ...prev]);
    setFullName('');
    setPhone('');
    setEmail('');
    setAddress('');
    setCity('');
    setStateCode('');
    setPostalCode('');
    setIdNumber('');
  };

  return (
    <RoleGuard allowedRoles={['agent', 'admin']}>
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.kicker}>KYC & CONTACTS</Text>
      <Text style={styles.title}>Buyer & Seller Profiles</Text>

      <View style={styles.toggleRow}>
        {(['buyer', 'seller'] as PartyType[]).map((t) => (
          <TouchableOpacity
            key={t}
            onPress={() => setPartyType(t)}
            style={[styles.chip, partyType === t && styles.chipActive]}
          >
            <Text
              style={[styles.chipText, partyType === t && styles.chipTextActive]}
            >
              {t.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Card style={styles.card}>
        <Text style={styles.sectionTitle}>Contact Details</Text>
        <Input
          label="Full Name"
          value={fullName}
          onChangeText={setFullName}
          placeholder="Jordan Vance"
        />
        <Input
          label="Phone Number"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          placeholder="+1 555 014 8821"
        />
        <Input
          label="Email (Optional)"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholder="jordan@example.com"
        />

        <Text style={styles.sectionTitle}>Address</Text>
        <Input
          label="Street Address"
          value={address}
          onChangeText={setAddress}
          placeholder="742 Evergreen Ave"
        />
        <View style={styles.row}>
          <View style={styles.flex1}>
            <Input
              label="City"
              value={city}
              onChangeText={setCity}
              placeholder="Austin"
            />
          </View>
          <View style={styles.flex1}>
            <Input
              label="State"
              value={stateCode}
              onChangeText={setStateCode}
              placeholder="TX"
            />
          </View>
        </View>
        <Input
          label="Postal Code"
          value={postalCode}
          onChangeText={setPostalCode}
          keyboardType="number-pad"
          placeholder="78701"
        />

        <Text style={styles.sectionTitle}>Identity Document</Text>
        <View style={styles.toggleRow}>
          {ID_TYPES.map((doc) => (
            <TouchableOpacity
              key={doc.key}
              onPress={() => setIdType(doc.key)}
              style={[styles.chip, idType === doc.key && styles.chipActive]}
            >
              <Text
                style={[
                  styles.chipText,
                  idType === doc.key && styles.chipTextActive,
                ]}
              >
                {doc.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <Input
          label="ID / Document Number"
          value={idNumber}
          onChangeText={setIdNumber}
          autoCapitalize="characters"
          placeholder="DL-99482710"
        />

        <Button title="Save Profile" onPress={handleSave} />
      </Card>

      {profiles.map((p) => (
        <Card key={p.id} style={styles.savedCard}>
          <Text style={styles.savedTitle}>
            {p.fullName} ({p.partyType.toUpperCase()})
          </Text>
          <Text style={styles.savedMeta}>
            {p.phone} • {p.city} {p.state}
          </Text>
          <Text style={styles.savedMeta}>
            ID ({p.idType.replace('_', ' ')}): {p.idNumber}
          </Text>
        </Card>
      ))}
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
  toggleRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  chip: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  chipActive: {
    borderColor: colors.accent,
    backgroundColor: colors.accentMuted,
  },
  chipText: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: '700',
  },
  chipTextActive: {
    color: colors.accent,
  },
  card: {
    gap: spacing.md,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  flex1: {
    flex: 1,
  },
  savedCard: {
    gap: spacing.xs,
  },
  savedTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  savedMeta: {
    color: colors.textSecondary,
    fontSize: 13,
  },
});

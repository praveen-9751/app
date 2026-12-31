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

type SupportTab = 'chat' | 'tickets' | 'faqs';

interface ChatMessage {
  id: string;
  sender: 'customer' | 'agent';
  text: string;
  attachment?: string;
  time: string;
}

interface SupportTicket {
  id: string;
  subject: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  attachment?: string;
  status: 'OPEN' | 'RESOLVED';
}

const FAQS = [
  {
    q: 'How long does an RTO ownership transfer take?',
    a: 'Standard ownership transfers take 7–14 working days after Form 29/30 submission and RTO verification.',
  },
  {
    q: 'What if my uploaded RC or ID is flagged by OCR?',
    a: 'Re-upload a clear, well-lit scan in the Docs tab or message your assigned agent here with the file attached.',
  },
  {
    q: 'How do Razorpay refunds work?',
    a: 'Refunds can be requested directly from the Payments tab and settle within 5–7 business days.',
  },
];

export default function SupportScreen() {
  const [tab, setTab] = useState<SupportTab>('chat');

  // Chat state
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'agent',
      text: 'Hello! I am your assigned transfer agent. How can I help?',
      time: '10:00 AM',
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatAttachment, setChatAttachment] = useState<string | undefined>();

  // Tickets state
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketPriority, setTicketPriority] = useState<
    'LOW' | 'MEDIUM' | 'HIGH'
  >('MEDIUM');
  const [tickets, setTickets] = useState<SupportTicket[]>([]);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const sendMessage = () => {
    if (!chatInput.trim() && !chatAttachment) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        sender: 'customer',
        text: chatInput.trim() || 'Sent an attachment',
        attachment: chatAttachment,
        time: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
    ]);
    setChatInput('');
    setChatAttachment(undefined);
  };

  const createTicket = () => {
    if (!ticketSubject.trim()) return;
    setTickets((prev) => [
      {
        id: `TKT-${Math.floor(1000 + Math.random() * 9000)}`,
        subject: ticketSubject.trim(),
        priority: ticketPriority,
        attachment: 'transfer_doc.pdf',
        status: 'OPEN',
      },
      ...prev,
    ]);
    setTicketSubject('');
  };

  return (
    <RoleGuard allowedRoles={['customer', 'agent']}>
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.kicker}>HELP & DISPATCH</Text>
      <Text style={styles.title}>Support Center</Text>

      <View style={styles.tabRow}>
        {(['chat', 'tickets', 'faqs'] as SupportTab[]).map((t) => (
          <TouchableOpacity
            key={t}
            onPress={() => setTab(t)}
            style={[styles.tabChip, tab === t && styles.tabChipActive]}
          >
            <Text
              style={[styles.tabText, tab === t && styles.tabTextActive]}
            >
              {t.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {tab === 'chat' ? (
        <Card style={styles.card}>
          {messages.map((m) => (
            <View
              key={m.id}
              style={[
                styles.msgBubble,
                m.sender === 'customer' ? styles.msgCustomer : styles.msgAgent,
              ]}
            >
              <Text style={styles.msgSender}>
                {m.sender.toUpperCase()} • {m.time}
              </Text>
              <Text style={styles.msgText}>{m.text}</Text>
              {m.attachment ? (
                <Text style={styles.attachmentTag}>📎 {m.attachment}</Text>
              ) : null}
            </View>
          ))}

          <Input
            label="Message Agent"
            value={chatInput}
            onChangeText={setChatInput}
            placeholder="Type your message..."
          />

          <View style={styles.row}>
            <Button
              title={chatAttachment ? '📎 Attached' : 'Attach File'}
              variant="secondary"
              onPress={() =>
                setChatAttachment((prev) =>
                  prev ? undefined : 'RC_Document.pdf'
                )
              }
              style={styles.flex1}
            />
            <Button title="Send" onPress={sendMessage} style={styles.flex1} />
          </View>
        </Card>
      ) : null}

      {tab === 'tickets' ? (
        <View style={styles.sectionGap}>
          <Card style={styles.card}>
            <Input
              label="Ticket Subject"
              value={ticketSubject}
              onChangeText={setTicketSubject}
              placeholder="e.g. RTO slot reschedule issue"
            />
            <View style={styles.tabRow}>
              {(['LOW', 'MEDIUM', 'HIGH'] as const).map((p) => (
                <TouchableOpacity
                  key={p}
                  onPress={() => setTicketPriority(p)}
                  style={[
                    styles.tabChip,
                    ticketPriority === p && styles.tabChipActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.tabText,
                      ticketPriority === p && styles.tabTextActive,
                    ]}
                  >
                    {p}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <Button title="Create Support Ticket" onPress={createTicket} />
          </Card>

          {tickets.map((t) => (
            <Card key={t.id} style={styles.ticketCard}>
              <View style={styles.spaceBetween}>
                <Text style={styles.ticketId}>{t.id}</Text>
                <Text style={styles.ticketStatus}>{t.status}</Text>
              </View>
              <Text style={styles.ticketSubject}>{t.subject}</Text>
              <Text style={styles.ticketMeta}>
                Priority: {t.priority} • 📎 {t.attachment}
              </Text>
            </Card>
          ))}
        </View>
      ) : null}

      {tab === 'faqs' ? (
        <View style={styles.sectionGap}>
          {FAQS.map((f, idx) => (
            <Card
              key={f.q}
              style={styles.faqCard}
              onPress={() => setOpenFaq(openFaq === idx ? null : idx)}
            >
              <Text style={styles.faqQ}>{f.q}</Text>
              {openFaq === idx ? (
                <Text style={styles.faqA}>{f.a}</Text>
              ) : null}
            </Card>
          ))}
        </View>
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
  tabRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  tabChip: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  tabChipActive: {
    borderColor: colors.accent,
    backgroundColor: colors.accentMuted,
  },
  tabText: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  tabTextActive: {
    color: colors.accent,
  },
  card: {
    gap: spacing.md,
  },
  msgBubble: {
    padding: spacing.sm + 2,
    borderRadius: radius.md,
    gap: 2,
  },
  msgCustomer: {
    backgroundColor: colors.accentMuted,
    alignSelf: 'flex-end',
    maxWidth: '85%',
  },
  msgAgent: {
    backgroundColor: colors.surfaceElevated,
    alignSelf: 'flex-start',
    maxWidth: '85%',
  },
  msgSender: {
    color: colors.textSecondary,
    fontSize: 10,
    fontWeight: '700',
  },
  msgText: {
    color: colors.textPrimary,
    fontSize: 14,
  },
  attachmentTag: {
    color: colors.info,
    fontSize: 12,
    marginTop: 2,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  flex1: {
    flex: 1,
  },
  sectionGap: {
    gap: spacing.md,
  },
  ticketCard: {
    gap: spacing.xs,
  },
  spaceBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ticketId: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '800',
  },
  ticketStatus: {
    color: colors.success,
    fontSize: 11,
    fontWeight: '700',
  },
  ticketSubject: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  ticketMeta: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  faqCard: {
    gap: spacing.xs,
  },
  faqQ: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  faqA: {
    color: colors.textSecondary,
    fontSize: 13,
    lineHeight: 19,
  },
});

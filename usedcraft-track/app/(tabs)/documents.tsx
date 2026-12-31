import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  Platform,
} from 'react-native';
import { colors, radius, spacing } from '@/theme/tokens';
import { Card } from '@/components/Card';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import { DocumentCategory, VaultDocument } from '@/types/document';
import { extractDocumentWithOcr, OcrResult } from '@/services/ocrService';

const CATEGORIES: Array<{ key: DocumentCategory; label: string }> = [
  { key: 'rc', label: 'RC' },
  { key: 'insurance', label: 'Insurance' },
  { key: 'id_proof', label: 'ID' },
  { key: 'address_proof', label: 'Address' },
  { key: 'transfer_doc', label: 'Transfer' },
];

const INITIAL_DOCS: VaultDocument[] = [];

export default function DocumentsScreen() {
  const [filter, setFilter] = useState<'all' | DocumentCategory>('all');
  const [uploadCategory, setUploadCategory] = useState<DocumentCategory>('rc');
  const [docTitle, setDocTitle] = useState('');
  const [selectedFile, setSelectedFile] = useState<{
    name: string;
    sizeLabel: string;
  } | null>(null);
  const [docs, setDocs] = useState<VaultDocument[]>(INITIAL_DOCS);
  const [previewDoc, setPreviewDoc] = useState<VaultDocument | null>(null);
  const [downloadNotice, setDownloadNotice] = useState('');
  const [ocrMap, setOcrMap] = useState<Record<string, OcrResult>>({});

  const visibleDocs =
    filter === 'all' ? docs : docs.filter((d) => d.category === filter);

  const handlePickFile = () => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.pdf,image/*';
      input.onchange = () => {
        const file = input.files?.[0];
        if (!file) return;
        const kb = Math.max(1, Math.round(file.size / 1024));
        const sizeLabel = kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`;
        setSelectedFile({ name: file.name, sizeLabel });
        if (!docTitle.trim()) {
          setDocTitle(file.name.replace(/\.[^.]+$/, ''));
        }
      };
      input.click();
    } else {
      setSelectedFile({
        name: `${uploadCategory}_${Date.now()}.pdf`,
        sizeLabel: '950 KB',
      });
    }
  };

  const handleUpload = async () => {
    if (!docTitle.trim() && !selectedFile) return;
    const finalTitle = docTitle.trim() || selectedFile?.name || 'Document';
    const next: VaultDocument = {
      id: `doc-${Date.now()}`,
      category: uploadCategory,
      title: finalTitle,
      fileName: selectedFile?.name || `${uploadCategory}_${Date.now()}.pdf`,
      sizeLabel: selectedFile?.sizeLabel || '950 KB',
      encrypted: true,
      uploadedAt: 'Just now',
    };
    setDocs((prev) => [next, ...prev]);
    setDocTitle('');
    setSelectedFile(null);
    const result = await extractDocumentWithOcr(next.title, next.fileName);
    setOcrMap((prev) => ({ ...prev, [next.id]: result }));
  };

  const handleRunOcr = async (doc: VaultDocument) => {
    const result = await extractDocumentWithOcr(doc.title, doc.fileName);
    setOcrMap((prev) => ({ ...prev, [doc.id]: result }));
  };

  const handleDownload = (doc: VaultDocument) => {
    setDownloadNotice(`Downloaded encrypted copy: ${doc.fileName}`);
    setTimeout(() => setDownloadNotice(''), 3000);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.kicker}>ENCRYPTED VAULT</Text>
      <Text style={styles.title}>Documents</Text>

      <Card style={styles.card}>
        <Text style={styles.sectionTitle}>Secure Upload</Text>
        <Input
          label="Document Title"
          value={docTitle}
          onChangeText={setDocTitle}
          placeholder="e.g. Seller Address Proof"
        />
        <Button
          title={selectedFile ? `File: ${selectedFile.name}` : 'Choose File (PDF / Image)'}
          variant="secondary"
          onPress={handlePickFile}
        />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.chipRow}>
            {CATEGORIES.map((c) => (
              <TouchableOpacity
                key={c.key}
                onPress={() => setUploadCategory(c.key)}
                style={[
                  styles.chip,
                  uploadCategory === c.key && styles.chipActive,
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    uploadCategory === c.key && styles.chipTextActive,
                  ]}
                >
                  {c.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
        <Button title="Upload Encrypted Document" onPress={handleUpload} />
      </Card>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.chipRow}>
          <TouchableOpacity
            onPress={() => setFilter('all')}
            style={[styles.chip, filter === 'all' && styles.chipActive]}
          >
            <Text
              style={[
                styles.chipText,
                filter === 'all' && styles.chipTextActive,
              ]}
            >
              All
            </Text>
          </TouchableOpacity>
          {CATEGORIES.map((c) => (
            <TouchableOpacity
              key={c.key}
              onPress={() => setFilter(c.key)}
              style={[styles.chip, filter === c.key && styles.chipActive]}
            >
              <Text
                style={[
                  styles.chipText,
                  filter === c.key && styles.chipTextActive,
                ]}
              >
                {c.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {downloadNotice ? (
        <Text style={styles.notice}>{downloadNotice}</Text>
      ) : null}

      {visibleDocs.map((doc) => (
        <Card key={doc.id} style={styles.docCard}>
          <Text style={styles.docCategory}>
            {doc.category.replace('_', ' ').toUpperCase()} • AES-256
          </Text>
          <Text style={styles.docTitle}>{doc.title}</Text>
          <Text style={styles.docMeta}>
            {doc.fileName} • {doc.sizeLabel} • {doc.uploadedAt}
          </Text>
          {ocrMap[doc.id] ? (
            <View style={styles.ocrBox}>
              <Text
                style={[
                  styles.ocrStatus,
                  ocrMap[doc.id].status !== 'verified' && styles.ocrFlagged,
                ]}
              >
                OCR: {ocrMap[doc.id].status.toUpperCase()} (
                {ocrMap[doc.id].confidence}%)
              </Text>
              {ocrMap[doc.id].extractedRc ? (
                <Text style={styles.docMeta}>
                  Extracted RC: {ocrMap[doc.id].extractedRc} • Holder:{' '}
                  {ocrMap[doc.id].extractedName}
                </Text>
              ) : null}
              {ocrMap[doc.id].flagReason ? (
                <Text style={styles.flagText}>
                  {ocrMap[doc.id].flagReason}
                </Text>
              ) : null}
            </View>
          ) : null}
          <View style={styles.docActions}>
            <Button
              title="OCR"
              variant="secondary"
              onPress={() => handleRunOcr(doc)}
              style={styles.actionBtn}
            />
            <Button
              title="Preview"
              variant="secondary"
              onPress={() => setPreviewDoc(doc)}
              style={styles.actionBtn}
            />
            <Button
              title="Download"
              onPress={() => handleDownload(doc)}
              style={styles.actionBtn}
            />
          </View>
        </Card>
      ))}

      <Modal visible={!!previewDoc} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <Card style={styles.modalCard}>
            <Text style={styles.docCategory}>SECURE PREVIEW</Text>
            <Text style={styles.docTitle}>{previewDoc?.title}</Text>
            <Text style={styles.docMeta}>
              File: {previewDoc?.fileName} ({previewDoc?.sizeLabel})
            </Text>
            <Text style={styles.previewBox}>
              [ Encrypted Document Preview Ready ]
            </Text>
            <Button title="Close Preview" onPress={() => setPreviewDoc(null)} />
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
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 16,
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
  notice: {
    color: colors.success,
    fontSize: 13,
    fontWeight: '600',
  },
  docCard: {
    gap: spacing.xs,
  },
  docCategory: {
    color: colors.accent,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  docTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  docMeta: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  docActions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  actionBtn: {
    flex: 1,
    height: 40,
    paddingHorizontal: spacing.xs,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  modalCard: {
    gap: spacing.md,
  },
  previewBox: {
    color: colors.textSecondary,
    backgroundColor: colors.surfaceElevated,
    padding: spacing.lg,
    borderRadius: radius.md,
    textAlign: 'center',
  },
  ocrBox: {
    marginTop: spacing.xs,
    padding: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceElevated,
    gap: 2,
  },
  ocrStatus: {
    color: colors.success,
    fontSize: 12,
    fontWeight: '700',
  },
  ocrFlagged: {
    color: colors.danger,
  },
  flagText: {
    color: colors.accent,
    fontSize: 12,
    marginTop: 2,
  },
});

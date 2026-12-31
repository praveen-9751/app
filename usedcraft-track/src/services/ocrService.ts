export type OcrReviewStatus = 'verified' | 'unreadable' | 'mismatch';

export interface OcrResult {
  status: OcrReviewStatus;
  confidence: number;
  extractedRc?: string;
  extractedName?: string;
  flagReason?: string;
}

export async function extractDocumentWithOcr(
  title: string,
  fileName: string,
  expectedRc?: string
): Promise<OcrResult> {
  await new Promise((r) => setTimeout(r, 350));

  const lower = `${title} ${fileName}`.toLowerCase();

  if (lower.includes('blur') || lower.includes('unreadable') || lower.includes('scan_err')) {
    return {
      status: 'unreadable',
      confidence: 38,
      flagReason: 'Low OCR confidence (38%). File is blurry or unreadable — manual review required.',
    };
  }

  const extractedRc = 'KA-01-AB-1234';
  if (expectedRc && expectedRc.toUpperCase() !== extractedRc) {
    return {
      status: 'mismatch',
      confidence: 91,
      extractedRc,
      extractedName: 'Alex Mercer',
      flagReason: `RC mismatch: document shows ${extractedRc}, expected ${expectedRc.toUpperCase()}.`,
    };
  }

  return {
    status: 'verified',
    confidence: 96,
    extractedRc,
    extractedName: 'Alex Mercer',
  };
}

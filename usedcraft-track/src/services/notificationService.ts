export type AlertChannel = 'in_app' | 'push' | 'sms' | 'email';

export type AlertCategory = 'documents' | 'payments' | 'appointments' | 'status';

export interface AlertRecord {
  id: string;
  category: AlertCategory;
  title: string;
  message: string;
  channels: AlertChannel[];
  sentAt: string;
}

export async function sendMultiChannelAlert(params: {
  category: AlertCategory;
  title: string;
  message: string;
  channels: AlertChannel[];
}): Promise<AlertRecord> {
  await new Promise((r) => setTimeout(r, 200));
  return {
    id: `alt-${Date.now()}`,
    category: params.category,
    title: params.title,
    message: params.message,
    channels: params.channels,
    sentAt: new Date().toLocaleTimeString(),
  };
}

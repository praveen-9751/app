export type PaymentStatus = 'paid' | 'refunded' | 'failed';

export interface PaymentTransaction {
  id: string;
  applicationId: string;
  serviceName: string;
  amountInr: number;
  razorpayOrderId: string;
  razorpayPaymentId: string;
  receiptNumber: string;
  refundId?: string;
  status: PaymentStatus;
  createdAt: string;
}

export async function initiateRazorpayPayment(params: {
  applicationId: string;
  serviceName: string;
  amountInr: number;
}): Promise<PaymentTransaction> {
  await new Promise((r) => setTimeout(r, 400));
  const suffix = Math.floor(100000 + Math.random() * 900000);
  return {
    id: `txn-${Date.now()}`,
    applicationId: params.applicationId,
    serviceName: params.serviceName,
    amountInr: params.amountInr,
    razorpayOrderId: `order_UC${suffix}`,
    razorpayPaymentId: `pay_RZP${suffix}`,
    receiptNumber: `RCPT-${new Date().getFullYear()}-${suffix}`,
    status: 'paid',
    createdAt: new Date().toLocaleString(),
  };
}

export async function requestRazorpayRefund(
  paymentId: string
): Promise<{ refundId: string }> {
  await new Promise((r) => setTimeout(r, 350));
  const suffix = Math.floor(100000 + Math.random() * 900000);
  return {
    refundId: `rfnd_${paymentId.slice(-4)}${suffix}`,
  };
}

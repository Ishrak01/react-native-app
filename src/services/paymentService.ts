import { delay } from '@/lib/delay';
import type { PaymentMethodId, PaymentStatus } from '@/types/order';

export async function processDemoPayment(method: PaymentMethodId): Promise<PaymentStatus> {
  await delay(650);
  return method === 'whatsapp' ? 'pending' : 'paid';
}

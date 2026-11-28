import { Linking } from 'react-native';
import { APP_CONFIG } from '@/constants/config';

interface WhatsAppOrderInput {
  orderId: string;
  items: { title: string; quantity: number; lineTotal: string }[];
  subtotal: string;
  shipping: string;
  total: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: string;
  note?: string;
}

export function buildOrderMessage(input: WhatsAppOrderInput): string {
  const lines = [
    `New order - ${APP_CONFIG.name}`,
    `Order: ${input.orderId}`,
    `Payment: ${input.paymentMethod}`,
    '',
    'Items:',
    ...input.items.map(
      (item, index) =>
        `${index + 1}. ${item.title} x${item.quantity} - ${item.lineTotal}`,
    ),
    '',
    `Subtotal: ${input.subtotal}`,
    `Shipping: ${input.shipping}`,
    `Total: ${input.total}`,
    '',
    `Customer: ${input.customerName}`,
    `Phone: ${input.phone}`,
    `Address: ${input.address}`,
  ];

  if (input.note?.trim()) {
    lines.push(`Note: ${input.note.trim()}`);
  }

  lines.push('', `Sent from the ${APP_CONFIG.name} app`);

  return lines.join('\n');
}

export async function openWhatsApp(message: string): Promise<boolean> {
  const url = `https://wa.me/${APP_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  try {
    await Linking.openURL(url);
    return true;
  } catch {
    return false;
  }
}

export async function openSupportChat(message = 'Hi GlobeCart team, I need help with an order.'): Promise<boolean> {
  return openWhatsApp(message);
}

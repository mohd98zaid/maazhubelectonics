import {
  formatINR,
  isDemoMode,
  SELLER_WHATSAPP,
  siteConfig,
} from '@/lib/site';
import type { Order, Product } from '@/types/store';

const MAX_WHATSAPP_CHARS = 1500;

export interface WhatsAppOpenResult {
  url: string;
  opened: boolean;
  demoMode: boolean;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SELLER_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export function openWhatsAppMessage(message: string): WhatsAppOpenResult {
  const url = buildWhatsAppUrl(message);
  if (isDemoMode || typeof window === 'undefined') {
    return { url, opened: false, demoMode: isDemoMode };
  }
  const popup = window.open(url, '_blank', 'noopener,noreferrer');
  return { url, opened: Boolean(popup), demoMode: false };
}

/**
 * Builds the formatted MaazHub WhatsApp order message, keeping it under ~1500
 * characters while always preserving customer details, order ID, and total.
 */
export function buildOrderWhatsAppMessage(order: Order): string {
  const headerLines = [
    `New Order from ${siteConfig.name} website`,
    `Order ID: ${order.orderId}`,
    `Name: ${order.customerName}`,
    `Phone: ${order.phone}`,
    `City: ${order.city}`,
    `Address: ${order.fullAddress}`,
    'Items:',
  ];

  const footerLines = [
    `Total: INR ${formatINR(order.total)}`,
    `Note: ${order.note && order.note.trim().length > 0 ? order.note.trim() : 'None'}`,
    `Website: ${siteConfig.domain}`,
  ];

  const itemLines = order.items.map(
    (item, index) =>
      `${index + 1}. ${item.name} x ${item.quantity} = ${formatINR(item.price * item.quantity)}`,
  );

  const fullMessage = [...headerLines, ...itemLines, ...footerLines].join('\n');
  if (fullMessage.length <= MAX_WHATSAPP_CHARS) {
    return fullMessage;
  }

  // Shorten item lines cleanly while always keeping Order ID and Total
  const keptLines: string[] = [];
  const baseLength = [...headerLines, ...footerLines].join('\n').length + 40;
  let runningLength = baseLength;

  for (let i = 0; i < itemLines.length; i += 1) {
    const candidate = itemLines[i];
    if (runningLength + candidate.length + 1 > MAX_WHATSAPP_CHARS) {
      const remainingCount = itemLines.length - i;
      keptLines.push(`...and ${remainingCount} more item(s)`);
      break;
    }
    keptLines.push(candidate);
    runningLength += candidate.length + 1;
  }

  return [...headerLines, ...keptLines, ...footerLines].join('\n');
}

export function openOrderWhatsApp(order: Order): WhatsAppOpenResult & {
  message: string;
} {
  const message = buildOrderWhatsAppMessage(order);
  const result = openWhatsAppMessage(message);
  return { ...result, message };
}

export function buildProductWhatsAppMessage(
  product: Product,
  quantity: number,
): string {
  const safeQty = Math.max(1, quantity);
  return [
    `Quick Order Inquiry from ${siteConfig.name} website`,
    `Product: ${product.name} (${product.brand})`,
    `Quantity: ${safeQty}`,
    `Unit Price: INR ${formatINR(product.price)}`,
    `Estimated Total: INR ${formatINR(product.price * safeQty)}`,
    `Availability: ${product.stockStatus}`,
    `Website: ${siteConfig.domain}`,
  ].join('\n');
}

export function openProductWhatsApp(product: Product, quantity = 1) {
  const message = buildProductWhatsAppMessage(product, quantity);
  return openWhatsAppMessage(message);
}

export function openGeneralWhatsApp(topic?: string) {
  const message = topic
    ? `Hi ${siteConfig.name} team, I have a question regarding ${topic} on ${siteConfig.domain}.`
    : `Hi ${siteConfig.name} team, I would like to ask about gear on ${siteConfig.domain}.`;
  return openWhatsAppMessage(message);
}

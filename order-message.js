export const createWhatsAppUrl = (number, message) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

export function createOrderMessage({ storeName, reference, customer, items, subtotal, delivery, total, paymentStatus, formatMoney }) {
  const orderLines = items.map(item => `• ${item.name} — ${item.variant} × ${item.quantity} — ${formatMoney(item.lineTotal)}`).join("\n");
  return `*${storeName}*\n*Order #${reference}*\n\nCustomer: ${customer.name}\nPhone: ${customer.phone}\nArea: ${customer.area}\nAddress: ${customer.address}\n\n*Order:*\n${orderLines}\n\nSubtotal: ${formatMoney(subtotal)}\nDelivery: ${delivery ? formatMoney(delivery) : "Free"}\n*Total: ${formatMoney(total)}*\n\nPayment Method: Easypaisa\nPayment Status: ${paymentStatus}\n\nPlease confirm my order.`;
}

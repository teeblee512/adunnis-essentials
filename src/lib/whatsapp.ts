import { BRAND } from "@/data/brand";
import { CartItem, CheckoutFormData, Product } from "@/types";
import { formatNaira } from "./format";

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  subtotal: number,
  customer: CheckoutFormData
): string {
  const itemLines = items
    .map((item, idx) => {
      const variants = [
        item.selectedSize ? `Size: ${item.selectedSize}` : null,
        item.selectedColor ? `Colour: ${item.selectedColor}` : null,
      ]
        .filter(Boolean)
        .join(" | ");

      const variantText = variants ? ` (${variants})` : "";
      const lineTotal = formatNaira(item.price * item.quantity);
      return `${idx + 1}. ${item.name}${variantText}\n   Qty: ${item.quantity} × ${formatNaira(item.price)} = ${lineTotal}`;
    })
    .join("\n");

  const lines = [
    `Hello Adunni's Essentials! ✨`,
    `I would like to place an order from your website:`,
    ``,
    `*ORDER SUMMARY*`,
    itemLines,
    ``,
    `*Subtotal:* ${formatNaira(subtotal)}`,
    `*Delivery Fee:* Awaiting confirmation based on location`,
    ``,
    `*CUSTOMER & DELIVERY DETAILS*`,
    `• Full Name: ${customer.fullName.trim()}`,
    `• Phone: ${customer.phone.trim()}`,
    customer.email.trim() ? `• Email: ${customer.email.trim()}` : null,
    `• State: ${customer.state}`,
    `• City / Area: ${customer.city.trim()}`,
    `• Delivery Address: ${customer.address.trim()}`,
    `• Nearest Landmark: ${customer.landmark.trim()}`,
    customer.instructions.trim()
      ? `• Delivery Instructions: ${customer.instructions.trim()}`
      : null,
    ``,
    `Please confirm availability and dispatch delivery fee for my location. Thank you!`,
  ].filter((line) => line !== null);

  return lines.join("\n");
}

export function buildWhatsAppOrderUrl(
  items: CartItem[],
  subtotal: number,
  customer: CheckoutFormData
): string {
  const message = buildWhatsAppOrderMessage(items, subtotal, customer);
  return `${BRAND.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function buildProductEnquiryUrl(
  product: Product,
  selectedSize?: string,
  selectedColor?: string
): string {
  const variants = [
    selectedSize ? `Size: ${selectedSize}` : null,
    selectedColor ? `Colour: ${selectedColor}` : null,
  ]
    .filter(Boolean)
    .join(", ");

  const message = [
    `Hello Adunni's Essentials! ✨`,
    `I'm interested in this product on your website:`,
    ``,
    `• Product: ${product.name}`,
    `• Price: ${formatNaira(product.price)}`,
    `• SKU: ${product.sku}`,
    variants ? `• Preference: ${variants}` : null,
    ``,
    `Could you please share more details or confirm availability?`,
  ]
    .filter(Boolean)
    .join("\n");

  return `${BRAND.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

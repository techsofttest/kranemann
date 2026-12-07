import { products } from "@/data/catalogue";
import { getProductMeta } from "@/data/products";
import { Product } from "@/types/catalogue";

export type OrderStatus = "Delivered" | "In Transit" | "Processing";

export type OrderLineItem = {
  product: Product;
  quantity: number;
  unitPrice: number;
};

export type Order = {
  id: string;
  date: string;
  deliveryDate: string;
  status: OrderStatus;
  items: OrderLineItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  shippingMethod: string;
  paymentMethod: string;
  shippingAddress: {
    company: string;
    contactName: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
};

const statuses: OrderStatus[] = ["In Transit", "Delivered", "Processing"];
const orderDates = [
  "Dec 05, 2026",
  "Dec 02, 2026",
  "Nov 27, 2026",
  "Nov 21, 2026",
  "Nov 15, 2026",
  "Nov 09, 2026",
  "Nov 02, 2026",
  "Oct 26, 2026",
  "Oct 18, 2026",
  "Oct 10, 2026",
];
const deliveryDates = [
  "Est. Dec 12, 2026",
  "Est. Dec 09, 2026",
  "Delivered Dec 03, 2026",
  "Delivered Nov 28, 2026",
  "Est. Dec 14, 2026",
  "Delivered Nov 16, 2026",
  "Delivered Nov 08, 2026",
  "Est. Dec 15, 2026",
  "Delivered Oct 25, 2026",
  "Delivered Oct 17, 2026",
];

function parseUnitPrice(product: Product): number {
  const raw = getProductMeta(product).price.replace(/[^0-9.]/g, "");
  return Number.parseFloat(raw) || 1250;
}

export const dummyOrders: Order[] = Array.from({ length: 10 }, (_, idx) => {
  const items: OrderLineItem[] = Array.from({ length: 6 }, (__, itemIdx) => {
    const product = products[(idx * 3 + itemIdx) % products.length];
    return {
      product,
      quantity: (itemIdx % 3) + 1,
      unitPrice: parseUnitPrice(product),
    };
  });

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const shippingFee = idx % 2 === 0 ? 150 : 350;

  return {
    id: `ORD-2026-${1050 - idx * 14}`,
    date: orderDates[idx],
    deliveryDate: deliveryDates[idx],
    status: statuses[idx % statuses.length],
    items,
    subtotal,
    shippingFee,
    total: subtotal + shippingFee,
    shippingMethod:
      shippingFee === 350
        ? "Expedited Dedicated Carrier"
        : "Standard Industrial Freight",
    paymentMethod: idx % 2 === 0 ? "Purchase Order" : "Wire Transfer",
    shippingAddress: {
      company: "AWC Industrial",
      contactName: "John Doe",
      address: "1420 Industrial Pkwy, Bay 4",
      city: "Houston, TX",
      postalCode: "77001",
      country: "United States",
    },
  };
});

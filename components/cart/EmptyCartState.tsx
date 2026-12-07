import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export default function EmptyCartState() {
  return (
    <section className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10">
      <div className="mx-auto max-w-lg rounded-sm bg-white p-10 text-center shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F4F2ED] text-[#E46A2A]">
          <ShoppingBag className="h-6 w-6" />
        </div>
        <h1 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#25282A]">
          Your shopping cart is empty
        </h1>
        <p className="mt-2 text-sm text-[#747773]">
          Browse our industrial cranes, hoists, and components to add items to
          your cart or RFQ list.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-[#E46A2A] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C95720]"
        >
          Browse Equipment
        </Link>
      </div>
    </section>
  );
}

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

type CheckoutStatusStateProps = {
  type: "success" | "empty";
};

export default function CheckoutStatusState({
  type,
}: CheckoutStatusStateProps) {
  if (type === "success") {
    return (
      <section className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-xl rounded-sm bg-white p-10 text-center shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h1 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#25282A]">
            Order & Technical RFQ Submitted
          </h1>
          <p className="mt-2 text-sm text-[#747773]">
            Thank you. Our engineering and logistics desk will review your
            equipment specifications and send a formal proforma invoice and
            freight schedule shortly.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-[#E46A2A] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C95720]"
          >
            Continue Browsing
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10">
      <div className="mx-auto max-w-lg rounded-sm bg-white p-10 text-center shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
        <h1 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#25282A]">
          No items selected for checkout
        </h1>
        <p className="mt-2 text-sm text-[#747773]">
          Return to your cart to select equipment before proceeding to checkout.
        </p>
        <Link
          href="/cart"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-[#E46A2A] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C95720]"
        >
          Back to Cart
        </Link>
      </div>
    </section>
  );
}

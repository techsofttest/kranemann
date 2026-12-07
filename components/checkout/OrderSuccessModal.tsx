"use client";

import { CheckCircle2, Package, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/Button";

type OrderSuccessModalProps = {
  isOpen: boolean;
};

export default function OrderSuccessModal({ isOpen }: OrderSuccessModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px] transition-opacity"
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div className="relative z-10 w-full max-w-lg rounded-sm bg-white p-8 text-center shadow-2xl">
        {/* Animated Success Icon */}
        <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/25" />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 shadow-xs">
            <CheckCircle2 className="h-9 w-9 animate-bounce" />
          </div>
        </div>

        <h2 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#25282A]">
          Order Placed Successfully!
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#747773]">
          Thank you for your order. Our engineering and logistics desk will
          confirm your proforma invoice and freight schedule shortly.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Button
            href="/profile?tab=orders"
            variant="secondary"
            color="dark"
            size="sm"
            icon={<Package className="h-4 w-4 shrink-0" />}
            iconPosition="left"
            className="w-full justify-center whitespace-nowrap"
          >
            View Orders
          </Button>
          <Button
            href="/products"
            variant="primary"
            color="orange"
            size="sm"
            icon={<ShoppingBag className="h-4 w-4 shrink-0" />}
            iconPosition="left"
            className="w-full justify-center whitespace-nowrap"
          >
            Continue Sourcing
          </Button>
        </div>
      </div>
    </div>
  );
}

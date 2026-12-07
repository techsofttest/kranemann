"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  CreditCard,
  FileText,
  Landmark,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useCartContext } from "@/context/CartContext";
import { getProductMeta } from "@/data/products";

type ShippingMethod = "standard" | "express";
type PaymentMethod = "po" | "wire" | "card";

export default function CheckoutView() {
  const { selectedItems, clearCart } = useCartContext();
  const [shippingMethod, setShippingMethod] =
    useState<ShippingMethod>("standard");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("po");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [form, setForm] = useState({
    company: "",
    contactName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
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

  if (selectedItems.length === 0) {
    return (
      <section className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-lg rounded-sm bg-white p-10 text-center shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#25282A]">
            No items selected for checkout
          </h1>
          <p className="mt-2 text-sm text-[#747773]">
            Return to your cart to select equipment before proceeding to
            checkout.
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

  const totalUnits = selectedItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <section className="mx-auto max-w-[1600px] px-6 pt-5 pb-14 lg:px-10">
      <h1 className="mb-5 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold tracking-tight text-[#25282A] sm:text-3xl">
        Checkout
      </h1>

      <form
        onSubmit={handleSubmit}
        className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start"
      >
        {/* Left Column: Shipping, Freight, Payment & Item Review */}
        <div className="min-w-0 space-y-5">
          {/* 1. Shipping & Delivery Address */}
          <div className="rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-[#25282A]">
              1. Shipping & Facility Address
            </h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#747773]">
                  Company / Facility Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.company}
                  onChange={(e) =>
                    setForm({ ...form, company: e.target.value })
                  }
                  className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#747773]">
                  Contact Person *
                </label>
                <input
                  type="text"
                  required
                  value={form.contactName}
                  onChange={(e) =>
                    setForm({ ...form, contactName: e.target.value })
                  }
                  className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#747773]">
                  Business Email *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#747773]">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#747773]">
                  Street Address / Loading Dock *
                </label>
                <input
                  type="text"
                  required
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                  className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#747773]">
                  City *
                </label>
                <input
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#747773]">
                  Postal Code *
                </label>
                <input
                  type="text"
                  required
                  value={form.postalCode}
                  onChange={(e) =>
                    setForm({ ...form, postalCode: e.target.value })
                  }
                  className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* 2. Freight & Shipping Method */}
          <div className="rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-[#25282A]">
              2. Freight & Delivery Method
            </h2>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label
                className={`flex cursor-pointer items-start gap-3 rounded-sm border p-4 transition-colors ${
                  shippingMethod === "standard"
                    ? "border-[#E46A2A] bg-[#E46A2A]/5"
                    : "border-[#E5E1D8] hover:border-[#747773]"
                }`}
              >
                <input
                  type="radio"
                  name="shipping"
                  checked={shippingMethod === "standard"}
                  onChange={() => setShippingMethod("standard")}
                  className="mt-1 accent-[#E46A2A]"
                />
                <div>
                  <p className="text-sm font-semibold text-[#25282A]">
                    Standard Industrial Freight
                  </p>
                  <p className="mt-0.5 text-xs text-[#747773]">
                    Palletized / crated LTL delivery (5–10 business days)
                  </p>
                </div>
              </label>

              <label
                className={`flex cursor-pointer items-start gap-3 rounded-sm border p-4 transition-colors ${
                  shippingMethod === "express"
                    ? "border-[#E46A2A] bg-[#E46A2A]/5"
                    : "border-[#E5E1D8] hover:border-[#747773]"
                }`}
              >
                <input
                  type="radio"
                  name="shipping"
                  checked={shippingMethod === "express"}
                  onChange={() => setShippingMethod("express")}
                  className="mt-1 accent-[#E46A2A]"
                />
                <div>
                  <p className="text-sm font-semibold text-[#25282A]">
                    Expedited Dedicated Carrier
                  </p>
                  <p className="mt-0.5 text-xs text-[#747773]">
                    Priority dispatch for urgent plant downtime (2–4 days)
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* 3. Payment Method */}
          <div className="rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-[#25282A]">
              3. Payment & Settlement Method
            </h2>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <label
                className={`flex cursor-pointer items-center gap-2.5 rounded-sm border p-3.5 text-xs font-semibold transition-colors ${
                  paymentMethod === "po"
                    ? "border-[#E46A2A] bg-[#E46A2A]/5 text-[#25282A]"
                    : "border-[#E5E1D8] text-[#747773] hover:border-[#747773]"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "po"}
                  onChange={() => setPaymentMethod("po")}
                  className="accent-[#E46A2A]"
                />
                <FileText className="h-4 w-4 text-[#E46A2A]" />
                <span>Purchase Order</span>
              </label>

              <label
                className={`flex cursor-pointer items-center gap-2.5 rounded-sm border p-3.5 text-xs font-semibold transition-colors ${
                  paymentMethod === "wire"
                    ? "border-[#E46A2A] bg-[#E46A2A]/5 text-[#25282A]"
                    : "border-[#E5E1D8] text-[#747773] hover:border-[#747773]"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "wire"}
                  onChange={() => setPaymentMethod("wire")}
                  className="accent-[#E46A2A]"
                />
                <Landmark className="h-4 w-4 text-[#E46A2A]" />
                <span>Wire Transfer</span>
              </label>

              <label
                className={`flex cursor-pointer items-center gap-2.5 rounded-sm border p-3.5 text-xs font-semibold transition-colors ${
                  paymentMethod === "card"
                    ? "border-[#E46A2A] bg-[#E46A2A]/5 text-[#25282A]"
                    : "border-[#E5E1D8] text-[#747773] hover:border-[#747773]"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                  className="accent-[#E46A2A]"
                />
                <CreditCard className="h-4 w-4 text-[#E46A2A]" />
                <span>Corporate Card</span>
              </label>
            </div>
          </div>

          {/* 4. Order Items Review */}
          <div className="rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-[#25282A]">
              4. Review Equipment ({selectedItems.length})
            </h2>

            <div className="mt-4 divide-y divide-[#E5E1D8]">
              {selectedItems.map(({ product, quantity }) => {
                const meta = getProductMeta(product);
                return (
                  <div
                    key={product.id}
                    className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-14 w-16 rounded-xs bg-[#EAE8E2] object-cover"
                      />
                      <div>
                        <p className="text-xs font-semibold text-[#E46A2A]">
                          {product.code}
                        </p>
                        <p className="line-clamp-1 text-sm font-medium text-[#25282A]">
                          {meta.fullName}
                        </p>
                        <p className="text-xs text-[#747773]">
                          Qty: {quantity} • {product.capacity}
                        </p>
                      </div>
                    </div>

                    <p className="shrink-0 text-sm font-bold text-[#25282A]">
                      {meta.price}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Order Summary */}
        <aside className="min-w-0 rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)] lg:sticky lg:top-36">
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#25282A]">
            Order Summary
          </h2>

          <div className="mt-4 space-y-2.5 border-b border-[#E5E1D8] pb-4 text-sm">
            <div className="flex justify-between text-[#747773]">
              <span>Equipment ({totalUnits} units)</span>
              <span className="font-medium text-[#25282A]">
                {selectedItems.length} line{selectedItems.length === 1 ? "" : "s"}
              </span>
            </div>
            <div className="flex justify-between text-[#747773]">
              <span>Freight method</span>
              <span className="font-medium text-[#25282A]">
                {shippingMethod === "standard"
                  ? "Standard Freight"
                  : "Expedited Carrier"}
              </span>
            </div>
            <div className="flex justify-between text-[#747773]">
              <span>Settlement</span>
              <span className="font-medium uppercase text-[#25282A]">
                {paymentMethod}
              </span>
            </div>
          </div>

          <div className="py-5">
            <button
              type="submit"
              className="flex w-full items-center justify-center rounded-full bg-[#E46A2A] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#C95720]"
            >
              Place Order
            </button>
          </div>

          <div className="space-y-2.5 border-t border-[#E5E1D8] pt-4 text-xs text-[#747773]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#E46A2A]" />
              <span>Kranemann Trade & Engineering Assurance</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 shrink-0 text-[#E46A2A]" />
              <span>Insured industrial freight & tracking</span>
            </div>
          </div>
        </aside>
      </form>
    </section>
  );
}

"use client";

import { useCartContext } from "@/context/CartContext";
import { getProductMeta } from "@/data/products";
import EmptyCartState from "@/components/cart/EmptyCartState";
import CartItemRow from "@/components/cart/CartItemRow";
import CartOrderSummary from "@/components/cart/CartOrderSummary";

export default function CartView() {
  const {
    items,
    selectedItems,
    updateQuantity,
    removeFromCart,
    toggleSelectItem,
    toggleSelectAll,
  } = useCartContext();

  if (items.length === 0) {
    return <EmptyCartState />;
  }

  const allSelected = items.every((item) => item.selected);
  const selectedQuantity = selectedItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  const totalPrice = selectedItems.reduce((sum, item) => {
    const raw = getProductMeta(item.product).price.replace(/[^0-9.]/g, "");
    const unitPrice = Number.parseFloat(raw) || 0;
    return sum + unitPrice * item.quantity;
  }, 0);

  return (
    <section className="mx-auto max-w-[1600px] px-6 pt-5 pb-14 lg:px-10">
      <h1 className="mb-5 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold tracking-tight text-[#25282A] sm:text-3xl">
        Shopping Cart ({items.length})
      </h1>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        {/* Left Column: Select All + Grouped Supplier Items */}
        <div className="min-w-0 space-y-4">
          <div className="flex items-center justify-between rounded-sm bg-white px-5 py-3.5 shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
            <label className="flex items-center gap-3 text-sm font-medium text-[#25282A]">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={(e) => toggleSelectAll(e.target.checked)}
                className="h-4 w-4 rounded-xs accent-[#E46A2A]"
              />
              <span>Select all ({items.length})</span>
            </label>

            <span className="text-xs text-[#747773]">
              {selectedItems.length} item{selectedItems.length === 1 ? "" : "s"}{" "}
              selected
            </span>
          </div>

          <div className="rounded-sm bg-white shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
            {/* <div className="flex items-center justify-between border-b border-[#E5E1D8] px-5 py-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#25282A]">
                Kranemann Industrial Supply
              </span>
              <span className="text-xs text-[#747773]">
                Verified OEM Equipment
              </span>
            </div> */}

            <div className="divide-y divide-[#E5E1D8]">
              {items.map((item) => (
                <CartItemRow
                  key={item.product.id}
                  item={item}
                  onToggleSelect={toggleSelectItem}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeFromCart}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Order Summary */}
        <CartOrderSummary
          selectedCount={selectedItems.length}
          selectedQuantity={selectedQuantity}
          totalPrice={totalPrice}
        />
      </div>
    </section>
  );
}

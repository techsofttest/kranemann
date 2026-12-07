import Breadcrumb from "@/components/ui/Breadcrumb";
import CartView from "@/components/cart/CartView";

export default function CartPage() {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Shopping Cart" },
        ]}
      />

      <CartView />
    </main>
  );
}

import Breadcrumb from "@/components/ui/Breadcrumb";
import CheckoutView from "@/components/checkout/CheckoutView";

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Cart", href: "/cart" },
          { label: "Checkout" },
        ]}
      />

      <CheckoutView />
    </main>
  );
}

import { Suspense } from "react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ProductsListingView from "@/components/products/listing/ProductsListingView";
import { products } from "@/data/catalogue";

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Products" },
        ]}
      />

      <Suspense fallback={<div className="min-h-screen bg-[#F4F2ED]" />}>
        <ProductsListingView products={products} />
      </Suspense>
    </main>
  );
}

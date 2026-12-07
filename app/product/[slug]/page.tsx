import { Suspense } from "react";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ProductDetailView from "@/components/products/detail/ProductDetailView";
import RelatedProductsCarousel from "@/components/products/detail/RelatedProductsCarousel";
import { products } from "@/data/catalogue";
import { toCategorySlug, toProductSlug } from "@/types/catalogue";

export function generateStaticParams() {
  return products.map((product) => ({
    slug: toProductSlug(product),
  }));
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const product = products.find((item) => toProductSlug(item) === slug);

  if (!product) {
    notFound();
  }

  const categorySlug = toCategorySlug(product.category);
  const relatedProducts = products.filter(
    (item) => item.category === product.category && item.id !== product.id
  );

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: product.category, href: `/products/${categorySlug}` },
          { label: product.name },
        ]}
      />

      <ProductDetailView product={product} />

      <RelatedProductsCarousel products={relatedProducts} />
    </>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="min-h-screen bg-white text-[#25282A]">
      <Suspense fallback={<div className="min-h-screen bg-white" />}>
        <ProductDetailContent params={params} />
      </Suspense>
    </main>
  );
}

import { Suspense } from "react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { categoryCards } from "@/data/categories";
import CategoryProductsView from "@/components/products/category/CategoryProductsView";
import { products } from "@/data/catalogue";
import { toCategorySlug } from "@/types/catalogue";

export function generateStaticParams() {
  return categoryCards.map((card) => ({
    slug: toCategorySlug(card.title),
  }));
}

async function CategoryProductsContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const matchedCategory = categoryCards.find(
    (card) => toCategorySlug(card.title) === slug
  );

  const categoryProducts =
    !matchedCategory || matchedCategory.matchingCategory === "All products"
      ? products
      : products.filter(
          (product) => product.category === matchedCategory.matchingCategory
        );

  const pageTitle = matchedCategory?.title ?? "Products";

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: pageTitle },
        ]}
      />

      <CategoryProductsView
        pageTitle={pageTitle}
        categoryProducts={categoryProducts}
      />
    </>
  );
}

export default function CategoryProductsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Suspense fallback={<div className="min-h-screen bg-[#F4F2ED]" />}>
        <CategoryProductsContent params={params} />
      </Suspense>
    </main>
  );
}

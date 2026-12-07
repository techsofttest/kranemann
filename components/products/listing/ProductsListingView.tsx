"use client";

import { useState } from "react";
import CategorySection from "@/components/home/CategorySection";
import ProductCatalogueSection from "@/components/home/ProductCatalogueSection";
import { Product } from "@/types/catalogue";
import { useSearchContext } from "@/context/SearchContext";

type ProductsListingViewProps = {
  products: Product[];
};

export default function ProductsListingView({
  products,
}: ProductsListingViewProps) {
  const { activeCategory, setActiveCategory, setSearchQuery } =
    useSearchContext();
  const [compareProducts, setCompareProducts] = useState<number[]>([]);

  const toggleCompare = (id: number) => {
    setCompareProducts((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : current.length < 3
          ? [...current, id]
          : current
    );
  };

  return (
    <>
      <CategorySection
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      <ProductCatalogueSection
        title="Most selling products."
        filteredProducts={products}
        compareProducts={compareProducts}
        onToggleCompare={toggleCompare}
        onClearCompare={() => setCompareProducts([])}
        onClearSearch={() => {
          setSearchQuery("");
          setActiveCategory("All products");
        }}
      />
    </>
  );
}

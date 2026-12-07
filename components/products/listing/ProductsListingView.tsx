"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import CategorySection from "@/components/home/CategorySection";
import ProductCatalogueSection from "@/components/home/ProductCatalogueSection";
import { Product } from "@/types/catalogue";
import { useSearchContext } from "@/context/SearchContext";
import BrandsSection from "@/components/home/BrandsSection";


type ProductsListingViewProps = {
  products: Product[];
};

export default function ProductsListingView({
  products,
}: ProductsListingViewProps) {
  const { activeCategory, setActiveCategory, setSearchQuery } =
    useSearchContext();
  const searchParams = useSearchParams();
  const [compareProducts, setCompareProducts] = useState<number[]>([]);
  const [showAllBrands, setShowAllBrands] = useState(
    searchParams.get("brands") === "all"
  );

  useEffect(() => {
    if (searchParams.get("brands") === "all") {
      setShowAllBrands(true);
    }
  }, [searchParams]);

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
        compact
      />

      <BrandsSection
        showAllBrands={showAllBrands}
        onViewAll={() => setShowAllBrands(true)}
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

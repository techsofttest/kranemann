"use client";

import { useMemo, useState } from "react";
import CategoryProductGrid from "@/components/products/category/CategoryProductGrid";
import ProductFilterSidebar, {
  FilterOption,
  SelectedFilters,
} from "@/components/products/category/ProductFilterSidebar";
import { Product } from "@/types/catalogue";
import { useSearchContext } from "@/context/SearchContext";

function buildOptions(
  items: Product[],
  getter: (p: Product) => string
): FilterOption[] {
  const counts = new Map<string, number>();
  for (const item of items) {
    const val = getter(item);
    counts.set(val, (counts.get(val) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => a.value.localeCompare(b.value));
}

const emptyFilters: SelectedFilters = {
  availability: [],
  capacity: [],
  application: [],
  lift: [],
};

type CategoryProductsViewProps = {
  pageTitle: string;
  categoryProducts: Product[];
};

export default function CategoryProductsView({
  pageTitle,
  categoryProducts,
}: CategoryProductsViewProps) {
  const { setActiveCategory, setSearchQuery } = useSearchContext();
  const [compareProducts, setCompareProducts] = useState<number[]>([]);
  const [selectedFilters, setSelectedFilters] =
    useState<SelectedFilters>(emptyFilters);

  const availabilityOptions = useMemo(
    () => buildOptions(categoryProducts, (p) => p.availability),
    [categoryProducts]
  );
  const capacityOptions = useMemo(
    () => buildOptions(categoryProducts, (p) => p.capacity),
    [categoryProducts]
  );
  const applicationOptions = useMemo(
    () => buildOptions(categoryProducts, (p) => p.application),
    [categoryProducts]
  );
  const liftOptions = useMemo(
    () => buildOptions(categoryProducts, (p) => p.lift),
    [categoryProducts]
  );

  const filteredProducts = useMemo(() => {
    return categoryProducts.filter((product) => {
      if (
        selectedFilters.availability.length > 0 &&
        !selectedFilters.availability.includes(product.availability)
      ) {
        return false;
      }
      if (
        selectedFilters.capacity.length > 0 &&
        !selectedFilters.capacity.includes(product.capacity)
      ) {
        return false;
      }
      if (
        selectedFilters.application.length > 0 &&
        !selectedFilters.application.includes(product.application)
      ) {
        return false;
      }
      if (
        selectedFilters.lift.length > 0 &&
        !selectedFilters.lift.includes(product.lift)
      ) {
        return false;
      }
      return true;
    });
  }, [categoryProducts, selectedFilters]);

  const handleToggleFilter = (
    group: keyof SelectedFilters,
    value: string
  ) => {
    setSelectedFilters((prev) => {
      const current = prev[group];
      const next = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];
      return { ...prev, [group]: next };
    });
  };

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
    <div className="mx-auto max-w-[1600px] px-6 pt-4 pb-10 lg:px-10 lg:pt-5 lg:pb-14">
      <div className="grid gap-8 lg:grid-cols-[260px_1fr] lg:items-start">
        <ProductFilterSidebar
          availabilityOptions={availabilityOptions}
          capacityOptions={capacityOptions}
          applicationOptions={applicationOptions}
          liftOptions={liftOptions}
          selected={selectedFilters}
          onToggleFilter={handleToggleFilter}
          onClearAll={() => setSelectedFilters(emptyFilters)}
        />

        <CategoryProductGrid
          title={pageTitle}
          filteredProducts={filteredProducts}
          compareProducts={compareProducts}
          onToggleCompare={toggleCompare}
          onClearCompare={() => setCompareProducts([])}
          onClearSearch={() => {
            setSelectedFilters(emptyFilters);
            setSearchQuery("");
            setActiveCategory("All products");
          }}
        />
      </div>
    </div>
  );
}

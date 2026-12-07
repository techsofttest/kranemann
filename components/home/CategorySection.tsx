"use client";

import Link from "next/link";
import { ProductCategory, toCategorySlug } from "@/types/catalogue";
import { categoryCards } from "@/data/categories";
import Reveal from "@/components/ui/Reveal";

type CategorySectionProps = {
  activeCategory?: ProductCategory;
  onSelectCategory?: (category: ProductCategory) => void;
  compact?: boolean;
};

export default function CategorySection({
  activeCategory,
  onSelectCategory,
  compact = false,
}: CategorySectionProps) {
  const handleClick = (cat: ProductCategory) => {
    if (onSelectCategory) {
      onSelectCategory(cat);
    }
    const target = document.getElementById("products");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className={`bg-[#F4F2ED] ${
        compact ? "pt-5 pb-12 lg:pt-6 lg:pb-16" : "py-12 lg:py-16"
      }`}
    >
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-8">
            <div className="max-w-3xl">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-medium tracking-tight text-[#25282A] sm:text-4xl lg:text-5xl">
                Explore equipment by family.
              </h2>
            </div>
            <span className="text-xs text-[#747773]">{categoryCards.length} equipment categories</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {categoryCards.map((item, index) => {
            const isSelected =
              activeCategory &&
              activeCategory === item.matchingCategory &&
              item.matchingCategory !== "All products";

            return (
              <Reveal key={item.title} delayMs={(index % 6) * 50} className="h-full">
                <Link
                  href={`/products/${toCategorySlug(item.title)}`}
                  onClick={() => {
                    if (onSelectCategory) {
                      onSelectCategory(item.matchingCategory);
                    }
                  }}
                  className={`group flex h-full w-full flex-col items-center justify-between p-4 text-center transition-all duration-300 ${isSelected
                    ? "bg-white text-[#25282A] shadow-md ring-2 ring-[#E46A2A]"
                    : "bg-white text-[#25282A] hover:-translate-y-1 hover:bg-white hover:shadow-md"
                    }`}
                >
                  <div className="flex h-28 w-full items-center justify-center overflow-hidden bg-white p-2 transition-colors group-hover:bg-white/60">
                    <img
                      src={encodeURI(item.image)}
                      alt={item.title}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  <span
                    className={`mt-3.5 line-clamp-2 text-xs font-medium uppercase tracking-tight sm:text-sm ${isSelected ? "text-[#E46A2A]" : "text-[#25282A] group-hover:text-[#E46A2A]"
                      }`}
                  >
                    {item.title}
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

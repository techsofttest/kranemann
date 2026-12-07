"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Product } from "@/types/catalogue";
import ProductCard from "@/components/ui/ProductCard";

type RelatedProductsCarouselProps = {
  products: Product[];
};

export default function RelatedProductsCarousel({
  products,
}: RelatedProductsCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  if (products.length === 0) return null;

  return (
    <section className=" bg-[#F4F2ED] py-14 lg:py-16">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            {/* <p className="text-xs font-semibold uppercase tracking-wider text-[#E46A2A]">
              More suggestions
            </p> */}
            <h2 className="mt-1 font-[family-name:var(--font-space-grotesk)] text-2xl font-medium tracking-tight text-[#25282A] sm:text-3xl">
              Related equipment in this category
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              aria-label="Previous suggestions"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#E5E1D8] bg-white text-[#25282A] transition-colors hover:border-[#E46A2A] hover:text-[#E46A2A] disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              disabled={!canScrollNext}
              aria-label="Next suggestions"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#E5E1D8] bg-white text-[#25282A] transition-colors hover:border-[#E46A2A] hover:text-[#E46A2A] disabled:opacity-40"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="-ml-3 flex">
            {products.map((item) => (
              <div
                key={item.id}
                className="min-w-0 shrink-0 basis-full pl-3 sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
              >
                <ProductCard product={item} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

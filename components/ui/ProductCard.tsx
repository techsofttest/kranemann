"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Loader2, ShoppingBag } from "lucide-react";
import { Product, toCategorySlug, toProductSlug } from "@/types/catalogue";
import { Button } from "@/components/ui/Button";
import { getProductMeta } from "@/data/products";
import { useCartContext } from "@/context/CartContext";

type ProductCardProps = {
  product: Product;
  selectedForCompare?: boolean;
  onToggleCompare?: (id: number) => void;
};

export default function ProductCard({ product }: ProductCardProps) {
  const meta = getProductMeta(product);
  const { addToCart, openDrawer } = useCartContext();
  const [cartStatus, setCartStatus] = useState<"idle" | "loading" | "added">(
    "idle"
  );
  const detailHref = `/product/${toProductSlug(product)}`;

  const handleAddToCart = () => {
    if (cartStatus !== "idle") return;
    setCartStatus("loading");
    setTimeout(() => {
      addToCart(product, 1);
      setCartStatus("added");
      openDrawer();
      setTimeout(() => setCartStatus("idle"), 1800);
    }, 450);
  };

  return (
    <article className="rounded-lg overflow-hidden bg-white group flex flex-col justify-between transition-all">
      <div>
        {/* Product Image with rounded corners matching the card design */}
        <Link href={detailHref} className="block relative aspect-[4/3] w-full overflow-hidden bg-[#EAE8E2]">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {/* Content Details */}
        <div className="mt-3 px-4 flex flex-col">
          {/* Category */}
          <div className="flex items-center text-xs">
            <span className="text-[11px] font-medium text-[#747773]">
              {product.category}
            </span>
          </div>

          {/* Lengthy Product Name (2-lines clamped with smooth ellipsis) - links to detailed page */}
          <h3 className="mt-1.5 line-clamp-2 text-sm font-medium leading-snug text-[#222222]/90">
            <Link
              href={detailHref}
              className="transition-colors hover:text-[#E46A2A] hover:underline"
            >
              {meta.fullName}
            </Link>
          </h3>

          {/* Price */}
          <div className="mt-2 text-lg font-bold tracking-tight text-[#111111]">
            {meta.price}
          </div>

          {/* Brand Name placed above Product Code */}
          <div className="mt-2 text-[10px] text-[#747773]">
            Brand: <span className="font-semibold text-[#25282A]">{meta.brand}</span>
          </div>

          {/* Product Code */}
          <div className="mt-0.5 text-[10px] text-[#747773]">
            Code: <span className="font-medium text-[#25282A]">{product.code}</span>
          </div>
        </div>
      </div>

      {/* Add To Cart Button */}
      <div className="my-4 mx-4">
        <Button
          variant="primary"
          color="orange"
          size="sm"
          icon={
            cartStatus === "loading" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : cartStatus === "added" ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <ShoppingBag className="h-3.5 w-3.5" />
            )
          }
          className="w-full"
          disabled={cartStatus === "loading"}
          onClick={handleAddToCart}
        >
          {cartStatus === "loading"
            ? "Adding..."
            : cartStatus === "added"
              ? "Added to Cart"
              : "Add to Cart"}
        </Button>
      </div>
    </article>
  );
}

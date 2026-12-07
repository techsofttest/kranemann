"use client";

import { useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Layers,
  MessageSquare,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Wrench,
} from "lucide-react";
import { Product } from "@/types/catalogue";
import { getProductMeta } from "@/data/products";
import { useCartContext } from "@/context/CartContext";

type ProductDetailViewProps = {
  product: Product;
};

type TabKey = "specs" | "overview" | "docs";

export default function ProductDetailView({ product }: ProductDetailViewProps) {
  const meta = getProductMeta(product);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<TabKey>("specs");
  const [addedToRfq, setAddedToRfq] = useState(false);

  const galleryImages = [product.image];
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const thumbStripRef = useRef<HTMLDivElement>(null);

  const handlePrevImage = () => {
    setActiveImageIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1
    );
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  const scrollThumbs = (direction: "left" | "right") => {
    if (!thumbStripRef.current) return;
    thumbStripRef.current.scrollBy({
      left: direction === "left" ? -160 : 160,
      behavior: "smooth",
    });
  };

  const { addToCart } = useCartContext();
  const handleAddRfq = () => {
    addToCart(product, quantity);
    setAddedToRfq(true);
    setTimeout(() => setAddedToRfq(false), 2500);
  };

  return (
    <section className="mx-auto max-w-[1600px] overflow-x-clip px-6 pt-4 pb-8 lg:px-10 lg:pt-5 lg:pb-10">
      {/* 3-Column Alibaba-Style B2B Layout */}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)_290px] xl:grid-cols-[420px_minmax(0,1fr)_320px] lg:items-start">
        {/* Left Column: Image Gallery */}
        <div className="min-w-0 rounded-sm bg-white p-4 shadow-[0_1px_6px_rgba(0,0,0,0.06)]  lg:sticky lg:top-36">
          <div
            className="group relative flex aspect-[4/3] cursor-zoom-in items-center justify-center overflow-hidden rounded-xs bg-[#EAE8E2]"
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
            onMouseMove={handleMouseMove}
          >
            <img
              src={galleryImages[activeImageIndex]}
              alt={meta.fullName}
              style={{
                transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
              }}
              className={`h-full w-full object-cover transition-transform duration-200 ease-out ${isZoomed ? "scale-[1.75]" : "scale-100"
                }`}
            />

            {/* Carousel Controllers (No Indicators) */}
            <button
              type="button"
              onClick={handlePrevImage}
              aria-label="Previous image"
              className="absolute left-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#25282A] shadow-sm transition-all hover:bg-[#E46A2A] hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNextImage}
              aria-label="Next image"
              className="absolute right-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#25282A] shadow-sm transition-all hover:bg-[#E46A2A] hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Horizontally Scrollable & Controllable Thumbnail Strip */}
          <div className="mt-4 flex items-center gap-2 border-t border-[#E5E1D8]/60 pt-4">
            <button
              type="button"
              onClick={() => scrollThumbs("left")}
              aria-label="Scroll thumbnails left"
              className="flex h-8 w-7 shrink-0 cursor-pointer items-center justify-center rounded-xs border border-[#E5E1D8] bg-white text-[#25282A] transition-colors hover:border-[#E46A2A] hover:text-[#E46A2A]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>

            <div
              ref={thumbStripRef}
              className="flex flex-1 items-center gap-2.5 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {galleryImages.map((imgSrc, idx) => (
                <button
                  key={`${imgSrc}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`h-14 w-14 shrink-0 overflow-hidden rounded-xs border-2 bg-white p-0.5 transition-colors ${activeImageIndex === idx
                      ? "border-[#E46A2A]"
                      : "border-[#E5E1D8] hover:border-[#747773]"
                    }`}
                >
                  <img
                    src={imgSrc}
                    alt={`${product.name} ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollThumbs("right")}
              aria-label="Scroll thumbnails right"
              className="flex h-8 w-7 shrink-0 cursor-pointer items-center justify-center rounded-xs border border-[#E5E1D8] bg-white text-[#25282A] transition-colors hover:border-[#E46A2A] hover:text-[#E46A2A]"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Center Column: Product Info, Key Attributes & Tabs */}
        <div className="min-w-0 space-y-4">
          <div className="rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E46A2A]">
              <span>{meta.brand}</span>
              <span className="text-[#E5E1D8]">•</span>
              <span className="text-[#747773]">{product.category}</span>
            </div>

            <h1 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold tracking-tight text-[#25282A] sm:text-2xl lg:text-3xl">
              {meta.fullName}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline gap-3 border-b border-[#E5E1D8] pb-4">
              <span className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#25282A] sm:text-3xl">
                {meta.price}
              </span>
              <span className="text-xs text-[#747773]">
                / unit (excl. custom span & rigging)
              </span>
            </div>

            {/* Configuration Pills */}
            <div className="mt-4 space-y-3 border-b border-[#E5E1D8] pb-5">
              <div>
                <p className="text-xs font-medium text-[#747773]">
                  Model Number:{" "}
                  <span className="font-semibold text-[#25282A]">
                    {product.code}
                  </span>
                </p>
                {/* <div className="mt-1.5 inline-flex rounded-xs border border-[#E46A2A] bg-[#E46A2A]/5 px-3 py-1 text-xs font-semibold text-[#E46A2A]">
                  {product.code}
                </div> */}
              </div>

              <div>
                <p className="text-xs font-medium text-[#747773]">
                  Rated Capacity:{" "}
                  <span className="font-semibold text-[#25282A]">
                    {product.capacity}
                  </span>
                </p>
                {/* <div className="mt-1.5 inline-flex rounded-xs border border-[#E5E1D8] bg-[#F4F2ED] px-3 py-1 text-xs font-medium text-[#25282A]">
                  {product.capacity}
                </div> */}
              </div>
            </div>

            {/* Key Attributes Grid */}
            <div className="mt-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#25282A]">
                Key Attributes
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-xs border border-[#E5E1D8] bg-[#E5E1D8] text-xs sm:grid-cols-3">
                <div className="bg-[#F4F2ED]/60 p-3">
                  <p className="text-[#747773]">Capacity</p>
                  <p className="mt-0.5 font-semibold text-[#25282A]">
                    {product.capacity}
                  </p>
                </div>
                <div className="bg-[#F4F2ED]/60 p-3">
                  <p className="text-[#747773]">Lift / Span</p>
                  <p className="mt-0.5 font-semibold text-[#25282A]">
                    {product.lift}
                  </p>
                </div>
                <div className="bg-[#F4F2ED]/60 p-3">
                  <p className="text-[#747773]">Application</p>
                  <p className="mt-0.5 font-semibold text-[#25282A]">
                    {product.application}
                  </p>
                </div>
                <div className="bg-[#F4F2ED]/60 p-3">
                  <p className="text-[#747773]">Brand</p>
                  <p className="mt-0.5 font-semibold text-[#25282A]">
                    {meta.brand}
                  </p>
                </div>
                <div className="bg-[#F4F2ED]/60 p-3">
                  <p className="text-[#747773]">Model Code</p>
                  <p className="mt-0.5 font-semibold text-[#25282A]">
                    {product.code}
                  </p>
                </div>
                <div className="bg-[#F4F2ED]/60 p-3">
                  <p className="text-[#747773]">Availability</p>
                  <p className="mt-0.5 font-semibold text-[#25282A]">
                    {product.availability}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabbed Details Section */}
          <div className="rounded-sm bg-white shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
            <div className="flex border-b border-[#E5E1D8]">
              <button
                type="button"
                onClick={() => setActiveTab("specs")}
                className={`flex items-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors ${activeTab === "specs"
                  ? "border-b-2 border-[#E46A2A] text-[#E46A2A]"
                  : "text-[#747773] hover:text-[#25282A]"
                  }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Attributes</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("overview")}
                className={`flex items-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors ${activeTab === "overview"
                  ? "border-b-2 border-[#E46A2A] text-[#E46A2A]"
                  : "text-[#747773] hover:text-[#25282A]"
                  }`}
              >
                <Clock className="h-3.5 w-3.5" />
                <span>Description</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("docs")}
                className={`flex items-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors ${activeTab === "docs"
                  ? "border-b-2 border-[#E46A2A] text-[#E46A2A]"
                  : "text-[#747773] hover:text-[#25282A]"
                  }`}
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Service & Docs</span>
              </button>
            </div>

            <div className="p-6">
              {activeTab === "specs" && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <tbody className="divide-y divide-[#E5E1D8]">
                      <tr>
                        <th className="w-44 py-2.5 font-medium text-[#747773]">
                          Brand / Manufacturer
                        </th>
                        <td className="py-2.5 font-medium text-[#25282A]">
                          {meta.brand}
                        </td>
                      </tr>
                      <tr>
                        <th className="py-2.5 font-medium text-[#747773]">
                          Model Code
                        </th>
                        <td className="py-2.5 font-medium text-[#25282A]">
                          {product.code}
                        </td>
                      </tr>
                      <tr>
                        <th className="py-2.5 font-medium text-[#747773]">
                          Equipment Category
                        </th>
                        <td className="py-2.5 font-medium text-[#25282A]">
                          {product.category}
                        </td>
                      </tr>
                      <tr>
                        <th className="py-2.5 font-medium text-[#747773]">
                          Rated Capacity
                        </th>
                        <td className="py-2.5 font-medium text-[#25282A]">
                          {product.capacity}
                        </td>
                      </tr>
                      <tr>
                        <th className="py-2.5 font-medium text-[#747773]">
                          Standard Lift / Span
                        </th>
                        <td className="py-2.5 font-medium text-[#25282A]">
                          {product.lift}
                        </td>
                      </tr>
                      <tr>
                        <th className="py-2.5 font-medium text-[#747773]">
                          Primary Application
                        </th>
                        <td className="py-2.5 font-medium text-[#25282A]">
                          {product.application}
                        </td>
                      </tr>
                      <tr>
                        <th className="py-2.5 font-medium text-[#747773]">
                          Availability
                        </th>
                        <td className="py-2.5 font-medium text-[#25282A]">
                          {product.availability}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === "overview" && (
                <div className="space-y-3 text-sm leading-7 text-[#25282A]">
                  <p>{product.description}</p>
                  <p className="text-[#747773]">
                    Engineered for demanding industrial environments, the{" "}
                    <strong className="text-[#25282A]">{product.name}</strong>{" "}
                    ({product.code}) delivers consistent lifting performance,
                    low-maintenance operation, and full compliance with
                    industrial safety standards.
                  </p>
                </div>
              )}

              {activeTab === "docs" && (
                <div className="space-y-3 text-sm text-[#25282A]">
                  <p className="text-[#747773]">
                    Technical datasheets, dimensional CAD drawings, and load
                    test certificates are available for {product.code}.
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-[#E46A2A] hover:underline"
                  >
                    Request CAD & Datasheet Package →
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Sticky CTA & Order Summary Card (Alibaba style) */}
        <aside className="min-w-0 rounded-sm bg-white p-5 shadow-[0_1px_6px_rgba(0,0,0,0.06)] lg:sticky lg:top-36">
          <div className="border-b border-[#E5E1D8] pb-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#747773]">
              Shipping & Lead Time
            </p>
            <div className="mt-2 flex items-start gap-2.5 text-sm text-[#25282A]">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#E46A2A]" />
              <span>
                {product.availability === "In stock"
                  ? "Ready to ship within 3–5 business days"
                  : "Custom engineered: 2–4 weeks lead time"}
              </span>
            </div>
          </div>

          {/* Quantity & Subtotal Summary */}
          <div className="space-y-3 border-b border-[#E5E1D8] py-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#747773]">
                Quantity
              </span>
              <div className="flex items-center rounded-sm border border-[#E5E1D8] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-1 text-sm font-semibold text-[#25282A] hover:bg-[#F4F2ED]"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="w-9 text-center text-sm font-semibold text-[#25282A]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 py-1 text-sm font-semibold text-[#25282A] hover:bg-[#F4F2ED]"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-[#747773]">
              <span>Unit estimate</span>
              <span className="font-semibold text-[#25282A]">{meta.price}</span>
            </div>
          </div>

          {/* Sticky Primary & Secondary CTAs */}
          <div className="space-y-2.5 py-5">
            <button
              type="button"
              onClick={handleAddRfq}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E46A2A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C95720]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{addedToRfq ? "Added to Cart" : "Add to Cart"}</span>
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href="#contact"
                className="flex items-center justify-center rounded-full border border-[#25282A] bg-white px-3 py-2.5 text-xs font-semibold text-[#25282A] transition-colors hover:bg-[#F4F2ED]"
              >
                Request Quote
              </a>

              <a
                href="#contact"
                className="flex items-center justify-center gap-1.5 rounded-full border border-[#25282A] bg-white px-3 py-2.5 text-xs font-semibold text-[#25282A] transition-colors hover:bg-[#F4F2ED]"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>Chat Desk</span>
              </a>
            </div>
          </div>

          {/* Protections & Compliance */}
          <div className="space-y-2.5 border-t border-[#E5E1D8] pt-4 text-xs text-[#25282A]">
            <p className="font-semibold text-[#25282A]">
              Kranemann Engineering Assurance
            </p>
            <div className="flex items-center gap-2 text-[#747773]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#E46A2A]" />
              <span>EN / ISO 9001 certified equipment</span>
            </div>
            <div className="flex items-center gap-2 text-[#747773]">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E46A2A]" />
              <span>100% genuine OEM parts & warranty</span>
            </div>
            <div className="flex items-center gap-2 text-[#747773]">
              <Wrench className="h-4 w-4 shrink-0 text-[#E46A2A]" />
              <span>24/7 field service & commissioning</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

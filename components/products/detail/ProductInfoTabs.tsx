"use client";

import { useState } from "react";
import { Clock, FileText, Layers } from "lucide-react";
import { Product } from "@/types/catalogue";
import { ProductCatalogMeta } from "@/data/products";

type TabKey = "specs" | "overview" | "docs";

type ProductInfoTabsProps = {
  product: Product;
  meta: ProductCatalogMeta;
};

export default function ProductInfoTabs({
  product,
  meta,
}: ProductInfoTabsProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("specs");

  return (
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
            className={`flex items-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
              activeTab === "specs"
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
            className={`flex items-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
              activeTab === "overview"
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
            className={`flex items-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
              activeTab === "docs"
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
                <strong className="text-[#25282A]">{product.name}</strong> (
                {product.code}) delivers consistent lifting performance,
                low-maintenance operation, and full compliance with industrial
                safety standards.
              </p>
            </div>
          )}

          {activeTab === "docs" && (
            <div className="space-y-3 text-sm text-[#25282A]">
              <p className="text-[#747773]">
                Technical datasheets, dimensional CAD drawings, and load test
                certificates are available for {product.code}.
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
  );
}

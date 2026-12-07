"use client";

import { useState } from "react";
import { Download, FileText, Search, ShieldCheck } from "lucide-react";
import {
  ResourceCategory,
  resourcesData,
} from "@/data/resources";
import { Button } from "@/components/ui/Button";

const categories: ResourceCategory[] = [
  "All",
  "Datasheets",
  "Manuals",
  "Safety & Compliance",
  "CAD & Drawings",
];

export default function ResourcesHubView() {
  const [activeCategory, setActiveCategory] = useState<ResourceCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = resourcesData.filter((item) => {
    const matchesCat =
      activeCategory === "All" || item.category === activeCategory;
    const matchesQuery =
      query.trim() === "" ||
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <section className="mx-auto max-w-[1600px] px-6 pt-6 pb-16 lg:px-10 lg:pt-8 lg:pb-20">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E46A2A]">
            Technical Library
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl font-medium tracking-tight text-[#25282A] sm:text-4xl lg:text-5xl">
            Datasheets, manuals &amp; CAD resources.
          </h1>
        </div>

        <p className="max-w-md text-sm leading-6 text-[#747773] sm:text-base lg:text-right">
          Access engineering specifications, statutory inspection checklists, and
          dimensional drawings for AWC lifting systems.
        </p>
      </div>

      {/* Filter Tabs & Search */}
      <div className="mb-8 flex flex-col gap-4 rounded-sm bg-white p-4 shadow-[0_1px_6px_rgba(0,0,0,0.06)] lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-[#E46A2A] text-white"
                    : "bg-[#F4F2ED] text-[#25282A] hover:bg-[#E5E1D8]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#747773]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search manuals, datasheets..."
            className="w-full rounded-sm border border-[#E5E1D8] bg-[#F4F2ED]/50 py-2 pl-9 pr-3 text-xs text-[#25282A] placeholder:text-[#747773] focus:border-[#E46A2A] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Resource Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)] transition-all hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-xs bg-[#F4F2ED] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E46A2A]">
                  <FileText className="h-3.5 w-3.5" />
                  <span>{item.category}</span>
                </span>
                <span className="text-[11px] font-medium text-[#747773]">
                  {item.format} • {item.size}
                </span>
              </div>

              <h2 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#25282A]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#747773]">
                {item.description}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#E5E1D8] pt-4">
              <span className="text-xs text-[#747773]">
                Updated {item.updated}
              </span>
              <a
                href="/#contact"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E46A2A] hover:underline"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Engineering Support Banner */}
      <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-sm bg-white p-7 shadow-[0_1px_6px_rgba(0,0,0,0.06)] sm:p-10 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E46A2A]">
            Custom Documentation
          </p>
          <h2 className="mt-1.5 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#25282A]">
            Need a specific CAD drawing or load-test certificate?
          </h2>
          <p className="mt-2 text-sm text-[#747773]">
            Contact our engineering desk with your model code for custom
            dimensional drawings or compliance packages.
          </p>
        </div>

        <Button
          href="/#contact"
          variant="primary"
          color="orange"
          size="md"
          icon={<ShieldCheck className="h-4 w-4" />}
          iconPosition="left"
          className="shrink-0"
        >
          Request Documentation
        </Button>
      </div>
    </section>
  );
}

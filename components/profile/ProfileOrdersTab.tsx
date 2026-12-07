"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronRight, Clock, Truck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { dummyOrders, OrderStatus } from "@/data/orders";

type OrderFilter = "All" | OrderStatus;

const statusStyles: Record<OrderStatus, string> = {
  Delivered: "border-emerald-200 bg-emerald-50 text-emerald-700",
  "In Transit": "border-amber-200 bg-amber-50 text-amber-800",
  Processing: "border-blue-200 bg-blue-50 text-blue-700",
};

const statusIcons: Record<OrderStatus, React.ReactNode> = {
  Delivered: <CheckCircle2 className="h-3 w-3" />,
  "In Transit": <Truck className="h-3 w-3" />,
  Processing: <Clock className="h-3 w-3" />,
};

const filterTabs: OrderFilter[] = [
  "All",
  "In Transit",
  "Delivered",
  "Processing",
];

export default function ProfileOrdersTab() {
  const [activeFilter, setActiveFilter] = useState<OrderFilter>("All");

  const filteredOrders =
    activeFilter === "All"
      ? dummyOrders
      : dummyOrders.filter((order) => order.status === activeFilter);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#25282A]">
          Your orders ({filteredOrders.length})
        </h1>
        <Button href="/products" variant="secondary" color="dark" size="sm">
          Start sourcing
        </Button>
      </div>

      {/* Status Filter Tabs */}
      <div className="mt-4 flex flex-wrap gap-2 border-b border-[#E5E1D8] pb-3">
        {filterTabs.map((tab) => {
          const isActive = activeFilter === tab;
          const count =
            tab === "All"
              ? dummyOrders.length
              : dummyOrders.filter((o) => o.status === tab).length;

          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveFilter(tab)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                isActive
                  ? "bg-[#E46A2A] text-white"
                  : "bg-[#F4F2ED] text-[#25282A] hover:bg-[#E5E1D8]"
              }`}
            >
              {tab} ({count})
            </button>
          );
        })}
      </div>

      <div className="mt-5 divide-y divide-[#E5E1D8] rounded-sm border border-[#E5E1D8]">
        {filteredOrders.map((order) => {
          const stackItems = order.items.slice(0, 3);
          const productCount = order.items.length;

          return (
            <Link
              key={order.id}
              href={`/orders/${order.id}`}
              className="flex flex-col gap-4 p-4 transition-colors hover:bg-[#F4F2ED]/50 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                {/* Stacked Playing-Card Product Thumbnails */}
                <div className="relative h-14 w-16 shrink-0">
                  {stackItems.map((item, idx) => {
                    const offsetClass =
                      idx === 0
                        ? "z-30 translate-x-0 translate-y-0 rotate-0"
                        : idx === 1
                          ? "z-20 translate-x-1.5 -translate-y-1 rotate-3"
                          : "z-10 translate-x-3 -translate-y-2 rotate-6";
                    return (
                      <img
                        key={item.product.id}
                        src={item.product.image}
                        alt={item.product.name}
                        className={`absolute inset-0 h-14 w-16 rounded-xs border border-white bg-[#EAE8E2] object-cover shadow-xs ${offsetClass}`}
                      />
                    );
                  })}
                </div>

                <div className="min-w-0 pl-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-[#25282A]">
                      {order.id}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${statusStyles[order.status]}`}
                    >
                      {statusIcons[order.status]}
                      <span>{order.status}</span>
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#747773]">
                    Ordered: {order.date} • Delivery: {order.deliveryDate} •{" "}
                    {productCount} product{productCount === 1 ? "" : "s"}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <span className="text-sm font-bold text-[#25282A]">
                  ${order.total.toLocaleString("en-US")}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#E46A2A]">
                  <span>View Details</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

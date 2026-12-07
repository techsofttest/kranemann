import { Suspense } from "react";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/ui/Breadcrumb";
import OrderDetailView from "@/components/orders/OrderDetailView";
import { dummyOrders } from "@/data/orders";

export function generateStaticParams() {
  return dummyOrders.map((order) => ({
    id: order.id,
  }));
}

async function OrderDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = dummyOrders.find((item) => item.id === id);

  if (!order) {
    notFound();
  }

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "My Profile", href: "/profile" },
          { label: "Orders", href: "/profile?tab=orders" },
          { label: order.id },
        ]}
      />

      <OrderDetailView order={order} />
    </>
  );
}

export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Suspense fallback={<div className="min-h-screen bg-[#F4F2ED]" />}>
        <OrderDetailContent params={params} />
      </Suspense>
    </main>
  );
}

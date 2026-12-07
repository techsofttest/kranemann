import { Suspense } from "react";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ServiceDetailView from "@/components/services/ServiceDetailView";
import { services } from "@/data/catalogue";
import { toServiceSlug } from "@/types/catalogue";

export function generateStaticParams() {
  return services.map((service) => ({
    slug: toServiceSlug(service.title),
  }));
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((item) => toServiceSlug(item.title) === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      <ServiceDetailView service={service} />
    </>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Suspense fallback={<div className="min-h-screen bg-[#F4F2ED]" />}>
        <ServiceDetailContent params={params} />
      </Suspense>
    </main>
  );
}

import { Suspense } from "react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ServiceQuoteForm from "@/components/services/ServiceQuoteForm";

export default function ServiceQuotePage() {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Request Quote" },
        ]}
      />

      <Suspense fallback={<div className="min-h-screen bg-[#F4F2ED]" />}>
        <ServiceQuoteForm />
      </Suspense>
    </main>
  );
}

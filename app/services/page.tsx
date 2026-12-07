import Breadcrumb from "@/components/ui/Breadcrumb";
import ServicesHeader from "@/components/services/ServicesHeader";
import ServiceCard from "@/components/services/ServiceCard";
import { services } from "@/data/catalogue";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
      />

      <section className="mx-auto max-w-[1600px] px-6 pt-6 pb-16 lg:px-10 lg:pt-8 lg:pb-20">
        <ServicesHeader />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.number} service={service} />
          ))}
        </div>
      </section>
    </main>
  );
}

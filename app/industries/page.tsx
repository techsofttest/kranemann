import Breadcrumb from "@/components/ui/Breadcrumb";
import IndustriesHeader from "@/components/industries/IndustriesHeader";
import IndustryCard from "@/components/industries/IndustryCard";
import IndustriesCtaBanner from "@/components/industries/IndustriesCtaBanner";
import { industries } from "@/data/catalogue";

export default function IndustriesPage() {
  return (
    <main className="min-h-screen bg-[#F4F2ED] text-[#25282A]">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Industries" },
        ]}
      />

      <section className="mx-auto max-w-[1600px] px-6 pt-6 pb-16 lg:px-10 lg:pt-8 lg:pb-20">
        <IndustriesHeader />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, index) => (
            <IndustryCard
              key={industry.title}
              industry={industry}
              index={index}
            />
          ))}
        </div>

        <IndustriesCtaBanner />
      </section>
    </main>
  );
}

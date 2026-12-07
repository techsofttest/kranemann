import { Factory, ShieldCheck, Wrench } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";

const pillars = [
  {
    icon: Factory,
    title: "Engineered Equipment",
    description:
      "From compact electric chain hoists to heavy-duty double girder bridge cranes, every system is specified for your exact duty cycle.",
  },
  {
    icon: Wrench,
    title: "Lifecycle Maintenance",
    description:
      "Certified field technicians provide statutory annual inspections, load testing, modernization, and 24/7 emergency breakdown response.",
  },
  {
    icon: ShieldCheck,
    title: "Global B2B Assurance",
    description:
      "100% genuine OEM parts, transparent technical documentation, and dedicated freight coordination for industrial facilities.",
  },
];

export default function AboutPillarsSection() {
  return (
    <section className="bg-[#F4F2ED] pb-14 lg:pb-16">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="mb-8 max-w-2xl">
          <SectionLabel className="mb-3">Our Platform</SectionLabel>
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#25282A] sm:text-3xl">
            Built for industrial procurement &amp; engineering teams.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#F4F2ED] text-[#E46A2A]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#25282A]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#747773]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

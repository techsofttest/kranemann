import SectionLabel from "@/components/ui/SectionLabel";

type AboutStorySectionProps = {
  heading?: string;
  paragraphs?: string[];
};

const defaultParagraphs = [
  "Founded to simplify how industrial facilities source, specify, and maintain heavy lifting equipment, AWC brings together certified OEM cranes, electric chain hoists, wire rope systems, and specialized rigging components under one engineering-led platform.",
  "Every facility operates under different duty cycles, headroom constraints, and environmental demands. Our technical desk works directly with plant engineers and procurement teams to match each application with compliant, long-life lifting hardware.",
  "Beyond initial supply, our field service network supports equipment across its full operating lifecycle—delivering statutory annual inspections, load testing, VFD modernization, and 24/7 emergency breakdown response.",
];

export default function AboutStorySection({
  heading = "Our Story & Engineering Focus",
  paragraphs = defaultParagraphs,
}: AboutStorySectionProps) {
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="mx-auto max-w-4xl text-left">
          <SectionLabel className="mb-3">Company Overview</SectionLabel>

          <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold tracking-tight text-[#25282A] sm:text-3xl lg:text-4xl">
            {heading}
          </h2>

          <div className="mt-8">
            <div className="space-y-5 text-sm leading-7 text-[#25282A]/80 sm:text-base sm:leading-8">
              {paragraphs.map((text, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? "text-base font-medium leading-8 text-[#25282A] sm:text-lg"
                      : ""
                  }
                >
                  {text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

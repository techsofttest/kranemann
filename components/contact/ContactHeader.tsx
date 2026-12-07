import SectionLabel from "@/components/ui/SectionLabel";

export default function ContactHeader() {
  return (
    <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <SectionLabel className="mb-3">Get in Touch</SectionLabel>
        <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold tracking-tight text-[#25282A] sm:text-4xl lg:text-5xl">
          Contact our
          <br />
          engineering desk.
        </h1>
      </div>

      <p className="max-w-md text-sm leading-6 text-[#747773] sm:text-base lg:text-right">
        Need technical sizing, a replacement quote, or field service
        scheduling? Send us a message and our team will respond promptly.
      </p>
    </div>
  );
}

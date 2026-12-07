import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function IndustriesCtaBanner() {
  return (
    <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-sm bg-white p-7 shadow-[0_1px_6px_rgba(0,0,0,0.06)] sm:p-10 lg:flex-row lg:items-center">
      <div className="max-w-2xl">
        <h2 className="mt-1.5 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#25282A] sm:text-3xl">
          Need a tailored lifting system for your sector?
        </h2>
        <p className="mt-2 text-sm text-[#747773]">
          Share your span, duty cycle, and load requirements with our
          engineering desk for a complete specification.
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
        Request Technical Quote
      </Button>
    </div>
  );
}

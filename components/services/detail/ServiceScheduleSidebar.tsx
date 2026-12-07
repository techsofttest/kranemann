import { Clock, ShieldCheck, Wrench } from "lucide-react";
import { Button } from "@/components/ui/Button";

type ServiceScheduleSidebarProps = {
  serviceTitle: string;
};

export default function ServiceScheduleSidebar({
  serviceTitle,
}: ServiceScheduleSidebarProps) {
  return (
    <aside className="min-w-0 rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)] lg:sticky lg:top-36">
      <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#25282A]">
        Schedule This Service
      </h2>
      <p className="mt-2 text-xs leading-5 text-[#747773]">
        Need {serviceTitle.toLowerCase()} at your facility? Contact our field
        engineering desk for immediate scheduling.
      </p>

      <div className="py-5">
        <Button
          href={`/services/quote?service=${encodeURIComponent(serviceTitle)}`}
          variant="primary"
          color="orange"
          size="md"
          icon={<ShieldCheck className="h-4 w-4" />}
          iconPosition="left"
          className="w-full justify-center"
        >
          Request Service Quote
        </Button>
      </div>

      <div className="space-y-2.5 border-t border-[#E5E1D8] pt-4 text-xs text-[#747773]">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 shrink-0 text-[#E46A2A]" />
          <span>24/7 emergency field response</span>
        </div>
        <div className="flex items-center gap-2">
          <Wrench className="h-4 w-4 shrink-0 text-[#E46A2A]" />
          <span>Certified crane &amp; hoist technicians</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#E46A2A]" />
          <span>AWC Engineering Assurance</span>
        </div>
      </div>
    </aside>
  );
}

import { CheckCircle2 } from "lucide-react";
import { ServiceItem } from "@/types/catalogue";

type ServiceOverviewSectionProps = {
  service: ServiceItem;
  imageSrc: string;
};

export default function ServiceOverviewSection({
  service,
  imageSrc,
}: ServiceOverviewSectionProps) {
  return (
    <div className="min-w-0 space-y-5">
      <div className="overflow-hidden rounded-sm bg-white shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
        <div className="aspect-[16/9] w-full overflow-hidden bg-[#EAE8E2]">
          <img
            src={imageSrc}
            alt={service.title}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)] sm:p-8">
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#25282A]">
          Overview
        </h2>
        <p className="mt-3 text-sm leading-7 text-[#25282A]">
          {service.description}
        </p>
        <p className="mt-3 text-sm leading-7 text-[#747773]">
          Our certified field engineers execute{" "}
          <strong className="text-[#25282A]">
            {service.title.toLowerCase()}
          </strong>{" "}
          using OEM-calibrated diagnostics, genuine replacement parts, and full
          compliance documentation for industrial facilities.
        </p>
      </div>

      <div className="rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)] sm:p-8">
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#25282A]">
          What&apos;s Included
        </h2>
        <ul className="mt-4 grid gap-3 text-sm text-[#25282A] sm:grid-cols-2">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E46A2A]" />
            <span>On-site inspection &amp; mechanical assessment</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E46A2A]" />
            <span>EN / ISO 9001 safety compliance reporting</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E46A2A]" />
            <span>Genuine OEM spare parts &amp; calibration</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E46A2A]" />
            <span>Signed service log &amp; certification</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

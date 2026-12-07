import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceItem, toServiceSlug } from "@/types/catalogue";

type ServiceCardProps = {
  service: ServiceItem;
};

const serviceImages: Record<string, string> = {
  "01": "/banner/b1.png",
  "02": "/banner/b2.png",
  "03": "/banner/b3.png",
  "04": "/banner/b4.png",
  "05": "/banner/b6.png",
  "06": "/banner/b7.png",
};

export default function ServiceCard({ service }: ServiceCardProps) {
  const slug = toServiceSlug(service.title);
  const imageSrc = serviceImages[service.number] ?? "/banner/b1.png";

  return (
    <Link
      href={`/services/${slug}`}
      className="group flex flex-col justify-between overflow-hidden rounded-sm bg-white shadow-[0_1px_6px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
    >
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE8E2]">
          <img
            src={imageSrc}
            alt={service.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {/* <span className="absolute right-3 top-3 rounded-xs bg-white/95 px-2 py-0.5 font-[family-name:var(--font-space-grotesk)] text-xs font-semibold text-[#25282A] shadow-xs">
            {service.number}
          </span> */}
        </div>

        <div className="p-6 pb-0">
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#25282A] transition-colors group-hover:text-[#E46A2A]">
            {service.title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#747773]">
            {service.description}
          </p>
        </div>
      </div>

      <div className="p-6 pt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#25282A] transition-colors group-hover:text-[#E46A2A]">
        <span>View Service Details</span>
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}

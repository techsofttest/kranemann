import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IndustryItem } from "@/types/catalogue";

type IndustryCardProps = {
  industry: IndustryItem;
  index: number;
};

const industryImages = [
  "/banner/b1.png",
  "/banner/b2.png",
  "/banner/b3.png",
  "/banner/b4.png",
  "/banner/b6.png",
  "/banner/b7.png",
];

const recommendedEquipment: Record<string, string> = {
  Manufacturing: "Electric Chain Hoists & Jib Cranes",
  "Steel & Metal": "Heavy Wire Rope Hoists & Bridge Cranes",
  Logistics: "Portal Gantry Systems & Spreader Beams",
  "Energy & Power": "High-Capacity Wire Rope Hoists",
  Construction: "Manual Chain Blocks & Gantry Cranes",
  "Automotive & Assembly": "VFD-Controlled Overhead Cranes",
};

export default function IndustryCard({ industry, index }: IndustryCardProps) {
  const imageSrc = industryImages[index % industryImages.length];
  const equipment =
    recommendedEquipment[industry.title] ?? "Overhead Cranes & Hoists";

  return (
    <Link
      href="/products"
      className="group flex flex-col justify-between overflow-hidden rounded-sm bg-white shadow-[0_1px_6px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
    >
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE8E2]">
          <img
            src={imageSrc}
            alt={industry.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>

        <div className="p-6 pb-0">
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#25282A] transition-colors group-hover:text-[#E46A2A]">
            {industry.title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#747773]">
            {industry.description}
          </p>
          <p className="mt-3 text-xs text-[#747773]">
            Key systems:{" "}
            <span className="font-semibold text-[#25282A]">{equipment}</span>
          </p>
        </div>
      </div>

      <div className="inline-flex items-center gap-1.5 p-6 pt-5 text-xs font-semibold uppercase tracking-wider text-[#25282A] transition-colors group-hover:text-[#E46A2A]">
        <span>Explore Equipment</span>
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}

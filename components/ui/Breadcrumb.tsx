import Link from "next/link";
import { ChevronRight } from "lucide-react";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
};

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="text-[11px] text-[#747773]"
    >
      <div className="mx-auto flex max-w-[1600px] items-center gap-1.5 px-6 py-2 lg:px-10">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <span key={item.label} className="inline-flex items-center gap-1.5">
              {index > 0 && (
                <ChevronRight className="h-3 w-3 shrink-0 text-[#747773]/70" />
              )}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="transition-colors hover:text-[#E46A2A]"
                >
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? "font-medium text-[#25282A]" : ""}>
                  {item.label}
                </span>
              )}
            </span>
          );
        })}
      </div>
    </nav>
  );
}

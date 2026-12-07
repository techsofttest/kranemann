import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function AboutHeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F4F2ED] text-[#25282A]">
      <img
        src="/banner/about3.png"
        alt="AWC industrial crane engineering"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="relative z-10 mx-auto max-w-[1600px] px-6 py-16 lg:px-10 lg:py-24">
        <div className="max-w-2xl">
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold tracking-tight text-[#25282A] sm:text-4xl lg:text-5xl">
            Making industrial lifting safer, smarter, and reliable worldwide.
          </h1>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              href="/products"
              variant="primary"
              color="orange"
              size="md"
              icon={<ArrowRight className="h-4 w-4" />}
              iconPosition="right"
            >
              Explore Products
            </Button>
            <Button
              href="/services"
              variant="secondary"
              color="dark"
              size="md"
            >
              Our Services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

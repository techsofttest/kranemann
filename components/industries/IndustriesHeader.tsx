export default function IndustriesHeader() {
  return (
    <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        {/* <p className="text-xs font-semibold uppercase tracking-wider text-[#E46A2A]">
          Sectors We Serve
        </p> */}
        <h1 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl font-medium tracking-tight text-[#25282A] sm:text-4xl lg:text-5xl">
          Engineered for demanding industries.
        </h1>
      </div>

      <p className="max-w-md text-sm leading-6 text-[#747773] sm:text-base lg:text-right">
        From heavy steel fabrication to high-throughput logistics, our lifting
        systems are built to meet strict duty cycles and safety standards.
      </p>
    </div>
  );
}

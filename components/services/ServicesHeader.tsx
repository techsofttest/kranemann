export default function ServicesHeader() {
  return (
    <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <h1 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl font-medium tracking-tight text-[#25282A] sm:text-4xl lg:text-5xl">
          Industrial crane &amp; hoist services.
        </h1>
      </div>

      <p className="max-w-md text-sm leading-6 text-[#747773] sm:text-base lg:text-right">
        Comprehensive field engineering, statutory inspections, load testing,
        and modernization to keep your lifting operations safe and compliant.
      </p>
    </div>
  );
}

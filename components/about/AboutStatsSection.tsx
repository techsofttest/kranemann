const stats = [
  { value: "64+", label: "Engineered Lifting Systems" },
  { value: "17+", label: "Global OEM Brand Partners" },
  { value: "ISO 9001", label: "EN & Safety Compliance" },
  { value: "24/7", label: "Field Engineering Support" },
];

export default function AboutStatsSection() {
  return (
    <section className="bg-[#F4F2ED] py-12 lg:py-14">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)]"
            >
              <p className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#E46A2A] sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs font-medium text-[#747773] sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Clock, Mail, Phone, ShieldCheck, Wrench } from "lucide-react";

export default function ContactDetailsSidebar() {
  return (
    <aside className="min-w-0 space-y-5 rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
      <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#25282A]">
        Contact Details
      </h2>

      <div className="space-y-4 border-b border-[#E5E1D8] pb-5 text-sm">
        <div className="flex items-start gap-3">
          <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E46A2A]" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#747773]">
              Email
            </p>
            <a
              href="mailto:info@awc.com"
              className="mt-0.5 block font-medium text-[#25282A] hover:text-[#E46A2A] hover:underline"
            >
              info@awc.com
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E46A2A]" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#747773]">
              Direct Engineering Line
            </p>
            <p className="mt-0.5 font-medium text-[#25282A]">
              Available on request
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E46A2A]" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#747773]">
              Office Hours
            </p>
            <p className="mt-0.5 font-medium text-[#25282A]">
              Monday – Friday: 07:30 – 17:30
            </p>
            <p className="text-xs text-[#747773]">
              24/7 hotline for contract clients
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-2.5 text-xs text-[#747773]">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#E46A2A]" />
          <span>EN / ISO 9001 certified equipment</span>
        </div>
        <div className="flex items-center gap-2">
          <Wrench className="h-4 w-4 shrink-0 text-[#E46A2A]" />
          <span>24/7 field service &amp; commissioning</span>
        </div>
      </div>
    </aside>
  );
}

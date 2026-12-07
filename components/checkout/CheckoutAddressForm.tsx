export type CheckoutAddressFormValues = {
  company: string;
  taxId: string;
  poNumber: string;
  contactName: string;
  email: string;
  phone: string;
  address: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  deliveryNotes: string;
};

type CheckoutAddressFormProps = {
  values: CheckoutAddressFormValues;
  onChange: (next: CheckoutAddressFormValues) => void;
};

export default function CheckoutAddressForm({
  values,
  onChange,
}: CheckoutAddressFormProps) {
  const update = (field: keyof CheckoutAddressFormValues, value: string) => {
    onChange({ ...values, [field]: value });
  };

  const isEmailValid =
    values.email.trim() === "" ||
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim());

  const phoneDigits = values.phone.replace(/\D/g, "");
  const isPhoneValid =
    values.phone.trim() === "" ||
    (/^\+?[\d\s\-()]+$/.test(values.phone.trim()) &&
      phoneDigits.length >= 7 &&
      phoneDigits.length <= 15);

  return (
    <div className="rounded-sm bg-white p-6 shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
      <h2 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-[#25282A]">
        1. Shipping & Facility Address
      </h2>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-[#747773]">
            Company / Facility Name *
          </label>
          <input
            type="text"
            required
            value={values.company}
            onChange={(e) => update("company", e.target.value)}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            Contact Person *
          </label>
          <input
            type="text"
            required
            value={values.contactName}
            onChange={(e) => update("contactName", e.target.value)}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            Business Email *
          </label>
          <input
            type="email"
            required
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            className={`mt-1 w-full rounded-sm border px-3 py-2 text-sm text-[#25282A] focus:outline-none ${
              isEmailValid
                ? "border-[#E5E1D8] focus:border-[#E46A2A]"
                : "border-red-500 focus:border-red-500"
            }`}
          />
          {!isEmailValid && (
            <p className="mt-1 text-[11px] text-red-600">
              Please enter a valid email address.
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            Phone Number *
          </label>
          <input
            type="tel"
            required
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={`mt-1 w-full rounded-sm border px-3 py-2 text-sm text-[#25282A] focus:outline-none ${
              isPhoneValid
                ? "border-[#E5E1D8] focus:border-[#E46A2A]"
                : "border-red-500 focus:border-red-500"
            }`}
          />
          {!isPhoneValid && (
            <p className="mt-1 text-[11px] text-red-600">
              Please enter a valid phone number (7–15 digits).
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-[#747773]">
            Street Address / Loading Dock *
          </label>
          <input
            type="text"
            required
            value={values.address}
            onChange={(e) => update("address", e.target.value)}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-[#747773]">
            Building / Bay / Suite (Optional)
          </label>
          <input
            type="text"
            value={values.addressLine2}
            onChange={(e) => update("addressLine2", e.target.value)}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            City *
          </label>
          <input
            type="text"
            required
            value={values.city}
            onChange={(e) => update("city", e.target.value)}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            State / Province / Region *
          </label>
          <input
            type="text"
            required
            value={values.state}
            onChange={(e) => update("state", e.target.value)}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            Postal Code *
          </label>
          <input
            type="text"
            required
            value={values.postalCode}
            onChange={(e) => update("postalCode", e.target.value)}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            Country *
          </label>
          <input
            type="text"
            required
            value={values.country}
            onChange={(e) => update("country", e.target.value)}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            Tax ID / VAT / GST Number (Optional)
          </label>
          <input
            type="text"
            value={values.taxId}
            onChange={(e) => update("taxId", e.target.value)}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            Purchase Order / Reference # (Optional)
          </label>
          <input
            type="text"
            value={values.poNumber}
            onChange={(e) => update("poNumber", e.target.value)}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-[#747773]">
            Delivery & Unloading Instructions (Optional)
          </label>
          <textarea
            rows={2}
            value={values.deliveryNotes}
            onChange={(e) => update("deliveryNotes", e.target.value)}
            placeholder="Dock height, forklift availability, receiving hours..."
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] placeholder:text-[#747773]/60 focus:border-[#E46A2A] focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}

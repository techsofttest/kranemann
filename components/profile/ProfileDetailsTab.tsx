"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { AuthUser } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";

type ProfileDetailsTabProps = {
  user: AuthUser;
  onUpdate: (updates: Partial<AuthUser>) => void;
};

export default function ProfileDetailsTab({
  user,
  onUpdate,
}: ProfileDetailsTabProps) {
  const [savedMsg, setSavedMsg] = useState(false);

  return (
    <div>
      <h1 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#25282A]">
        Personal & Company Information
      </h1>
      <p className="mt-1 text-xs text-[#747773]">
        Manage your contact details for quotes, orders, and engineering support.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSavedMsg(true);
          setTimeout(() => setSavedMsg(false), 2000);
        }}
        className="mt-6 grid max-w-2xl gap-4 sm:grid-cols-2"
      >
        <div>
          <label className="block text-xs font-medium text-[#747773]">
            Full Name
          </label>
          <input
            type="text"
            value={user.name}
            onChange={(e) => onUpdate({ name: e.target.value })}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            Company Name
          </label>
          <input
            type="text"
            value={user.company}
            onChange={(e) => onUpdate({ company: e.target.value })}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            Business Email
          </label>
          <input
            type="email"
            value={user.email}
            onChange={(e) => onUpdate({ email: e.target.value })}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#747773]">
            Phone Number
          </label>
          <input
            type="tel"
            value={user.phone}
            onChange={(e) => onUpdate({ phone: e.target.value })}
            className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
          />
        </div>

        <div className="pt-2 sm:col-span-2">
          <Button
            type="submit"
            variant="primary"
            color="orange"
            size="sm"
            icon={<ShieldCheck className="h-4 w-4" />}
            iconPosition="left"
          >
            {savedMsg ? "Saved" : "Save Changes"}
          </Button>
        </div>
      </form>
    </div>
  );
}

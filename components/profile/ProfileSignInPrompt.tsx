import { User } from "lucide-react";
import { Button } from "@/components/ui/Button";

type ProfileSignInPromptProps = {
  onOpenLogin: () => void;
};

export default function ProfileSignInPrompt({
  onOpenLogin,
}: ProfileSignInPromptProps) {
  return (
    <section className="mx-auto max-w-[1600px] px-6 py-12 lg:px-10">
      <div className="mx-auto max-w-md rounded-sm bg-white p-8 shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F4F2ED] text-[#E46A2A]">
          <User className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-center font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#25282A]">
          Sign in to AWC
        </h1>
        <p className="mt-1.5 text-center text-xs text-[#747773]">
          Access your industrial orders, saved facility addresses, and account
          profile.
        </p>

        <div className="mt-6">
          <Button
            type="button"
            variant="primary"
            color="orange"
            size="md"
            onClick={onOpenLogin}
            className="w-full justify-center"
          >
            Login / Register
          </Button>
        </div>
      </div>
    </section>
  );
}

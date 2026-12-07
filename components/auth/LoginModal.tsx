"use client";

import { useState } from "react";
import { Smartphone, X } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { useAuthContext } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";

type AuthMode = "login" | "register";
type LoginMethod = "password" | "otp";

export default function LoginModal() {
  const { loginModalOpen, closeLoginModal, login } = useAuthContext();
  const [mode, setMode] = useState<AuthMode>("login");
  const [method, setMethod] = useState<LoginMethod>("password");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");

  const [mobile, setMobile] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");

  if (!loginModalOpen) return null;

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName =
      mode === "register"
        ? fullName.trim() || "John Doe"
        : username.trim() || "John Doe";
    login({
      name: displayName,
      email: username.includes("@") ? username.trim() : "john.doe@company.com",
      company: company.trim() || "AWC Industrial",
    });
    closeLoginModal();
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpSent) {
      setOtpSent(true);
      return;
    }
    login({
      name: "John Doe",
      phone: mobile.trim() || "+1 (555) 234-5678",
    });
    closeLoginModal();
  };

  const handleSocialLogin = (provider: "Google" | "Apple") => {
    login({
      name: "John Doe",
      email:
        provider === "Google"
          ? "user@gmail.com"
          : "user@icloud.com",
    });
    closeLoginModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={closeLoginModal}
        aria-hidden="true"
      />

      {/* Flipkart-style 2-Column Modal */}
      <div className="relative z-10 grid w-full max-w-2xl overflow-hidden rounded-sm bg-white shadow-2xl md:grid-cols-[240px_1fr]">
        {/* Left Brand Panel */}
        <div className="hidden flex-col justify-between bg-[#25282A] p-7 text-white md:flex">
          <div>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold">
              {mode === "login" ? "Login" : "Looks like you're new here!"}
            </h2>
            <p className="mt-3 text-xs leading-5 text-white/75">
              {mode === "login"
                ? "Get access to your industrial orders, saved facility addresses, and technical quotes."
                : "Sign up with your business details to start sourcing cranes, hoists, and OEM parts."}
            </p>
          </div>

          <div className="border-t border-white/10 pt-4 text-[11px] text-white/60">
            AWC Industrial Supply
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="relative p-6 sm:p-8">
          <button
            type="button"
            onClick={closeLoginModal}
            aria-label="Close login modal"
            className="absolute right-4 top-4 rounded-sm p-1 text-[#747773] hover:bg-[#F4F2ED] hover:text-[#25282A]"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Method Switcher (Password vs Mobile OTP) */}
          {mode === "login" && (
            <div className="mb-5 flex gap-4 border-b border-[#E5E1D8] text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  setMethod("password");
                  setOtpSent(false);
                }}
                className={`pb-2.5 transition-colors ${
                  method === "password"
                    ? "border-b-2 border-[#E46A2A] text-[#E46A2A]"
                    : "text-[#747773] hover:text-[#25282A]"
                }`}
              >
                Username & Password
              </button>
              <button
                type="button"
                onClick={() => setMethod("otp")}
                className={`flex items-center gap-1.5 pb-2.5 transition-colors ${
                  method === "otp"
                    ? "border-b-2 border-[#E46A2A] text-[#E46A2A]"
                    : "text-[#747773] hover:text-[#25282A]"
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>Mobile OTP</span>
              </button>
            </div>
          )}

          {mode === "register" || method === "password" ? (
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              {mode === "register" && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-[#747773]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="John Doe"
                      className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#747773]">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="AWC Industrial"
                      className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-medium text-[#747773]">
                  Username or Business Email
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="john.doe@company.com"
                  className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#747773]">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                color="orange"
                size="md"
                className="w-full justify-center"
              >
                {mode === "login" ? "Login" : "Create Account"}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#747773]">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+1 (555) 234-5678"
                  className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                />
              </div>

              {otpSent && (
                <div>
                  <label className="block text-xs font-medium text-[#747773]">
                    Enter 6-Digit OTP (any digits for demo)
                  </label>
                  <input
                    type="text"
                    required
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="123456"
                    className="mt-1 w-full rounded-sm border border-[#E5E1D8] px-3 py-2 text-sm tracking-widest text-[#25282A] focus:border-[#E46A2A] focus:outline-none"
                  />
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                color="orange"
                size="md"
                className="w-full justify-center"
              >
                {otpSent ? "Verify & Login" : "Request OTP"}
              </Button>
            </form>
          )}

          {/* Divider */}
          <div className="my-5 flex items-center gap-3 text-[11px] text-[#747773]">
            <span className="h-px flex-1 bg-[#E5E1D8]" />
            <span>OR</span>
            <span className="h-px flex-1 bg-[#E5E1D8]" />
          </div>

          {/* Social Login Buttons */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => handleSocialLogin("Google")}
              className="flex items-center justify-center gap-2 rounded-sm border border-[#E5E1D8] bg-white px-3 py-2 text-xs font-semibold text-[#25282A] transition-colors hover:bg-[#F4F2ED]"
            >
              <FcGoogle className="h-4 w-4" />
              <span>Google</span>
            </button>
            <button
              type="button"
              onClick={() => handleSocialLogin("Apple")}
              className="flex items-center justify-center gap-2 rounded-sm border border-[#E5E1D8] bg-white px-3 py-2 text-xs font-semibold text-[#25282A] transition-colors hover:bg-[#F4F2ED]"
            >
              <FaApple className="h-4 w-4 text-[#25282A]" />
              <span>Apple</span>
            </button>
          </div>

          {/* Register / Login Toggle */}
          <div className="mt-6 text-center text-xs">
            {mode === "login" ? (
              <button
                type="button"
                onClick={() => setMode("register")}
                className="font-semibold text-[#E46A2A] hover:underline"
              >
                New to AWC? Create an account
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setMode("login")}
                className="font-semibold text-[#E46A2A] hover:underline"
              >
                Existing User? Log in
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useUtm } from "@/lib/hooks/useUtm";
import { siteConfig } from "@/config/site";
import {
  X,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import { TurnstileWidget } from "./TurnstileWidget";

export interface VisitorPassModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetDestination?: {
    name: string;
    url: string;
    category?: string;
  };
  onRegisterSuccess?: (name: string) => void;
}

interface FormInputs {
  full_name: string;
  email: string;
  mobile: string;
  interested_product?: string;
  privacy_consent: boolean;
}

const DEFAULT_DESTINATION = {
  name: "Pathixo Hub",
  url: "https://pathixo.com",
};

export function VisitorPassModal({
  isOpen,
  onClose,
  targetDestination = DEFAULT_DESTINATION,
  onRegisterSuccess,
}: VisitorPassModalProps) {
  const dest = targetDestination || DEFAULT_DESTINATION;
  const utm = useUtm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [registeredName, setRegisteredName] = useState("");
  const [existingVoucherCode, setExistingVoucherCode] = useState<string | null>(null);
  const [existingPrizeName, setExistingPrizeName] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string>(
    process.env.NODE_ENV !== "production" ? "1x00000000000000000000AA" : ""
  );
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormInputs>({
    defaultValues: {
      privacy_consent: false,
      interested_product: dest.name.toLowerCase().includes("vakxo")
        ? "vakxo"
        : dest.name.toLowerCase().includes("kroc")
          ? "kroc-pdf"
          : "all",
    },
  });

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSuccess(false);
        setErrorMessage(null);
        reset();
        onClose();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose, reset]);

  if (!isOpen) return null;

  const onSubmit = async (values: FormInputs) => {
    const token =
      turnstileToken ||
      (process.env.NODE_ENV !== "production" ? "1x00000000000000000000AA" : "");
    if (!token) {
      setErrorMessage("Please complete the security challenge before proceeding.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const payload = {
        ...values,
        turnstile_token: token,
        utm_source: utm.utm_source || "event_qr",
        utm_medium: utm.utm_medium || "booth_kiosk",
        utm_campaign: utm.utm_campaign || siteConfig.expo.campaignId,
        utm_term: utm.utm_term,
        utm_content: utm.utm_content,
      };

      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        setErrorMessage(data?.error?.message || "Registration failed. Please check your details.");
        setIsSubmitting(false);
        setTurnstileToken("");
        setTurnstileResetKey((k) => k + 1);
        return;
      }

      if (data.data?.already_spun && data.data?.spin) {
        setExistingVoucherCode(data.data.spin.reward_code);
        setExistingPrizeName(data.data.spin.reward_name);
      }

      const resolvedName = data.data?.full_name || values.full_name;
      setRegisteredName(resolvedName);
      setIsSuccess(true);
      onRegisterSuccess?.(resolvedName);
    } catch {
      setErrorMessage("Network error. Please try again.");
      setTurnstileToken("");
      setTurnstileResetKey((k) => k + 1);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenDestination = () => {
    if (dest.url) {
      window.open(dest.url, "_blank", "noopener,noreferrer");
    }
    onClose();
  };

  const handleResetModal = () => {
    setIsSuccess(false);
    setErrorMessage(null);
    reset();
    onClose();
  };

  const inputClass =
    "mt-1.5 h-12 w-full border-2 border-black bg-white px-3.5 text-base font-medium text-black placeholder-slate-500 focus:bg-neutral-50 focus:outline-none";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="visitor-pass-title"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={handleResetModal}
        className="fixed inset-0 bg-black/75 backdrop-blur-md"
      />

      <div className="relative z-10 my-auto max-h-[92vh] w-full max-w-md overflow-y-auto border-4 border-black bg-white/95 p-5 text-black shadow-sv-lg backdrop-blur-xl sm:max-w-lg sm:p-6">
        <div className="flex items-center justify-between border-b-2 border-black pb-3">
          <span className="border-2 border-black bg-[#ccff00] px-2.5 py-1 font-mono text-xs font-bold uppercase text-black">
            Digital Visitor Pass
          </span>
          <button
            type="button"
            onClick={handleResetModal}
            aria-label="Close visitor pass modal"
            className="flex h-11 w-11 cursor-pointer items-center justify-center border-2 border-black bg-black text-[#ccff00] transition hover:bg-[#ccff00] hover:text-black"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {!isSuccess ? (
          <div className="mt-4">
            <div className="mb-4">
              <h3
                id="visitor-pass-title"
                className="font-display text-2xl uppercase tracking-tight text-black"
              >
                Unlock {dest.name}
              </h3>
              <p className="mt-1 text-xs font-medium text-slate-700">
                Quick 15-second pass registration for event visitors.
              </p>
            </div>

            {errorMessage && (
              <div
                role="alert"
                aria-live="polite"
                className="mb-3 flex items-start gap-2 border-2 border-black bg-red-100 p-3 text-xs font-semibold text-red-900"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
              <div>
                <label htmlFor="vpass-name" className="block font-mono text-xs font-bold uppercase text-black">
                  Full Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="vpass-name"
                  type="text"
                  placeholder="e.g. Rahul Sharma"
                  aria-invalid={Boolean(errors.full_name)}
                  {...register("full_name", {
                    required: "Name is required",
                    minLength: { value: 2, message: "Min 2 characters" },
                  })}
                  className={inputClass}
                />
                {errors.full_name && (
                  <p className="mt-1 text-xs font-semibold text-red-700">
                    {errors.full_name.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="vpass-mobile" className="block font-mono text-xs font-bold uppercase text-black">
                  Phone Number (10 digits) <span aria-hidden="true">*</span>
                </label>
                <div className="mt-1.5 flex">
                  <span className="inline-flex h-12 items-center border-2 border-r-0 border-black bg-black px-3 font-mono text-xs font-bold text-[#ccff00]">
                    +91
                  </span>
                  <input
                    id="vpass-mobile"
                    type="tel"
                    maxLength={10}
                    placeholder="9876543210"
                    aria-invalid={Boolean(errors.mobile)}
                    {...register("mobile", {
                      required: "Mobile is required",
                      pattern: {
                        value: /^[6-9]\d{9}$/,
                        message: "Enter valid 10-digit Indian mobile",
                      },
                    })}
                    className="h-12 flex-1 border-2 border-black bg-white px-3.5 font-mono text-base font-bold text-black placeholder-slate-500 focus:bg-neutral-50 focus:outline-none"
                  />
                </div>
                {errors.mobile && (
                  <p className="mt-1 text-xs font-semibold text-red-700">
                    {errors.mobile.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="vpass-email" className="block font-mono text-xs font-bold uppercase text-black">
                  Email Address <span aria-hidden="true">*</span>
                </label>
                <input
                  id="vpass-email"
                  type="email"
                  placeholder="rahul@example.com"
                  aria-invalid={Boolean(errors.email)}
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter valid email address",
                    },
                  })}
                  className={inputClass}
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-semibold text-red-700">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="vpass-interest" className="block font-mono text-xs font-bold uppercase text-black">
                  Primary Area of Interest
                </label>
                <select
                  id="vpass-interest"
                  {...register("interested_product")}
                  className="mt-1.5 h-12 w-full border-2 border-black bg-white px-3 text-base font-medium text-black focus:outline-none"
                >
                  <option value="all">General Exploration / All Platforms</option>
                  <option value="vakxo">Vakxo — Autonomous Voice Dev Agent</option>
                  <option value="kroc-pdf">krocPDF — Enterprise Document AI</option>
                  <option value="custom-dev">Custom Web / Mobile / Cloud Solutions</option>
                </select>
              </div>

              <label className="flex min-h-[44px] cursor-pointer items-start gap-2.5 pt-1">
                <input
                  type="checkbox"
                  {...register("privacy_consent", {
                    required: "Please accept the Privacy Policy to continue.",
                  })}
                  className="mt-0.5 h-5 w-5 shrink-0 border-2 border-black accent-black"
                />
                <span className="text-xs font-medium leading-snug text-slate-700">
                  I agree to receive event updates from Pathixo pursuant to DPDP Act 2023. View our{" "}
                  <Link
                    href="/privacy"
                    target="_blank"
                    className="font-bold text-black underline underline-offset-2"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              {errors.privacy_consent && (
                <p className="text-xs font-semibold text-red-700">
                  {errors.privacy_consent.message}
                </p>
              )}

              <TurnstileWidget
                onVerify={setTurnstileToken}
                resetKey={turnstileResetKey}
                className="pt-1"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 border-4 border-black bg-[#ccff00] font-mono text-sm font-bold uppercase text-black shadow-sb transition hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Issuing Pass...</span>
                  </>
                ) : (
                  <>
                    <span>Claim Pass &amp; Continue</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center border-2 border-black bg-[#ccff00] text-black">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>

            <div className="mt-4">
              <span className="inline-block border-2 border-black bg-black px-3 py-1 font-mono text-xs font-bold uppercase text-[#ccff00]">
                Access Pass Granted
              </span>
              <h3 className="mt-2.5 font-display text-3xl uppercase tracking-tight text-black">
                Welcome, {registeredName}!
              </h3>
              <p className="mt-1 text-sm text-slate-700">
                Your visitor pass has been verified.
              </p>

              {existingVoucherCode && (
                <div className="mt-4 border-4 border-black bg-[#ccff00] p-3.5 text-center shadow-s4">
                  <span className="block font-mono text-xs font-bold uppercase text-black">
                    Saved Lucky Draw Reward: {existingPrizeName}
                  </span>
                  <span className="mt-1 inline-block font-mono text-lg font-bold tracking-widest text-black">
                    {existingVoucherCode}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={handleOpenDestination}
                className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 border-4 border-black bg-[#ccff00] font-mono text-sm font-bold uppercase text-black shadow-sb transition hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none"
              >
                <span>Open {dest.name}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </button>

              <Link
                href="/spin"
                onClick={onClose}
                className="flex h-12 w-full items-center justify-center gap-2 border-2 border-black bg-black font-mono text-xs font-bold uppercase text-[#ccff00] transition hover:bg-neutral-900"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Play Spin &amp; Win Lucky Draw</span>
              </Link>

              <button
                type="button"
                onClick={() => {
                  try {
                    localStorage.removeItem("px_visitor_registered");
                    localStorage.removeItem("px_visitor_name");
                  } catch {}
                  setIsSuccess(false);
                  setRegisteredName("");
                  reset();
                }}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center text-xs font-bold text-slate-700 underline underline-offset-2 hover:text-black"
              >
                Register a different visitor
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

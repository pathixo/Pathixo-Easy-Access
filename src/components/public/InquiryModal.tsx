"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { X, Send, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { TurnstileWidget } from "./TurnstileWidget";

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface InquiryInputs {
  full_name: string;
  email: string;
  mobile: string;
  company?: string;
  service_needed?: string;
  project_description: string;
  estimated_budget?: string;
}

export function InquiryModal({ isOpen, onClose }: InquiryModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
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
  } = useForm<InquiryInputs>();

  const handleClose = () => {
    setIsSuccess(false);
    setErrorMessage(null);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSuccess(false);
        setErrorMessage(null);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const onSubmit = async (values: InquiryInputs) => {
    const token =
      turnstileToken ||
      (process.env.NODE_ENV !== "production" ? "1x00000000000000000000AA" : "");

    if (!token) {
      setErrorMessage("Please complete the verification check before submitting.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          turnstile_token: token,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMessage(data?.error?.message || "Submission failed. Please try again.");
        setTurnstileToken("");
        setTurnstileResetKey((k) => k + 1);
        return;
      }

      setIsSuccess(true);
      reset();
    } catch {
      setErrorMessage("Network error. Please try again.");
      setTurnstileToken("");
      setTurnstileResetKey((k) => k + 1);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "mt-1.5 h-12 w-full border-2 border-black bg-white px-3.5 text-base font-medium text-black placeholder-slate-500 focus:bg-neutral-50 focus:outline-none";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-md sm:items-center sm:p-4"
    >
      <div aria-hidden="true" onClick={handleClose} className="fixed inset-0" />
      <div className="relative z-10 w-full max-w-lg border-4 border-black bg-white/95 p-5 text-black shadow-sv-lg backdrop-blur-xl sm:p-6">
        <div className="flex items-center justify-between border-b-2 border-black pb-3.5">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700">
              {"// DIRECT ENGINEERING ACCESS"}
            </span>
            <h3
              id="inquiry-modal-title"
              className="mt-0.5 font-display text-2xl uppercase tracking-tight text-black"
            >
              Book Demo or Inquiry
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close inquiry dialog"
            className="flex h-11 w-11 cursor-pointer items-center justify-center border-2 border-black bg-black text-[#ccff00] transition hover:bg-[#ccff00] hover:text-black"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {!isSuccess ? (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-4 max-h-[75vh] space-y-3.5 overflow-y-auto pr-1"
          >
            {errorMessage && (
              <div
                role="alert"
                aria-live="polite"
                className="flex items-start gap-2 border-2 border-black bg-red-100 p-3 text-xs font-semibold text-red-900"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div>
              <label htmlFor="inq-name" className="block font-mono text-xs font-bold uppercase text-black">
                Your Name <span aria-hidden="true">*</span>
              </label>
              <input
                id="inq-name"
                type="text"
                placeholder="e.g. Vikram Verma"
                aria-invalid={Boolean(errors.full_name)}
                {...register("full_name", { required: "Name is required" })}
                className={inputClass}
              />
              {errors.full_name && (
                <p className="mt-1 text-xs font-semibold text-red-700">
                  {errors.full_name.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="inq-email" className="block font-mono text-xs font-bold uppercase text-black">
                  Work Email <span aria-hidden="true">*</span>
                </label>
                <input
                  id="inq-email"
                  type="email"
                  placeholder="vikram@corp.com"
                  aria-invalid={Boolean(errors.email)}
                  {...register("email", { required: "Email is required" })}
                  className={inputClass}
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-semibold text-red-700">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="inq-mobile" className="block font-mono text-xs font-bold uppercase text-black">
                  Phone (+91) <span aria-hidden="true">*</span>
                </label>
                <input
                  id="inq-mobile"
                  type="tel"
                  maxLength={10}
                  placeholder="9876543210"
                  aria-invalid={Boolean(errors.mobile)}
                  {...register("mobile", { required: "Mobile is required" })}
                  className={inputClass}
                />
                {errors.mobile && (
                  <p className="mt-1 text-xs font-semibold text-red-700">
                    {errors.mobile.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="inq-company" className="block font-mono text-xs font-bold uppercase text-black">
                  Company
                </label>
                <input
                  id="inq-company"
                  type="text"
                  placeholder="Company name"
                  {...register("company")}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="inq-service" className="block font-mono text-xs font-bold uppercase text-black">
                  Focus Area
                </label>
                <select
                  id="inq-service"
                  {...register("service_needed")}
                  className="mt-1.5 h-12 w-full border-2 border-black bg-white px-3 text-base font-medium text-black focus:outline-none"
                >
                  <option value="Vakxo Demo">Vakxo AI Dev Agent</option>
                  <option value="krocPDF Enterprise">krocPDF Enterprise Suite</option>
                  <option value="Web Development">Web Platform Engineering</option>
                  <option value="Mobile Development">Mobile Application</option>
                  <option value="AI Solutions">AI &amp; LLM Integration</option>
                  <option value="Cloud Solutions">Cloud &amp; DevOps</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="inq-desc" className="block font-mono text-xs font-bold uppercase text-black">
                Project or Demo Notes <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="inq-desc"
                rows={3}
                placeholder="Share what you'd like to build or explore..."
                aria-invalid={Boolean(errors.project_description)}
                {...register("project_description", {
                  required: "Description is required",
                  minLength: { value: 10, message: "Please provide at least 10 characters" },
                })}
                className="mt-1.5 w-full border-2 border-black bg-white p-3.5 text-base font-medium text-black placeholder-slate-500 focus:bg-neutral-50 focus:outline-none"
              />
              {errors.project_description && (
                <p className="mt-1 text-xs font-semibold text-red-700">
                  {errors.project_description.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="inq-budget" className="block font-mono text-xs font-bold uppercase text-black">
                Estimated Budget (Optional)
              </label>
              <select
                id="inq-budget"
                {...register("estimated_budget")}
                className="mt-1.5 h-12 w-full border-2 border-black bg-white px-3 text-base font-medium text-black focus:outline-none"
              >
                <option value="Product Demo / Evaluation">Product Demo / Evaluation</option>
                <option value="Under ₹1,00,000">Under ₹1,00,000</option>
                <option value="₹1,00,000 - ₹3,00,000">₹1,00,000 - ₹3,00,000</option>
                <option value="₹3,00,000 - ₹10,00,000">₹3,00,000 - ₹10,00,000</option>
                <option value="Above ₹10,00,000">Above ₹10,00,000</option>
              </select>
            </div>

            <TurnstileWidget
              onVerify={setTurnstileToken}
              resetKey={turnstileResetKey}
              className="pt-1"
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 flex h-12 w-full cursor-pointer items-center justify-center gap-2 border-4 border-black bg-[#ccff00] font-mono text-sm font-bold uppercase text-black shadow-sb transition hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Inquiry</span>
                </>
              )}
            </button>
          </form>
        ) : (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center border-2 border-black bg-[#ccff00] text-black">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <h4 className="mt-4 font-display text-2xl uppercase text-black">Inquiry Received</h4>
            <p className="mt-1.5 text-sm text-slate-700">
              Thank you for reaching out. Our engineering team will connect with you shortly.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 inline-flex h-11 cursor-pointer items-center justify-center border-2 border-black bg-black px-6 font-mono text-xs font-bold uppercase text-white transition hover:bg-[#ccff00] hover:text-black"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

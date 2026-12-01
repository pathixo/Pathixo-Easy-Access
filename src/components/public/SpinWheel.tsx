"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { useUtm } from "@/lib/hooks/useUtm";
import { siteConfig } from "@/config/site";
import {
  Sparkles,
  Copy,
  Check,
  AlertCircle,
  Loader2,
  Gift,
  Volume2,
  VolumeX,
  MailCheck,
  ArrowRight,
} from "lucide-react";
import { TurnstileWidget } from "./TurnstileWidget";

interface RewardData {
  spin_id: string;
  reward_id: string;
  reward_name: string;
  display_label?: string;
  reward_slug: string;
  reward_type: string;
  reward_description: string;
  reward_code: string;
  expires_at: string;
  redemption_instructions: string;
  email_status?: string;
}

interface WheelSegment {
  label: string;
  slug: string;
  color: string;
  text: string;
}

interface RewardSummary {
  slug: string;
  name: string;
  display_label?: string | null;
}

// High-contrast Vakxo alternating slice palette (#ccff00 / #000000)
const SEGMENT_STYLES = [
  { color: "#ccff00", text: "#000000" },
  { color: "#000000", text: "#ffffff" },
  { color: "#ccff00", text: "#000000" },
  { color: "#000000", text: "#ffffff" },
  { color: "#ccff00", text: "#000000" },
  { color: "#000000", text: "#ffffff" },
  { color: "#ccff00", text: "#000000" },
  { color: "#000000", text: "#ffffff" },
];

const FALLBACK_REWARDS: RewardSummary[] = [
  { slug: "vakxo-1-year", name: "1-Year Vakxo Pro Subscription", display_label: "1-Yr Vakxo" },
  { slug: "vakxo-1-month", name: "1-Month Vakxo Pro Access", display_label: "1-Mo Vakxo" },
  { slug: "discount-30-vakxo", name: "30% Off Vakxo Annual Plan", display_label: "30% Vakxo" },
  { slug: "discount-20-dev", name: "20% Off Custom Engineering Milestone", display_label: "20% Dev" },
  { slug: "discount-50-cloud", name: "50% Off Cloud & DevOps Setup", display_label: "50% Cloud" },
  { slug: "krocpdf-6-month", name: "6-Month krocPDF Pro Access", display_label: "6M krocPDF" },
  { slug: "extended-trial-3mo", name: "3-Month krocPDF Team Pass", display_label: "3M krocPDF" },
  { slug: "vakxo-6-month", name: "6-Month Vakxo Pro Subscription", display_label: "6-Mo Vakxo" },
];

function toWheelSegments(rewards: RewardSummary[]): WheelSegment[] {
  return rewards.map((reward, index) => ({
    label: reward.display_label || reward.name,
    slug: reward.slug,
    ...SEGMENT_STYLES[index % SEGMENT_STYLES.length],
  }));
}

const FALLBACK_SEGMENTS = toWheelSegments(FALLBACK_REWARDS);

export function SpinWheel() {
  const utm = useUtm();
  const [isSpinning, setIsSpinning] = useState(false);
  const [unauthorized, setUnauthorized] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [rotation, setRotation] = useState(0);
  const [reward, setReward] = useState<RewardData | null>(null);
  const [copied, setCopied] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [segments, setSegments] = useState<WheelSegment[]>(FALLBACK_SEGMENTS);

  const [regName, setRegName] = useState("");
  const [regMobile, setRegMobile] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regConsent, setRegConsent] = useState(true);
  const [isRegistering, setIsRegistering] = useState(false);
  const [regError, setRegError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState(
    process.env.NODE_ENV !== "production" ? "1x00000000000000000000AA" : ""
  );
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const tickIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const segmentsRef = useRef<WheelSegment[]>(FALLBACK_SEGMENTS);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("px_wheel_muted");
      if (saved === "true") setIsMuted(true);
    } catch {
      // Safe ignore
    }
    if (typeof window !== "undefined" && window.matchMedia) {
      setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }
  }, []);

  const toggleSound = () => {
    setIsMuted((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("px_wheel_muted", String(next));
      } catch {
        // Safe ignore
      }
      return next;
    });
  };

  const getAudioContext = () => {
    if (!audioCtxRef.current && typeof window !== "undefined") {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  };

  const playTickSound = () => {
    if (isMuted) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(850, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } catch {
      // Safe ignore
    }
  };

  const playVictoryChime = () => {
    if (isMuted) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.1);
        gain.gain.setValueAtTime(0.12, ctx.currentTime + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.1 + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.1);
        osc.stop(ctx.currentTime + idx * 0.1 + 0.45);
      });
    } catch {
      // Safe ignore
    }
  };

  useEffect(() => {
    segmentsRef.current = segments;
  }, [segments]);

  useEffect(() => {
    let cancelled = false;

    async function loadRewards() {
      try {
        const res = await fetch("/api/spin/rewards", { cache: "no-store" });
        if (!res.ok) return;
        const json = await res.json();
        if (
          !cancelled &&
          json?.ok &&
          Array.isArray(json.data) &&
          json.data.length >= 2
        ) {
          setSegments(toWheelSegments(json.data as RewardSummary[]));
        }
      } catch {
        // Keep fallback wheel visible
      }
    }

    loadRewards();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    async function checkExisting() {
      try {
        const res = await fetch("/api/spin/result", { cache: "no-store" });

        if (res.status === 401) {
          setUnauthorized(true);
          return;
        }

        if (res.status === 404) {
          setUnauthorized(false);
          return;
        }

        const json = await res.json().catch(() => null);
        if (res.ok && json?.ok && json.data) {
          const d = json.data;
          setReward({
            spin_id: d.spin_id,
            reward_id: d.reward?.id,
            reward_name: d.reward?.name || "Event Reward Voucher",
            display_label: d.reward?.display_label || d.reward?.name,
            reward_slug: d.reward?.slug || "vakxo-1-month",
            reward_type: d.reward?.reward_type || "credit",
            reward_description: d.reward?.description || "Thank you for visiting Pathixo!",
            reward_code: d.reward_code,
            expires_at: d.expires_at,
            redemption_instructions:
              d.reward?.redemption_instructions || "Show this code at our booth counter.",
            email_status: d.email_status,
          });
          setUnauthorized(false);
          return;
        }

        setUnauthorized(true);
        setErrorMessage(
          json?.error?.message ||
            "We could not verify your pass. Enter your details to continue."
        );
      } catch {
        setUnauthorized(true);
        setErrorMessage("Connection problem. Enter your details to continue.");
      }
    }

    checkExisting();
  }, []);

  const executeSpin = async () => {
    if (isSpinning || reward) return;

    setIsSpinning(true);
    setErrorMessage(null);

    let idempotencyKey: string | null = null;
    try {
      idempotencyKey = sessionStorage.getItem("px_spin_idempotency");
      if (!idempotencyKey) {
        idempotencyKey = `spin_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
        sessionStorage.setItem("px_spin_idempotency", idempotencyKey);
      }
    } catch {
      idempotencyKey = `spin_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    }

    try {
      const res = await fetch("/api/spin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyKey,
        },
      });

      if (res.status === 401) {
        setUnauthorized(true);
        setIsSpinning(false);
        const card = document.getElementById("spin-pass-card");
        if (card) {
          card.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
        }
        setErrorMessage("Please enter your details below to unlock your guaranteed spin.");
        return;
      }

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMessage(json?.error?.message || "Failed to complete spin. Please retry.");
        setIsSpinning(false);
        return;
      }

      const outcome = json.data as RewardData;

      let wheelSegments = segmentsRef.current;
      let targetIndex = wheelSegments.findIndex((s) => s.slug === outcome.reward_slug);

      if (targetIndex === -1) {
        wheelSegments = [
          ...wheelSegments,
          {
            label: outcome.display_label || outcome.reward_name,
            slug: outcome.reward_slug,
            ...SEGMENT_STYLES[wheelSegments.length % SEGMENT_STYLES.length],
          },
        ];
        setSegments(wheelSegments);
        segmentsRef.current = wheelSegments;
        targetIndex = wheelSegments.length - 1;
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
      }

      const segmentAngle = 360 / wheelSegments.length;
      const segmentCenter = targetIndex * segmentAngle + segmentAngle / 2;
      const totalTurns = reducedMotion ? 1 : 5;
      const targetDegree = totalTurns * 360 + (360 - segmentCenter);

      setRotation(targetDegree);

      if (!reducedMotion) {
        let tickCount = 0;
        const totalTicks = 35;
        const tick = () => {
          playTickSound();
          tickCount++;
          if (tickCount < totalTicks) {
            const delay = 60 + Math.pow(tickCount / totalTicks, 2) * 200;
            tickIntervalRef.current = setTimeout(tick, delay);
          }
        };
        tick();
      }

      const spinDurationMs = reducedMotion ? 600 : 4500;
      const revealDelayMs = reducedMotion ? 200 : 900;

      setTimeout(() => {
        if (tickIntervalRef.current) clearTimeout(tickIntervalRef.current);
        playVictoryChime();

        if (!reducedMotion) {
          confetti({
            particleCount: 110,
            spread: 75,
            origin: { y: 0.55 },
            colors: ["#ccff00", "#ffffff", "#000000"],
          });
        }

        setTimeout(() => {
          setIsSpinning(false);
          setReward(outcome);
          try {
            sessionStorage.removeItem("px_spin_idempotency");
          } catch {
            // Safe ignore
          }
        }, revealDelayMs);
      }, spinDurationMs);
    } catch {
      if (tickIntervalRef.current) clearTimeout(tickIntervalRef.current);
      setErrorMessage("Network timeout while spinning. Tap Spin again to retry.");
      setIsSpinning(false);
    }
  };

  const handleCenterSpinClick = () => {
    if (unauthorized) {
      const el = document.getElementById("spin-reg-name");
      if (el) {
        el.focus();
        el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
      }
      setErrorMessage("Please fill in your name, mobile, and email below to spin.");
      return;
    }
    executeSpin();
  };

  const handleQuickRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsRegistering(true);
    setRegError(null);

    const cleanMobile = regMobile.replace(/\D/g, "").slice(-10);
    if (cleanMobile.length !== 10) {
      setRegError("Please enter a valid 10-digit Indian mobile number.");
      setIsRegistering(false);
      return;
    }

    if (!regConsent) {
      setRegError("Please agree to the privacy consent to proceed.");
      setIsRegistering(false);
      return;
    }

    const token =
      turnstileToken ||
      (process.env.NODE_ENV !== "production" ? "1x00000000000000000000AA" : "");

    if (!token) {
      setRegError("Please complete the security check before continuing.");
      setIsRegistering(false);
      return;
    }

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: regName.trim(),
          mobile: cleanMobile,
          email: regEmail.trim().toLowerCase(),
          privacy_consent: true,
          turnstile_token: token,
          interested_product: "all",
          utm_source: utm.utm_source || "event_spin_kiosk",
          utm_medium: utm.utm_medium || "lucky_draw",
          utm_campaign: utm.utm_campaign || siteConfig.expo.campaignId,
          utm_term: utm.utm_term,
          utm_content: utm.utm_content,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setRegError(json?.error?.message || "Registration failed. Please check your details.");
        setIsRegistering(false);
        setTurnstileToken("");
        setTurnstileResetKey((key) => key + 1);
        return;
      }

      if (json.data?.already_spun && json.data?.spin) {
        const s = json.data.spin;
        setReward({
          spin_id: s.spin_id || "existing",
          reward_id: s.reward_id || "existing",
          reward_name: s.reward_name,
          display_label: s.display_label || s.reward_name,
          reward_slug: s.reward_slug || "vakxo-1-month",
          reward_type: s.reward_type || "credit",
          reward_description: s.reward_description,
          reward_code: s.reward_code,
          expires_at: s.expires_at,
          redemption_instructions: s.redemption_instructions,
          email_status: s.email_status || "pending",
        });
        setUnauthorized(false);
        setIsRegistering(false);
        return;
      }

      setUnauthorized(false);
      setIsRegistering(false);
      executeSpin();
    } catch {
      setRegError("Network error. Please try again.");
      setIsRegistering(false);
      setTurnstileToken("");
      setTurnstileResetKey((key) => key + 1);
    }
  };

  const copyCode = async () => {
    if (!reward?.reward_code) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(reward.reward_code);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = reward.reward_code;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Safe fallback
    }
  };

  const inputClass =
    "mt-1.5 h-12 w-full border-2 border-black bg-white px-3.5 text-base font-medium text-black placeholder-slate-500 focus:bg-neutral-50 focus:outline-none";

  return (
    <div className="mx-auto w-full max-w-md py-2">
      {!reward ? (
        <div className="text-center">
          {/* Status & Sound Toggle Bar */}
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="inline-flex items-center border-2 border-black bg-[#ccff00] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-black shadow-s4">
              1 Guaranteed Prize
            </span>
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={isMuted}
              aria-label={isMuted ? "Unmute sound effects" : "Mute sound effects"}
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-2 border-2 border-black bg-white px-3.5 font-mono text-xs font-bold uppercase text-black shadow-s4 transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-4 w-4 text-slate-700" aria-hidden="true" />
                  <span>Muted</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4 text-black" aria-hidden="true" />
                  <span>SFX On</span>
                </>
              )}
            </button>
          </div>

          <h1 className="font-display text-4xl uppercase leading-[0.95] tracking-tight text-white sm:text-5xl">
            SPIN &amp; WIN <span className="text-[#ccff00]">REWARDS</span>
          </h1>
          <p className="mt-2 font-sans text-sm text-neutral-200">
            {unauthorized
              ? "Register your visitor pass below to unlock your guaranteed turn."
              : "Tap the center SPIN button to claim your exclusive voucher."}
          </p>

          {errorMessage && (
            <div
              role="alert"
              aria-live="polite"
              className="mt-4 flex items-center gap-2 border-2 border-black bg-red-100 p-3 text-left font-sans text-xs font-semibold text-red-900 shadow-s4"
            >
              <AlertCircle className="h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Vakxo Graphic Wheel */}
          <div className="relative mx-auto mt-7 flex h-[310px] w-[310px] select-none items-center justify-center">
            {/* Pointer Arrow */}
            <div aria-hidden="true" className="absolute -top-3 z-20 flex flex-col items-center">
              <div className="h-0 w-0 border-x-[12px] border-x-transparent border-t-[22px] border-t-[#ccff00]" />
            </div>

            {/* Rotating Wheel Disc */}
            <div
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: isSpinning
                  ? reducedMotion
                    ? "transform 0.6s ease-out"
                    : "transform 4.5s cubic-bezier(0.12, 0.95, 0.22, 1.0)"
                  : "none",
                willChange: "transform",
              }}
              className="relative h-[300px] w-[300px] overflow-hidden rounded-full border-[6px] border-black bg-black ring-4 ring-white"
            >
              <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
                {segments.map((seg, i) => {
                  const angle = 360 / segments.length;
                  const startAngle = i * angle;
                  const endAngle = (i + 1) * angle;
                  const midAngle = startAngle + angle / 2;
                  const isFlipped = midAngle > 90 && midAngle < 270;

                  const x1 = 50 + 50 * Math.cos((Math.PI * (startAngle - 90)) / 180);
                  const y1 = 50 + 50 * Math.sin((Math.PI * (startAngle - 90)) / 180);
                  const x2 = 50 + 50 * Math.cos((Math.PI * (endAngle - 90)) / 180);
                  const y2 = 50 + 50 * Math.sin((Math.PI * (endAngle - 90)) / 180);

                  const pathData = `M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`;

                  return (
                    <g key={i}>
                      <path d={pathData} fill={seg.color} stroke="#000000" strokeWidth="0.9" />
                      <text
                        x="50"
                        y="18"
                        fill={seg.text}
                        fontSize="3.1"
                        fontWeight="800"
                        fontFamily="monospace"
                        textAnchor="middle"
                        dominantBaseline="central"
                        transform={
                          isFlipped
                            ? `rotate(${midAngle}, 50, 50) rotate(180, 50, 18)`
                            : `rotate(${midAngle}, 50, 50)`
                        }
                      >
                        {seg.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Center Spin Trigger */}
            <button
              type="button"
              onClick={handleCenterSpinClick}
              disabled={isSpinning || isRegistering}
              aria-label="Spin the lucky draw wheel"
              className="absolute z-30 flex h-20 w-20 cursor-pointer flex-col items-center justify-center rounded-full border-4 border-black bg-[#ccff00] text-black shadow-s4 transition hover:bg-[#d8ff33] active:scale-95 disabled:opacity-80"
            >
              <Sparkles className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
              <span className="mt-0.5 font-mono text-xs font-bold uppercase tracking-wider">
                {isSpinning ? "..." : "SPIN"}
              </span>
            </button>
          </div>

          {/* Crisp White Neo-Brutalist Pass Form */}
          {unauthorized && !isSpinning && (
            <div
              id="spin-pass-card"
              className="mt-8 border-4 border-black bg-white p-5 text-left text-black shadow-sv sm:p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-700">
                  {"// VISITOR PASS REQUIRED"}
                </span>
                <span className="border-2 border-black bg-[#ccff00] px-2.5 py-0.5 font-mono text-xs font-bold uppercase text-black">
                  Free Entry
                </span>
              </div>

              <h2 className="mt-2 font-display text-3xl uppercase tracking-tight text-black">
                CLAIM PASS TO SPIN
              </h2>
              <p className="mt-1 font-sans text-xs font-medium text-slate-700">
                Enter your details to issue your pass and immediately spin the wheel.
              </p>

              <form onSubmit={handleQuickRegister} className="mt-4 space-y-3.5">
                {regError && (
                  <div
                    role="alert"
                    aria-live="polite"
                    className="flex items-center gap-2 border-2 border-black bg-red-100 p-3 text-xs font-semibold text-red-900"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                    <span>{regError}</span>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="spin-reg-name"
                    className="block font-mono text-xs font-bold uppercase text-black"
                  >
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="spin-reg-name"
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="spin-reg-mobile"
                    className="block font-mono text-xs font-bold uppercase text-black"
                  >
                    WhatsApp / Mobile Number <span aria-hidden="true">*</span>
                  </label>
                  <div className="mt-1.5 flex">
                    <span className="inline-flex h-12 items-center border-2 border-r-0 border-black bg-black px-3 font-mono text-xs font-bold text-[#ccff00]">
                      +91
                    </span>
                    <input
                      id="spin-reg-mobile"
                      type="tel"
                      required
                      maxLength={10}
                      value={regMobile}
                      onChange={(e) => setRegMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                      placeholder="9876543210"
                      className="h-12 flex-1 border-2 border-black bg-white px-3.5 font-mono text-base font-bold tracking-wider text-black placeholder-slate-500 focus:bg-neutral-50 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="spin-reg-email"
                    className="block font-mono text-xs font-bold uppercase text-black"
                  >
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="spin-reg-email"
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="rahul@company.com"
                    className={inputClass}
                  />
                </div>

                <label
                  htmlFor="spin-reg-consent"
                  className="flex min-h-[44px] cursor-pointer items-start gap-2.5 pt-1 text-xs font-medium leading-snug text-slate-700"
                >
                  <input
                    id="spin-reg-consent"
                    type="checkbox"
                    checked={regConsent}
                    onChange={(e) => setRegConsent(e.target.checked)}
                    className="mt-0.5 h-5 w-5 shrink-0 border-2 border-black accent-black"
                  />
                  <span>
                    I agree to receive my prize voucher code via email under the DPDP Act 2023.
                  </span>
                </label>

                <TurnstileWidget
                  onVerify={setTurnstileToken}
                  resetKey={turnstileResetKey}
                  className="pt-1"
                />

                <button
                  type="submit"
                  disabled={
                    isRegistering ||
                    (!turnstileToken && process.env.NODE_ENV === "production")
                  }
                  className="mt-2 flex h-12 w-full cursor-pointer items-center justify-center gap-2 border-4 border-black bg-[#ccff00] font-mono text-sm font-bold uppercase text-black shadow-sb transition hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none disabled:opacity-50"
                >
                  {isRegistering ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Unlocking &amp; Spinning...</span>
                    </>
                  ) : (
                    <>
                      <span>Unlock &amp; Spin Wheel</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            </div>
          )}
        </div>
      ) : (
        /* Crisp White Neo-Brutalist Reward Voucher Card */
        <div className="border-4 border-black bg-white p-6 text-center text-black shadow-sv-lg sm:p-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center border-2 border-black bg-black text-[#ccff00]">
            <Gift className="h-7 w-7" aria-hidden="true" />
          </div>

          <span className="mt-4 inline-block border-2 border-black bg-[#ccff00] px-3 py-1 font-mono text-xs font-bold uppercase text-black">
            Reward Allocated
          </span>

          <h2 className="mt-3 font-display text-3xl uppercase tracking-tight text-black">
            {reward.reward_name}
          </h2>

          <p className="mt-2 font-sans text-sm leading-relaxed text-slate-700">
            {reward.reward_description}
          </p>

          {/* Voucher Code Box */}
          <div className="mt-5 border-4 border-black bg-[#ccff00] p-4 shadow-s4">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-black">
              Official Voucher Code
            </span>
            <div className="mt-2 flex items-center justify-center gap-3">
              <span className="font-mono text-2xl font-bold tracking-widest text-black sm:text-3xl">
                {reward.reward_code}
              </span>
              <button
                type="button"
                onClick={copyCode}
                aria-label="Copy voucher code"
                className="flex h-11 w-11 cursor-pointer items-center justify-center border-2 border-black bg-white text-black transition hover:bg-black hover:text-[#ccff00]"
              >
                {copied ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
            <div aria-live="polite" className="min-h-[20px]">
              {copied && (
                <p className="mt-1.5 font-mono text-xs font-bold uppercase text-black">
                  Copied to clipboard!
                </p>
              )}
            </div>
          </div>

          {/* Email status */}
          <div className="mt-4 flex items-center justify-center gap-2 border-2 border-black bg-neutral-100 p-3 font-sans text-xs font-semibold text-black">
            <MailCheck className="h-4 w-4 shrink-0 text-black" aria-hidden="true" />
            <span>
              {reward.email_status === "sent"
                ? "Voucher details sent to your registered email."
                : reward.email_status === "failed" ||
                    reward.email_status === "not_configured"
                  ? "Email delivery is unavailable. Please screenshot this code."
                  : "Voucher email is being prepared. Please keep this code safe."}
            </span>
          </div>

          {/* Claim Instructions */}
          <div className="mt-4 border-2 border-black bg-neutral-100 p-4 text-left text-xs text-slate-700">
            <span className="font-mono font-bold uppercase text-black">How to Claim</span>
            <p className="mt-1 leading-relaxed text-slate-800">
              {reward.redemption_instructions}
            </p>
            <p className="mt-2 font-mono text-xs font-semibold text-slate-700">
              Valid until:{" "}
              {new Date(reward.expires_at).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </p>
          </div>

          <div className="mt-6">
            <Link
              href="/"
              className="flex h-12 w-full items-center justify-center gap-2 border-4 border-black bg-black font-mono text-sm font-bold uppercase text-white shadow-s4 transition hover:bg-[#ccff00] hover:text-black"
            >
              <span>Back to Pathixo Hub</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

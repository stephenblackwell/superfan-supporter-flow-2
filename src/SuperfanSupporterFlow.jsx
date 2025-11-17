import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Facebook,
  MessageCircle,
  Mail,
  X as XLogo,
  CreditCard,
  Smartphone,
  Copy,
  Check,
} from "lucide-react";

/**
 * Superfan Supporter Flow (prototype)
 * - Card with goal/progress + "Support now" CTA
 * - Modal with 4 steps: COMMIT → SIGNUP → FINAL DETAILS (payment) → SHARE
 * - Front-end only; no network calls
 */

const steps = {
  COMMIT: "COMMIT",
  SIGNUP: "SIGNUP",
  FINAL: "FINAL",
  SHARE: "SHARE",
};

function classNames(...xs) {
  return xs.filter(Boolean).join(" ");
}

const container = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.22 } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.18 } },
};

function PillButton({ active, children, onClick }) {
  return (
    <button
      onClick={onClick}
      className={classNames(
        "px-6 py-3 rounded-2xl border text-lg font-semibold transition-all",
        active
          ? "bg-[#3b82f6]/10 border-[#3b82f6] text-[#1f2b3a] dark:text-white ring-2 ring-[#3b82f6]"
          : "bg-white/80 dark:bg-zinc-900/80 border-zinc-300 dark:border-zinc-800 hover:bg-white"
      )}
    >
      {children}
    </button>
  );
}

function PrimaryButton({ children, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={classNames(
        "w-full rounded-2xl py-4 text-white text-lg font-semibold shadow-sm",
        disabled
          ? "bg-blue-500/50 cursor-not-allowed"
          : "bg-blue-600 hover:bg-blue-500"
      )}
    >
      {children}
    </button>
  );
}

function SupportCard({ onSupport, amountRaised = 3420, goal = 4100 }) {
  const pct = Math.min(100, Math.round((amountRaised / goal) * 100));
  return (
    <div className="max-w-xl w-full rounded-3xl bg-zinc-50 dark:bg-zinc-900/40 p-6 md:p-8 border border-zinc-200 dark:border-zinc-800 shadow-sm">
      <div className="text-[44px] leading-none font-extrabold tracking-tight">
        ${amountRaised.toLocaleString()}
        <span className="text-zinc-500 text-2xl font-semibold">
          {" "}
          of ${goal.toLocaleString()} annual goal
        </span>
      </div>

      <div className="mt-4 h-2 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
        <div className="h-full bg-blue-600" style={{ width: `${pct}%` }} />
      </div>

      <button
        onClick={onSupport}
        className="mt-6 w-full rounded-3xl bg-emerald-800 hover:bg-emerald-700 text-white text-xl font-semibold py-4 shadow-sm ring-4 ring-blue-200/60"
      >
        Support now
      </button>

      <div className="mt-6 text-center text-zinc-600 dark:text-zinc-400 font-medium">
        Share this edition
      </div>

      <div className="mt-3 grid grid-cols-4 gap-4 place-items-center">
        <ShareIcon label="Facebook">
          <Facebook className="h-7 w-7" />
        </ShareIcon>
        <ShareIcon label="Messenger">
          <MessageCircle className="h-7 w-7" />
        </ShareIcon>
        <ShareIcon label="X">
          <XLogo className="h-7 w-7" />
        </ShareIcon>
        <ShareIcon label="Email">
          <Mail className="h-7 w-7" />
        </ShareIcon>
      </div>
    </div>
  );
}

function ShareIcon({ label, children }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="h-12 w-12 rounded-full bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 grid place-items-center">
        {children}
      </div>
      <div className="text-sm text-zinc-600 dark:text-zinc-400">{label}</div>
    </div>
  );
}

function Modal({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <AnimatePresence mode="wait">
        <motion.div
          key="modal"
          {...container}
          className="relative w-full max-w-2xl rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-2xl"
        >
          <button
            onClick={onClose}
            className="absolute top-3 right-3 h-9 w-9 rounded-full bg-zinc-100 dark:bg-zinc-900 grid place-items-center"
          >
            ✕
          </button>
          <div className="p-6 md:p-8">{children}</div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function StepCommit({ amount, setAmount, onNext }) {
  const presets = [25, 50, 75, 100];
  const [custom, setCustom] = useState("");
  const finalAmount = useMemo(
    () => (custom ? Number(custom) || 0 : amount),
    [custom, amount]
  );

  return (
    <div className="space-y-6">
      <Header
        title="Select your annual commitment level"
        subtitle="All members get full access to club content. Pay what you think is fair."
      />

      <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 flex items-center gap-3">
        <span className="inline-flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
          <span className="text-xl">⭐</span> Most people pick $50
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {presets.map((v) => (
          <PillButton
            key={v}
            active={finalAmount === v}
            onClick={() => {
              setCustom("");
              setAmount(v);
            }}
          >
            ${v}
          </PillButton>
        ))}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Other</label>
        <div className="flex items-center gap-2 rounded-2xl border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-3">
          <span className="text-zinc-500">$</span>
          <input
            inputMode="decimal"
            className="w-full bg-transparent outline-none"
            placeholder=""
            value={custom}
            onChange={(e) => {
              setCustom(e.target.value.replace(/[^0-9.]/g, ""));
              setAmount(0);
            }}
          />
        </div>
      </div>

      <PrimaryButton
        onClick={() => onNext(Math.max(1, Number(custom) || amount))}
        disabled={(Number(custom) || amount) < 1}
      >
        Continue — ${(Number(custom) || amount).toFixed(2)} annually
      </PrimaryButton>
    </div>
  );
}

function StepSignup({ onNext }) {
  return (
    <div className="space-y-6">
      <Header
        title="Supporter Sign Up"
        subtitle={
          <span>
            Already a user? <a className="underline">Sign in</a>
          </span>
        }
        icon={<Smartphone className="h-7 w-7" />}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <TextField label="First Name" placeholder="First Name" />
        <TextField label="Last Name" placeholder="Last Name" />
      </div>
      <TextField label="Email Address" placeholder="example@mail.com" />
      <TextField label="Cell Phone Number" placeholder="+1" />
      <p className="text-xs text-zinc-500">
        By clicking "Continue" you agree to our Terms, Privacy Policy, and
        Cookie Policy. By providing your phone number, you agree to receive
        transactional and conversational text messages.
      </p>
      <PrimaryButton onClick={onNext}>Continue</PrimaryButton>
    </div>
  );
}

function StepFinalDetails({ amount, onFinish }) {
  return (
    <div className="space-y-6">
      <Header
        title="Final details"
        subtitle="Choose the payment method that's best for you."
        icon={<CreditCard className="h-7 w-7" />}
      />

      <button className="w-full rounded-xl border border-zinc-300 dark:border-zinc-800 py-3 px-4 text-left flex items-center gap-3">
        <span className="inline-flex items-center gap-2">
          <span className="font-medium">G&nbsp;Pay</span>
          <span className="text-zinc-500">•••• 7008</span>
        </span>
      </button>

      <div className="text-center text-sm text-zinc-500">Or pay with card</div>

      <TextField label="Card number" placeholder="5122 3076 2887 5180" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <TextField label="Date" placeholder="12 / 29" />
        <TextField label="CVV" placeholder="826" />
      </div>
      <TextField label="Zip Code" placeholder="10014" />
      <PrimaryButton onClick={onFinish}>
        Finish — ${amount.toFixed(2)} annually
      </PrimaryButton>
    </div>
  );
}

function StepShare({ shareUrl = "https://thebeam.com/artistname" }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="space-y-6 text-center">
      <div className="mx-auto h-12 w-12 rounded-full bg-emerald-600 text-white grid place-items-center">
        <Check className="h-6 w-6" />
      </div>
      <h2 className="text-3xl font-extrabold tracking-tight">Woohoo! Thank you!</h2>
      <p className="text-zinc-600 dark:text-zinc-400">
        We really appreciate your generosity. Please share the link with anyone
        that might be interested in supporting.
      </p>

      <div className="flex items-center gap-2 rounded-2xl border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-4 py-3">
        <input
          className="w-full bg-transparent outline-none"
          value={shareUrl}
          readOnly
        />
        <button
          onClick={() => {
            navigator.clipboard?.writeText(shareUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 1200);
          }}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800"
        >
          <Copy className="h-4 w-4" /> {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <div className="text-sm text-zinc-500">Or share on social networks</div>
      <div className="grid grid-cols-4 gap-6 place-items-center">
        <ShareIcon label="Facebook">
          <Facebook className="h-7 w-7" />
        </ShareIcon>
        <ShareIcon label="Messenger">
          <MessageCircle className="h-7 w-7" />
        </ShareIcon>
        <ShareIcon label="X">
          <XLogo className="h-7 w-7" />
        </ShareIcon>
        <ShareIcon label="Email">
          <Mail className="h-7 w-7" />
        </ShareIcon>
      </div>
    </div>
  );
}

function Header({ title, subtitle, icon }) {
  return (
    <div className="space-y-2 text-center">
      <div className="mx-auto h-10 w-10 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 grid place-items-center">
        {icon ?? <span className="text-lg">🌟</span>}
      </div>
      <h2 className="text-3xl font-extrabold tracking-tight">{title}</h2>
      {subtitle && (
        <p className="text-zinc-600 dark:text-zinc-400">{subtitle}</p>
      )}
    </div>
  );
}

function TextField({ label, placeholder }) {
  return (
    <div className="space-y-2 text-left">
      <label className="text-sm font-medium">{label}</label>
      <input
        placeholder={placeholder}
        className="w-full rounded-2xl border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}

export default function SuperfanSupporterFlow() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(steps.COMMIT);
  const [amount, setAmount] = useState(25);

  const go = (s) => setStep(s);

  return (
    <div className="min-h-screen bg-[#0a0c11] text-white grid place-items-center p-6">
      <style>{`
        body {
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI,
            Roboto, Helvetica, Arial, Apple Color Emoji, Segoe UI Emoji;
        }
      `}</style>
      <SupportCard
        onSupport={() => {
          setOpen(true);
          setStep(steps.COMMIT);
        }}
      />

      <Modal open={open} onClose={() => setOpen(false)}>
        <AnimatePresence mode="wait">
          {step === steps.COMMIT && (
            <motion.div key="commit" {...container}>
              <StepCommit
                amount={amount}
                setAmount={setAmount}
                onNext={(a) => {
                  setAmount(a);
                  go(steps.SIGNUP);
                }}
              />
            </motion.div>
          )}
          {step === steps.SIGNUP && (
            <motion.div key="signup" {...container}>
              <StepSignup onNext={() => go(steps.FINAL)} />
            </motion.div>
          )}
          {step === steps.FINAL && (
            <motion.div key="final" {...container}>
              <StepFinalDetails
                amount={amount}
                onFinish={() => go(steps.SHARE)}
              />
            </motion.div>
          )}
          {step === steps.SHARE && (
            <motion.div key="share" {...container}>
              <StepShare />
            </motion.div>
          )}
        </AnimatePresence>
      </Modal>
    </div>
  );
}

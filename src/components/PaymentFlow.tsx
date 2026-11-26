"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";
import { PAYMENT, isBankConfigured, isUpiConfigured } from "@/lib/payment";

type Method = "upi" | "bank";

const inputClass =
  "w-full px-4 py-3 border border-[#E8DDD0] text-base placeholder:text-[#868686] focus:outline-none focus:border-[var(--color-brand)] transition-colors bg-white";
const labelClass = "small-caps block text-xl font-medium text-[#2B3A2E] mb-2";
const primaryBtn =
  "inline-flex items-center justify-center bg-[var(--color-brand)] text-white font-medium text-base px-6 py-3.5 border border-[var(--color-brand)] hover:bg-white hover:text-[var(--color-brand)] transition-colors duration-300";

const rupees = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(n);

const waLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

function StepHeading({ n, id, title }: { n: number; id: string; title: string }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-[var(--color-brand)] text-base font-semibold text-white">
        {n}
      </span>
      <h3 id={id} className="text-2xl font-semibold text-[#2B3A2E]">{title}</h3>
    </div>
  );
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label={`Copy ${label}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          /* clipboard unavailable (e.g. insecure context) — user can still select the text */
        }
      }}
      className="shrink-0 border border-[var(--color-brand)] px-3 py-1 text-sm font-medium text-[var(--color-brand)] transition-colors hover:bg-[var(--color-brand)] hover:text-white"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function DetailRow({ label, value, copy }: { label: string; value: string; copy?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#E8DDD0] py-3 last:border-0">
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-wider text-[var(--color-text-light)]">{label}</p>
        <p className="break-words text-base font-medium text-black">{value}</p>
      </div>
      {copy && <CopyButton value={value} label={label} />}
    </div>
  );
}

export default function PaymentFlow() {
  const [form, setForm] = useState({ name: "", phone: "", reference: "", amount: "" });
  const [method, setMethod] = useState<Method>("upi");
  const [utr, setUtr] = useState("");

  const amountNum = Number.parseFloat(form.amount);
  const detailsValid =
    form.name.trim().length > 1 &&
    form.phone.replace(/\D/g, "").length >= 10 &&
    Number.isFinite(amountNum) &&
    amountNum > 0;

  const methodLabel = method === "upi" ? "UPI" : "bank transfer";
  const configured = method === "upi" ? isUpiConfigured() : isBankConfigured();
  const refText = form.reference.trim() ? ` against ${form.reference.trim()}` : "";
  const who = `Name: ${form.name.trim()}\nPhone: ${form.phone.trim()}`;

  const requestMsg = `Hello ${SITE.name}, I would like to pay ${rupees(amountNum)}${refText} by ${methodLabel}. Please share the payment details.\n${who}`;
  const confirmMsg = `Hello ${SITE.name}, I have paid ${rupees(amountNum)}${refText} by ${methodLabel}.\nTransaction reference (UTR): ${utr.trim()}\n${who}`;

  const upiLink = isUpiConfigured()
    ? `upi://pay?pa=${encodeURIComponent(PAYMENT.upiId.trim())}&pn=${encodeURIComponent(
        PAYMENT.payeeName
      )}&am=${Number.isFinite(amountNum) ? amountNum.toFixed(2) : ""}&cu=INR&tn=${encodeURIComponent(
        form.reference.trim() || "Order payment"
      )}`
    : "";

  const utrValid = utr.trim().length >= 6;

  return (
    <div className="flex flex-col gap-10">
      {/* Step 1 — details */}
      <section aria-labelledby="pay-step-1">
        <StepHeading n={1} id="pay-step-1" title="Your payment details" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="pay-name" className={labelClass}>Full Name</label>
            <input
              id="pay-name"
              type="text"
              autoComplete="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="pay-phone" className={labelClass}>Phone Number</label>
            <input
              id="pay-phone"
              type="tel"
              autoComplete="tel"
              placeholder="Enter your phone number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="pay-ref" className={labelClass}>
              Quotation / Order No.{" "}
              <span className="text-base font-normal [font-variant-caps:normal] text-[#868686]">(optional)</span>
            </label>
            <input
              id="pay-ref"
              type="text"
              placeholder="e.g. the number on your quotation"
              value={form.reference}
              onChange={(e) => setForm({ ...form, reference: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="pay-amount" className={labelClass}>Amount to Pay (₹)</label>
            <input
              id="pay-amount"
              type="number"
              inputMode="decimal"
              min="1"
              step="0.01"
              placeholder="Enter the amount in rupees"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>
      </section>

      {/* Step 2 — pay */}
      <section aria-labelledby="pay-step-2">
        <StepHeading n={2} id="pay-step-2" title="Pay by UPI or bank transfer" />
        <div className="flex flex-col gap-5">
          <fieldset className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <legend className="sr-only">Payment method</legend>
            {(
              [
                { id: "upi", title: "UPI", sub: "GPay, PhonePe, Paytm, BHIM" },
                { id: "bank", title: "Bank transfer", sub: "NEFT / RTGS / IMPS" },
              ] as { id: Method; title: string; sub: string }[]
            ).map((m) => (
              <label
                key={m.id}
                className={`flex cursor-pointer flex-col gap-0.5 border px-5 py-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--color-brand)] ${
                  method === m.id
                    ? "border-[var(--color-brand)] bg-[#F8EACC]"
                    : "border-[#E8DDD0] bg-white hover:border-[var(--color-brand)]"
                }`}
              >
                <input
                  type="radio"
                  name="pay-method"
                  className="sr-only"
                  checked={method === m.id}
                  onChange={() => setMethod(m.id)}
                />
                <span className="text-lg font-semibold text-[#2B3A2E]">{m.title}</span>
                <span className="text-sm text-[#58534F]">{m.sub}</span>
              </label>
            ))}
          </fieldset>

          {!detailsValid ? (
            <p className="border border-dashed border-[#E8DDD0] bg-white px-5 py-4 text-base text-[#58534F]">
              Fill in your name, phone number and the amount above to see how to pay.
            </p>
          ) : configured ? (
            <div className="border border-[#E8DDD0] bg-white px-5 py-3">
              <p className="py-2 text-base text-[var(--color-text)]">
                Pay <strong>{rupees(amountNum)}</strong> using the details below
                {form.reference.trim() ? <> and quote <strong>{form.reference.trim()}</strong> as the reference</> : null}.
              </p>
              {method === "upi" ? (
                <>
                  <DetailRow label="UPI ID" value={PAYMENT.upiId.trim()} copy />
                  <DetailRow label="Payee name" value={PAYMENT.payeeName} />
                  <DetailRow label="Amount" value={rupees(amountNum)} />
                  <div className="flex flex-col gap-2 py-4">
                    <a href={upiLink} className={`${primaryBtn} sm:self-start`}>
                      Open my UPI app
                    </a>
                    <p className="text-sm text-[#58534F]">
                      On a computer? Copy the UPI ID and pay from the UPI app on your phone.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <DetailRow label="Account name" value={PAYMENT.bank.accountName} copy />
                  <DetailRow label="Bank" value={PAYMENT.bank.bankName} />
                  <DetailRow label="Account number" value={PAYMENT.bank.accountNumber} copy />
                  <DetailRow label="IFSC code" value={PAYMENT.bank.ifsc} copy />
                  {PAYMENT.bank.branch.trim() !== "" && (
                    <DetailRow label="Branch" value={PAYMENT.bank.branch} />
                  )}
                  <DetailRow label="Amount" value={rupees(amountNum)} />
                </>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-4 border border-[#E8DDD0] bg-white px-5 py-5">
              <p className="text-base leading-[1.5] text-[var(--color-text)]">
                Our team shares the {methodLabel} details directly so you always pay the right
                account. Tap the button and we will send them to you on WhatsApp.
              </p>
              <a
                href={waLink(requestMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${primaryBtn} sm:self-start`}
              >
                Request {methodLabel} details on WhatsApp
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Step 3 — confirm */}
      <section aria-labelledby="pay-step-3">
        <StepHeading n={3} id="pay-step-3" title="Send us your payment confirmation" />
        <div className="flex flex-col gap-5">
          <div>
            <label htmlFor="pay-utr" className={labelClass}>
              Transaction Reference (UTR)
            </label>
            <input
              id="pay-utr"
              type="text"
              placeholder="Enter the UTR / transaction ID from your payment app or bank"
              value={utr}
              onChange={(e) => setUtr(e.target.value)}
              disabled={!detailsValid}
              className={`${inputClass} disabled:cursor-not-allowed disabled:bg-[#F3F0EA]`}
            />
          </div>
          {detailsValid && utrValid ? (
            <a
              href={waLink(confirmMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${primaryBtn} sm:self-start`}
            >
              Send confirmation on WhatsApp
            </a>
          ) : (
            <button
              type="button"
              disabled
              className={`${primaryBtn} cursor-not-allowed opacity-50 hover:bg-[var(--color-brand)] hover:text-white sm:self-start`}
            >
              Send confirmation on WhatsApp
            </button>
          )}
          <p className="text-sm leading-[1.5] text-[#58534F]">
            This page does not take money or store anything. Your details are only used to
            prepare the WhatsApp message that you choose to send to our team.
          </p>
        </div>
      </section>
    </div>
  );
}

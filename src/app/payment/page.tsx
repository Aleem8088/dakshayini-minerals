import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import PaymentFlow from "@/components/PaymentFlow";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Make a Payment | Dakshayani Minerals",
  description:
    "Pay for your Dakshayani Minerals order by UPI or bank transfer and send our team the confirmation in a few simple steps.",
  alternates: { canonical: "/payment" },
};

const steps = [
  {
    title: "Get your quotation",
    text: "Share the material, quantity and delivery location with our team to receive your quotation.",
  },
  {
    title: "Enter your payment details",
    text: "Add your name, phone number, quotation or order number, and the amount you are paying.",
  },
  {
    title: "Pay by UPI or bank transfer",
    text: "Use the payment details shown here, or the ones our team shares with you on WhatsApp.",
  },
  {
    title: "Send your confirmation",
    text: "Enter the transaction reference (UTR) and send it to us on WhatsApp so we can match the payment to your order.",
  },
];

export default function PaymentPage() {
  return (
    <>
      <PageHero
        title="Make a Payment"
        subtitle="Pay for your order by UPI or bank transfer, then send us the confirmation in a few simple steps."
        image="/images/hero-bg.jpg"
      />

      <section className="w-full bg-white px-6 md:px-[100px] py-16 md:py-[80px]">
        <div className="mx-auto max-w-[1240px]">
          <ScrollReveal>
            <div className="bg-[var(--color-cream)] border border-[#F8EACC] p-6 sm:p-10">
              <div className="flex flex-col gap-10 lg:flex-row lg:gap-12">
                {/* How it works */}
                <div className="flex flex-col gap-6 lg:w-[380px] shrink-0">
                  <h2 className="small-caps text-3xl sm:text-[40px] font-semibold leading-[1.2] text-[var(--color-dark-green)]">
                    How It Works
                  </h2>
                  <ol className="flex flex-col gap-5">
                    {steps.map((s, i) => (
                      <li key={s.title} className="flex gap-4">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--color-brand)] text-base font-semibold text-[var(--color-brand)]">
                          {i + 1}
                        </span>
                        <div className="flex flex-col gap-1">
                          <p className="text-lg font-medium text-[#2B3A2E]">{s.title}</p>
                          <p className="text-base leading-[1.45] text-[var(--color-text)]">{s.text}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <p className="border-l-[3px] border-[#D9823A] bg-white px-4 py-3 text-sm leading-[1.5] text-[var(--color-text)]">
                    Pay only to the account details shown on this page or shared by our team
                    directly. If you are unsure, call us on{" "}
                    <a href={`tel:+${SITE.whatsapp}`} className="font-medium text-black underline">
                      {SITE.phoneDisplay}
                    </a>{" "}
                    before paying.
                  </p>
                </div>

                {/* Payment flow */}
                <div className="min-w-0 flex-1">
                  <PaymentFlow />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

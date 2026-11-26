import ScrollReveal from "./ScrollReveal";
import { faqs } from "@/lib/faqs";

export default function FaqSection() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.list ? `${f.a} ${f.list.join(", ")}.` : f.a,
      },
    })),
  };

  return (
    <section
      id="faqs"
      className="w-full bg-[var(--color-cream)] px-6 md:px-[100px] py-16 md:py-[80px]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto flex max-w-[1240px] flex-col gap-10 lg:flex-row lg:gap-16">
        <ScrollReveal className="flex flex-col gap-3 lg:w-[400px] lg:shrink-0">
          <h2 className="small-caps text-3xl sm:text-[40px] font-semibold leading-[1.2] text-[var(--color-dark-green)]">
            Frequently Asked Questions
          </h2>
          <p className="text-base leading-relaxed text-[var(--color-text)]">
            Quick answers about our products, ordering, and delivery. Can&apos;t find
            what you need? Send us an enquiry and our team will help.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={100} className="flex-1">
          <div className="border-t border-[#E8DDD0]">
            {faqs.map((f, i) => (
              <details key={f.q} className="group border-b border-[#E8DDD0]">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 text-left text-lg font-medium text-[#2B3A2E] marker:hidden [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="mr-2 text-[var(--color-brand)]">Q{i + 1}.</span>
                    {f.q}
                  </span>
                  <svg
                    className="mt-1 h-5 w-5 shrink-0 text-[var(--color-brand)] transition-transform duration-300 group-open:rotate-45"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <div className="pb-5 text-base leading-[1.5] text-[var(--color-text)]">
                  <p>{f.a}</p>
                  {f.list && (
                    <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2">
                      {f.list.map((item) => (
                        <li key={item} className="flex items-center gap-3">
                          <span className="h-[7px] w-[7px] shrink-0 bg-[var(--color-brand)]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </details>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

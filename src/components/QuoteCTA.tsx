import Link from "next/link";
import ArrowIcon from "./ArrowIcon";
import { SITE, telHref, whatsappHref } from "@/lib/site";

/** End-of-page call to action: enquiry form, WhatsApp, or call. */
export default function QuoteCTA({
  title = "Need a Quote for Your Project?",
}: {
  title?: string;
}) {
  return (
    <section className="w-full bg-[var(--color-dark-green)] px-6 md:px-[100px] py-14 md:py-[72px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex max-w-[640px] flex-col gap-3">
          <h2 className="small-caps text-3xl sm:text-[40px] font-semibold leading-[1.2] text-white">
            {title}
          </h2>
          <p className="text-base sm:text-lg leading-[1.5] text-white/80">
            Share the material, quantity and delivery location. Our team will get back to
            you within 24 hours with pricing and availability.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="small-caps inline-flex items-center gap-3 border border-[var(--color-brand)] bg-[var(--color-brand)] px-5 py-3 text-base font-medium text-white transition-colors duration-300 hover:bg-white hover:border-white hover:text-[var(--color-brand)]"
          >
            Send an Enquiry
            <ArrowIcon />
          </Link>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="small-caps inline-flex items-center border border-white px-5 py-3 text-base font-medium text-white transition-colors duration-300 hover:bg-white hover:text-[var(--color-dark-green)]"
          >
            WhatsApp Us
          </a>
          <a
            href={telHref}
            className="small-caps inline-flex items-center border border-white/40 px-5 py-3 text-base font-medium text-white transition-colors duration-300 hover:bg-white hover:text-[var(--color-dark-green)]"
          >
            Call {SITE.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

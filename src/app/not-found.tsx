import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | Dakshayani Minerals",
  robots: { index: false },
};

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Our Products" },
  { href: "/plants", label: "Our Plants" },
  { href: "/contact", label: "Contact Us" },
];

export default function NotFound() {
  return (
    <section className="w-full bg-[var(--color-cream)] px-6 md:px-[100px] pt-[160px] pb-24 md:pt-[200px] md:pb-[120px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6">
        <p className="small-caps text-xl font-medium text-[var(--color-brand)]">Error 404</p>
        <h1 className="text-4xl sm:text-[48px] font-medium leading-[1.2] text-[#2B3A2E]">
          We couldn&apos;t find that page.
        </h1>
        <p className="max-w-[560px] text-lg leading-[1.5] text-[#333]">
          The link may be out of date, or the page may have moved. Try one of these
          instead:
        </p>
        <div className="flex flex-wrap gap-3">
          {links.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className={`small-caps border border-[var(--color-brand)] px-5 py-3 text-base font-medium transition-colors duration-300 ${
                i === 0
                  ? "bg-[var(--color-brand)] text-white hover:bg-white hover:text-[var(--color-brand)]"
                  : "text-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

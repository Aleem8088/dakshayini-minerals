import Link from "next/link";
import Image from "next/image";
import { SITE, mailHref, telHref, whatsappHref } from "@/lib/site";
import { FacebookIcon, GlobeIcon, InstagramIcon } from "./SocialIcons";

const iconBtn =
  "flex h-10 w-10 items-center justify-center border border-[#D7D7D7] text-[#333] transition-colors duration-300 hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-white";

export default function Footer() {
  return (
    <footer className="w-full bg-white px-6 md:px-[100px] pt-[60px] pb-[40px]">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.5fr] lg:gap-16">
          <div className="order-last lg:order-1 flex flex-col gap-5 sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt=""
                width={52}
                height={52}
                className="h-[52px] w-[52px] shrink-0 border border-black/10"
              />
              <span className="flex flex-col gap-[4.9px]">
                <span className="font-[family-name:var(--font-barlow-condensed)] text-2xl text-black">
                  {SITE.name}
                </span>
                <span className="text-xs tracking-[0.2em] text-[#474747]">
                  MANUFACTURED SAND AND AGGREGATES
                </span>
              </span>
            </Link>
            <p className="text-base text-[var(--color-text)] leading-relaxed">
              Supplying high quality manufactured sand and aggregates to
              Bangalore&apos;s construction industry from three strategically
              located crushing plants.
            </p>
            <div className="flex flex-col gap-3">
              <p className="small-caps text-lg font-medium text-black">Follow Us</p>
              <div className="flex gap-3">
                <a
                  href={SITE.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Dakshayani Minerals on Instagram"
                  className={iconBtn}
                >
                  <InstagramIcon />
                </a>
                <a
                  href={SITE.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Dakshayani Minerals on Facebook"
                  className={iconBtn}
                >
                  <FacebookIcon />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:order-2 flex flex-col gap-5">
            <h4 className="small-caps text-xl font-medium text-black">Products</h4>
            <div className="flex flex-col gap-5">
              {[
                { label: "Fine Aggregates", href: "/products" },
                { label: "Coarse Aggregates", href: "/products" },
                { label: "Road Construction Materials", href: "/products" },
              ].map((link) => (
                <Link key={link.label} href={link.href} className="text-base text-[var(--color-text)] hover:text-black transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:order-3 flex flex-col gap-5">
            <h4 className="small-caps text-xl font-medium text-black">Contact</h4>
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-1.5">
                <img src="/icons/footer-location.svg" alt="" className="mt-0.5 w-[18px] h-[18px] shrink-0" />
                <span className="text-base text-[var(--color-text)] leading-[1.3]">
                  #1, &ldquo;Patel&apos;s Inn Club &amp; Resort&rdquo;, 15th Cross, 2nd Block,
                  Govindraj Gardens, RT Nagar, Bangalore - 560032
                </span>
              </div>
              <a href={telHref} className="flex items-center gap-1.5 group">
                <img src="/icons/footer-phone.svg" alt="" className="w-[18px] h-[18px] shrink-0" />
                <span className="text-base text-[var(--color-text)] group-hover:text-black">{SITE.phoneDisplay}</span>
              </a>
              <a href={mailHref()} className="flex items-center gap-1.5 group">
                <img src="/icons/footer-email.svg" alt="" className="w-[18px] h-[18px] shrink-0" />
                <span className="text-base text-[var(--color-text)] group-hover:text-black break-all">{SITE.email}</span>
              </a>
              <div className="flex items-center gap-1.5">
                <img src="/icons/footer-clock.svg" alt="" className="w-[18px] h-[18px] shrink-0" />
                <span className="text-base text-[var(--color-text)]">{SITE.hours}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="small-caps border border-[var(--color-brand)] bg-[var(--color-brand)] px-4 py-2 text-base font-medium text-white transition-colors duration-300 hover:bg-white hover:text-[var(--color-brand)]"
                >
                  WhatsApp Us
                </a>
                <Link
                  href="/payment"
                  className="small-caps border border-[var(--color-brand)] px-4 py-2 text-base font-medium text-[var(--color-brand)] transition-colors duration-300 hover:bg-[var(--color-brand)] hover:text-white"
                >
                  Make a Payment
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-black/10 pt-6 lg:flex-row lg:items-center lg:gap-8">
          <p className="small-caps shrink-0 text-lg font-medium text-black">Our Other Businesses</p>
          <ul className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-x-10">
            {SITE.groupBusinesses.map((b) => (
              <li key={b.name} className="flex items-center gap-3">
                <a
                  href={b.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-base text-[var(--color-text)] underline-offset-4 hover:text-black hover:underline"
                >
                  <GlobeIcon />
                  {b.name}
                </a>
                <a
                  href={b.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${b.name} on Instagram`}
                  className="flex h-8 w-8 items-center justify-center border border-[#D7D7D7] text-[#333] transition-colors duration-300 hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-white"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 pt-6 border-t border-black/10">
          <p className="text-sm text-[#3d3d3d]">
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

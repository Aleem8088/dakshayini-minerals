"use client";

import { useState } from "react";
import Image from "@/components/BlurImage";
import { productCategories } from "@/lib/products";

export default function ProductsCatalog() {
  const [active, setActive] = useState(0);
  const cat = productCategories[active];

  return (
    <section className="w-full bg-[var(--color-cream)] px-6 md:px-[100px] py-16 md:py-[80px]">
      <div className="mx-auto max-w-[1240px] flex flex-col gap-10">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="small-caps text-3xl sm:text-[40px] font-semibold leading-[1.2] text-[#2B3A2E]">
            Discover Our Products
          </h2>
          <p className="max-w-[505px] text-base leading-[1.4] text-[#333]">
            Machine crushed and screened aggregates with controlled particle size
            distribution and minimal flakiness.
          </p>
        </div>

        <div className="flex flex-col items-center gap-10">
          <div className="flex flex-wrap justify-center gap-4 sm:gap-5">
            {productCategories.map((c, i) => (
              <button
                key={c.id}
                onClick={() => setActive(i)}
                className={`h-11 px-6 text-base sm:text-lg font-medium transition-colors duration-300 ${
                  active === i
                    ? "bg-[var(--color-brand)] text-white border border-[var(--color-brand)]"
                    : "bg-white text-[#333] border border-[#A2A2A2] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]"
                }`}
              >
                {c.tab}
              </button>
            ))}
          </div>

          <div key={cat.id} className="animate-fade-in flex w-full flex-col gap-10">
            <div className="relative h-[260px] w-full overflow-hidden sm:h-[415px]">
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                loading="lazy"
                sizes="(max-width: 1280px) 100vw, 1240px"
                className="object-cover"
                key={cat.id}
              />
            </div>

            <div className="flex flex-col gap-12 md:gap-[60px]">
              <div className="flex flex-col gap-2">
                <h3 className="text-3xl sm:text-[40px] font-semibold text-[#2B3A2E]">
                  {cat.title}
                </h3>
                <p className="text-base leading-[1.4] text-[#333]">{cat.subtitle}</p>
              </div>

              <div className="flex flex-col gap-6">
                <h4 className="text-2xl sm:text-[28px] font-semibold text-[#2B3A2E]">
                  Products
                </h4>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {cat.items.map((item) => (
                    <article
                      key={item.id}
                      className="flex flex-col overflow-hidden border border-[#E8DDD0] bg-white"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden">
                        <Image
                          src={item.image}
                          alt={`${item.name} – product photograph`}
                          fill
                          loading="lazy"
                          sizes="(max-width: 768px) 100vw, 610px"
                          className="object-cover"
                        />
                        <span className="absolute left-3 top-3 z-10 bg-[var(--color-brand)] px-3.5 py-1.5 text-lg font-semibold leading-none text-white shadow-sm">
                          {item.label}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
                        <h5 className="text-xl sm:text-2xl font-semibold text-[#2B3A2E]">
                          {item.name}
                        </h5>
                        <p className="text-base leading-[1.5] text-[#333]">
                          {item.description}
                        </p>
                        <p className="mt-auto border-t border-[#E8DDD0] pt-3 text-sm leading-[1.5] text-[#333]">
                          <span className="small-caps mr-1 text-base font-semibold text-[var(--color-brand)]">
                            Common uses:
                          </span>
                          {item.commonUses}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

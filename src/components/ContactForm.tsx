"use client";

import { useId, useState } from "react";
import ScrollReveal from "./ScrollReveal";
import { materialGroups } from "@/lib/products";
import { SITE, mailHref, telHref, whatsappHref } from "@/lib/site";

const inputClass =
  "w-full px-4 py-3 border border-[#E8DDD0] text-base placeholder:text-[#868686] focus:outline-none focus:border-[var(--color-brand)] transition-colors bg-white";
const labelClass = "small-caps block text-xl font-medium text-[#2B3A2E] mb-2";

const empty = { name: "", phone: "", email: "", company: "", description: "" };

/** "M-Sand", "Coarse Aggregates – 20 mm", ... for the enquiry message. */
function materialNames(values: string[]) {
  return materialGroups.flatMap((g) =>
    g.options
      .filter((o) => values.includes(o.value))
      .map((o) => (g.group === "Coarse Aggregates" ? `${o.label} aggregates` : o.label))
  );
}

export default function ContactForm() {
  const id = useId();
  const [formData, setFormData] = useState(empty);
  const [materials, setMaterials] = useState<string[]>([]);
  const [materialError, setMaterialError] = useState(false);
  /** Set once an enquiry has been prepared: links to send it. */
  const [sent, setSent] = useState<{ wa: string; mail: string } | null>(null);

  const set = (k: keyof typeof empty) => (e: { target: { value: string } }) => {
    setSent(null);
    setFormData({ ...formData, [k]: e.target.value });
  };

  const toggleMaterial = (value: string) => {
    setMaterialError(false);
    setSent(null);
    setMaterials((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (materials.length === 0) {
      setMaterialError(true);
      return;
    }
    const f = {
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      company: formData.company.trim(),
      description: formData.description.trim(),
    };
    const lines: (string | null)[] = [
      `Hello ${SITE.name}, I would like a quotation.`,
      "",
      `Name: ${f.name}`,
      f.phone ? `Phone: ${f.phone}` : null,
      `Email: ${f.email}`,
      f.company ? `Company: ${f.company}` : null,
      `Materials: ${materialNames(materials).join(", ")}`,
      f.description ? `Details: ${f.description}` : null,
    ];
    const text = lines.filter((l): l is string => l !== null).join("\n");
    const links = { wa: whatsappHref(text), mail: mailHref("Quotation enquiry", text) };
    setSent(links);
    window.open(links.wa, "_blank", "noopener,noreferrer");
  };

  const reset = () => {
    setFormData(empty);
    setMaterials([]);
    setSent(null);
  };

  return (
    <section className="w-full bg-white px-6 md:px-[100px] py-16 md:py-[80px]">
      <div className="mx-auto max-w-[1240px]">
        <ScrollReveal>
          <div className="bg-[var(--color-cream)] border border-[#F8EACC] p-6 sm:p-10">
            <div className="flex flex-col gap-10 lg:flex-row lg:gap-10">
              {/* Left Info */}
              <div className="flex flex-col gap-4 lg:w-[400px] shrink-0">
                <h2 className="small-caps text-3xl sm:text-[40px] font-semibold leading-[1.2] text-[var(--color-dark-green)]">
                  Ready to Supply Your Next Project?
                </h2>
                <p className="text-base text-[var(--color-text)] leading-relaxed">
                  Tell us the materials you need and we&apos;ll get back to you within
                  24 hours. Your enquiry opens in WhatsApp, ready to send to our team.
                </p>
                <div className="flex flex-col gap-2 pt-2 text-base text-[var(--color-text)]">
                  <p className="text-sm font-medium text-[#58534F]">Prefer to talk?</p>
                  <a href={telHref} className="font-medium text-black underline-offset-4 hover:underline">
                    Call {SITE.phoneDisplay}
                  </a>
                  <a href={mailHref()} className="font-medium text-black underline-offset-4 hover:underline break-all">
                    {SITE.email}
                  </a>
                </div>
              </div>

              {/* Right Form */}
              <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor={`${id}-name`} className={labelClass}>
                      Full Name
                    </label>
                    <input
                      id={`${id}-name`}
                      type="text"
                      autoComplete="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={set("name")}
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor={`${id}-phone`} className={labelClass}>
                      Phone Number
                    </label>
                    <input
                      id={`${id}-phone`}
                      type="tel"
                      autoComplete="tel"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={set("phone")}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor={`${id}-email`} className={labelClass}>
                      Email Address
                    </label>
                    <input
                      id={`${id}-email`}
                      type="email"
                      autoComplete="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={set("email")}
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor={`${id}-company`} className={labelClass}>
                      Company Name
                    </label>
                    <input
                      id={`${id}-company`}
                      type="text"
                      autoComplete="organization"
                      placeholder="Enter company name"
                      value={formData.company}
                      onChange={set("company")}
                      className={inputClass}
                    />
                  </div>
                </div>

                <fieldset>
                  <legend className="small-caps block text-xl font-medium text-[#2B3A2E] mb-2">
                    Materials Required{" "}
                    <span className="text-base font-normal [font-variant-caps:normal] text-[#868686]">
                      (select one or more)
                    </span>
                  </legend>
                  <div className="flex flex-col gap-4">
                    {materialGroups.map((g) => (
                      <div key={g.group}>
                        <p className="mb-2 text-sm font-medium text-[#58534F]">{g.group}</p>
                        <div className="flex flex-wrap gap-2.5">
                          {g.options.map((o) => {
                            const checked = materials.includes(o.value);
                            return (
                              <label
                                key={o.value}
                                className={`cursor-pointer select-none border px-4 py-2 text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--color-brand)] ${
                                  checked
                                    ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-white"
                                    : "border-[#E8DDD0] bg-white text-[#333] hover:border-[var(--color-brand)]"
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  className="sr-only"
                                  checked={checked}
                                  onChange={() => toggleMaterial(o.value)}
                                />
                                {o.label}
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-[#58534F]" aria-live="polite">
                    {materials.length > 0
                      ? `${materials.length} material${materials.length > 1 ? "s" : ""} selected`
                      : "Pick every material you need in this enquiry."}
                  </p>
                  {materialError && (
                    <p role="alert" className="mt-1 text-sm font-medium text-red-600">
                      Please select at least one material.
                    </p>
                  )}
                </fieldset>

                <div>
                  <label htmlFor={`${id}-desc`} className={labelClass}>
                    Description
                  </label>
                  <textarea
                    id={`${id}-desc`}
                    placeholder="Quantity, delivery location, timeline…"
                    rows={5}
                    value={formData.description}
                    onChange={set("description")}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {sent ? (
                  <div role="status" className="flex flex-col gap-3 border border-[var(--color-brand)] bg-white p-5">
                    <p className="text-base font-medium text-[#2B3A2E]">
                      Your enquiry is ready in WhatsApp — press send there to reach our team.
                    </p>
                    <p className="text-sm text-[#58534F]">
                      WhatsApp didn&apos;t open, or you&apos;d rather use email?
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={sent.wa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[var(--color-brand)] px-4 py-2.5 text-sm font-medium text-white border border-[var(--color-brand)] hover:bg-white hover:text-[var(--color-brand)] transition-colors"
                      >
                        Open WhatsApp again
                      </a>
                      <a
                        href={sent.mail}
                        className="border border-[var(--color-brand)] px-4 py-2.5 text-sm font-medium text-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-white transition-colors"
                      >
                        Send by email instead
                      </a>
                      <button
                        type="button"
                        onClick={reset}
                        className="px-2 py-2.5 text-sm font-medium text-[#58534F] underline underline-offset-4 hover:text-black"
                      >
                        Start a new enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="w-full bg-[var(--color-brand)] text-white font-medium text-base py-4 border border-[var(--color-brand)] hover:bg-white hover:text-[var(--color-brand)] transition-colors duration-300"
                  >
                    Send Enquiry
                  </button>
                )}
              </form>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

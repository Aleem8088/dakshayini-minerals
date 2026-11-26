"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";
import { materialGroups } from "@/lib/products";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    description: "",
  });
  const [materials, setMaterials] = useState<string[]>([]);
  const [materialError, setMaterialError] = useState(false);

  const toggleMaterial = (value: string) => {
    setMaterialError(false);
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
    alert("Thank you! We will get back to you within 24 hours.");
    setFormData({ name: "", phone: "", email: "", company: "", description: "" });
    setMaterials([]);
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
                  Fill in the form and we&apos;ll get back to you within 24
                  hours.
                </p>
              </div>

              {/* Right Form */}
              <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="small-caps block text-xl font-medium text-[#2B3A2E] mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border border-[#E8DDD0] text-base placeholder:text-[#868686] focus:outline-none focus:border-[var(--color-brand)] transition-colors bg-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="small-caps block text-xl font-medium text-[#2B3A2E] mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-[#E8DDD0] text-base placeholder:text-[#868686] focus:outline-none focus:border-[var(--color-brand)] transition-colors bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="small-caps block text-xl font-medium text-[#2B3A2E] mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-[#E8DDD0] text-base placeholder:text-[#868686] focus:outline-none focus:border-[var(--color-brand)] transition-colors bg-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="small-caps block text-xl font-medium text-[#2B3A2E] mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter company name"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 border border-[#E8DDD0] text-base placeholder:text-[#868686] focus:outline-none focus:border-[var(--color-brand)] transition-colors bg-white"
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
                  <label className="small-caps block text-xl font-medium text-[#2B3A2E] mb-2">
                    Description
                  </label>
                  <textarea
                    placeholder="Describe your requirements"
                    rows={5}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-3 border border-[#E8DDD0] text-base placeholder:text-[#868686] focus:outline-none focus:border-[var(--color-brand)] transition-colors resize-none bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[var(--color-brand)] text-white font-medium text-base py-4 border border-[var(--color-brand)] hover:bg-white hover:text-[var(--color-brand)] transition-colors duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

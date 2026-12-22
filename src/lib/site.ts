/** Business contact details used across the site (footer, forms, payment page, SEO). */
export const SITE = {
  name: "Dakshayani Minerals",
  url: "https://dakshayaniminerals.com",
  email: "dakshayanimsand@gmail.com",
  phoneDisplay: "+91 9108438243",
  /** International format without "+" — used for wa.me and tel: links. */
  whatsapp: "919108438243",
  hours: "Mon–Sat: 8AM – 6PM",
  address: {
    street: "#1, “Patel’s Inn Club & Resort”, 15th Cross, 2nd Block, Govindraj Gardens, RT Nagar",
    city: "Bangalore",
    region: "Karnataka",
    postalCode: "560032",
    country: "IN",
  },
  socials: {
    instagram: "https://www.instagram.com/dakshayaniminerals/",
    facebook: "https://www.facebook.com/profile.php?id=61594982077830",
  },
  /** Other businesses of the promoters, shown in the footer. */
  groupBusinesses: [
    {
      name: "Patel’s Inn Club & Resort",
      website: "https://patelsinn.com/",
      instagram: "https://www.instagram.com/patelsinnclub/",
    },
    {
      name: "Amodaa Estates",
      website: "https://amodaaestates.com/",
      instagram: "https://www.instagram.com/amodaa_estates/",
    },
  ],
} as const;

export const telHref = `tel:+${SITE.whatsapp}`;
export const mailHref = (subject?: string, body?: string) => {
  const q = new URLSearchParams();
  if (subject) q.set("subject", subject);
  if (body) q.set("body", body);
  const s = q.toString().replace(/\+/g, "%20");
  return `mailto:${SITE.email}${s ? `?${s}` : ""}`;
};
export const whatsappHref = (text = `Hello ${SITE.name}, I would like to enquire about your materials.`) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

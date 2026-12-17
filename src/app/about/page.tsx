import { Fragment } from "react";
import type { Metadata } from "next";
import Image from "@/components/BlurImage";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "About Us | Dakshayani Minerals",
  description:
    "Learn about Dakshayani Minerals — a fully integrated aggregates and sand processing supplier serving Bangalore's construction industry.",
  alternates: { canonical: "/about" },
};

type Leader = {
  name: string;
  /** Short descriptors shown under the name, separated by dividers. */
  tagline: string[];
  photo: string;
  /** Paragraphs. Text between *asterisks* is rendered in italics. */
  bio: string[];
};

const leaders: Leader[] = [
  {
    name: "Kiran Raj Jain",
    tagline: [
      "Mining Veteran",
      "Industrialist",
      "Vice President, Quarry Owners Association of Karnataka",
    ],
    photo: "/images/leadership/kiran-raj-jain.jpg",
    bio: [
      "Mr. Kiran Raj Jain is a seasoned industrialist with extensive experience across the mining and minerals industry. His entrepreneurial journey spans iron ore exports, M-Sand manufacturing, construction aggregates, grey granite, multi-colour granite and real estate.",
      "Deeply rooted in Karnataka’s industrial landscape, he has successfully established and managed multiple ventures, developing a strong understanding of mineral extraction, processing, supply chains and the broader construction materials ecosystem.",
      "As the serving Vice President of the Quarry Owners Association of Karnataka, he also plays an active role in the state’s quarrying industry, bringing valuable industry insight, relationships and leadership to Dakshayani Minerals.",
    ],
  },
  {
    name: "Srinivas G. Patel",
    tagline: ["Entrepreneur", "Mining & Real Estate"],
    photo: "/images/leadership/srinivas-g-patel.jpg",
    bio: [
      "Mr. Srinivas G. Patel is an experienced entrepreneur with a strong business background spanning real estate and the mining industry. Over the years, he has developed a practical understanding of business operations, project development, resource management and the commercial dynamics of these sectors.",
      "His entrepreneurial approach is rooted in identifying opportunities, building sustainable business relationships and translating industry knowledge into long-term ventures.",
      "At Dakshayani Minerals, he brings a commercially driven perspective, contributing to business development, operational strategy and the company’s continued growth.",
    ],
  },
  {
    name: "Ramesh G. Patel",
    tagline: ["First-Generation Entrepreneur", "Real Estate & Hospitality"],
    photo: "/images/leadership/ramesh-g-patel.jpg",
    bio: [
      "Mr. Ramesh G. Patel is a first-generation entrepreneur whose business journey spans real estate, hospitality and allied industries.",
      "In 1997, he founded *Patel’s Inn Club & Resort* in RT Nagar, Bengaluru, with the vision of establishing one of South India’s pioneering go-karting destinations alongside a privately owned membership club. What began as an entrepreneurial vision evolved into a distinctive hospitality venture, reflecting his ability to identify opportunities and build businesses from the ground up.",
      "Today, he leads a niche real estate enterprise, with interests in land development, hospitality-led projects and curated real estate ventures. His experience in building and managing businesses, navigating complex projects and developing long-standing relationships brings a valuable entrepreneurial perspective to Dakshayani Minerals.",
    ],
  },
];

const philosophy = [
  "We believe that the strength of every structure begins with the quality of the materials that go into building it.",
  "Our commitment extends beyond supplying construction aggregates. It is about maintaining consistent quality, investing in modern processing capabilities, ensuring dependable supply and building relationships founded on trust.",
  "With experienced leadership and a forward-looking approach, Dakshayani Minerals continues to strengthen its position as a dependable partner to builders, contractors, infrastructure developers and the wider construction industry.",
];

const focusAreas = [
  { title: "Reliable Supply", icon: "/icons/focus-supply.svg" },
  { title: "Consistent Quality", icon: "/icons/focus-quality.svg" },
  { title: "Efficient Logistics", icon: "/icons/focus-logistics.svg" },
];

const markets = [
  { title: "Real Estate Developers", image: "/images/market-realestate.jpg" },
  { title: "Infrastructure Contractors", image: "/images/market-infrastructure.jpg" },
  { title: "Commercial Projects", image: "/images/market-commercial.jpg" },
  { title: "Government Infrastructure", image: "/images/market-government.jpg" },
];

/** Renders *text between asterisks* in italics. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("*").map((part, i) =>
        i % 2 === 1 ? (
          <em key={i} className="italic">
            {part}
          </em>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="small-caps text-xl font-medium tracking-wide text-[var(--color-brand)]">
      {children}
    </p>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Driven by Experience. Built for Reliability."
        subtitle="Delivering consistent, high-performance construction materials backed by decades of industry expertise."
        image="/images/about-hero.jpg"
        overlayClass="bg-black/80"
      />

      {/* About Dakshayani Minerals */}
      <section className="w-full bg-[var(--color-cream)] px-6 md:px-[100px] py-16 md:py-[100px]">
        <div className="mx-auto max-w-[1240px]">
          <ScrollReveal>
            <div className="max-w-[1030px] flex flex-col gap-5">
              <Eyebrow>About Dakshayani Minerals</Eyebrow>
              <h2 className="text-3xl sm:text-[40px] font-semibold leading-[1.2] text-[#2B3A2E]">
                Built on Experience. Driven by Trust. Focused on Building the Future.
              </h2>
              <div className="flex flex-col gap-5">
                <p className="text-base sm:text-lg leading-[1.55] text-[#333]">
                  At <strong className="font-semibold">Dakshayani Minerals</strong>, our
                  foundation is built on over 15 years of industry experience,
                  entrepreneurial vision and a commitment to delivering quality
                  construction materials.
                </p>
                <p className="text-base sm:text-lg leading-[1.55] text-[#333]">
                  With diverse backgrounds spanning mining, mineral processing,
                  infrastructure, real estate and hospitality, our partners bring
                  together a wealth of industry knowledge and practical business
                  experience. This collective expertise shapes our approach to
                  responsible operations, quality assurance, reliable supply and
                  long-term business relationships.
                </p>
                <p className="border-l-[3px] border-[#D9823A] pl-5 text-base sm:text-lg leading-[1.55] text-[#333]">
                  From mining and mineral processing to supplying essential
                  construction aggregates, we are driven by one simple philosophy:{" "}
                  <em className="italic font-medium text-[#2B3A2E]">
                    Building strong foundations for the infrastructure that shapes
                    tomorrow.
                  </em>
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Our Leadership */}
      <section
        id="leadership"
        className="w-full bg-white px-6 md:px-[100px] py-16 md:py-[120px]"
      >
        <div className="mx-auto max-w-[1240px] flex flex-col gap-12 md:gap-16">
          <ScrollReveal>
            <div className="flex flex-col gap-3">
              <Eyebrow>Our Leadership</Eyebrow>
              <h2 className="text-3xl sm:text-[40px] font-semibold leading-[1.2] text-[#2B3A2E]">
                The People Behind Dakshayani Minerals
              </h2>
            </div>
          </ScrollReveal>

          <div className="flex flex-col gap-14 md:gap-20">
            {leaders.map((leader, i) => (
              <ScrollReveal key={leader.name} delay={i * 100}>
                <article className="flex flex-col gap-7 lg:flex-row lg:items-start lg:gap-12">
                  <div className="relative aspect-[4/5] w-full max-w-[300px] shrink-0 overflow-hidden border border-[#E8DDD0] bg-[var(--color-cream)] lg:w-[300px]">
                    <Image
                      src={leader.photo}
                      alt={`Portrait of ${leader.name}`}
                      fill
                      loading="lazy"
                      sizes="300px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col gap-5 border-l-[3px] border-[#D9823A] pl-6 lg:pl-8">
                    <div className="flex flex-col gap-2">
                      <h3 className="text-[28px] sm:text-[32px] font-semibold leading-[1.2] text-black">
                        {leader.name}
                      </h3>
                      <ul className="flex flex-wrap gap-2 pt-1">
                        {leader.tagline.map((t) => (
                          <li
                            key={t}
                            className="border border-[#E9B967] bg-[#F8EACC] px-3 py-1 text-sm font-medium leading-[1.4] text-black"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-col gap-3.5">
                      {leader.bio.map((para, j) => (
                        <p key={j} className="text-base sm:text-lg leading-[1.55] text-[#333]">
                          <Rich text={para} />
                        </p>
                      ))}
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="w-full bg-[var(--color-cream)] px-6 md:px-[100px] py-16 md:py-[100px]">
        <div className="mx-auto max-w-[1240px]">
          <ScrollReveal>
            <div className="max-w-[1030px] flex flex-col gap-5">
              <Eyebrow>Our Philosophy</Eyebrow>
              <h2 className="text-3xl sm:text-[40px] font-semibold leading-[1.2] text-[#2B3A2E]">
                Experience That Builds. Quality That Lasts.
              </h2>
              <div className="flex flex-col gap-5">
                {philosophy.map((para, i) => (
                  <p
                    key={i}
                    className={
                      i === 0
                        ? "text-xl sm:text-2xl font-medium leading-[1.4] text-[#2B3A2E]"
                        : "text-base sm:text-lg leading-[1.55] text-[#333]"
                    }
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Our Focus */}
      <section className="w-full bg-white px-6 md:px-[100px] py-16 md:py-[100px]">
        <div className="mx-auto max-w-[1240px] flex flex-col gap-10">
          <ScrollReveal>
            <h2 className="small-caps text-3xl sm:text-[40px] font-medium text-black">
              Our Focus
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {focusAreas.map((area, i) => (
              <div
                key={i}
                className="flex h-full flex-col gap-3 border border-[#BFBFBF] bg-white p-6"
              >
                <img src={area.icon} alt="" className="w-20 h-20" />
                <p className="small-caps text-xl font-medium text-[#444E46]">
                  {area.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Markets Served */}
      <section className="w-full bg-[var(--color-cream)] px-6 md:px-[100px] py-16 md:py-[100px]">
        <div className="mx-auto max-w-[1240px] flex flex-col gap-8">
          <ScrollReveal>
            <h2 className="small-caps text-3xl sm:text-[40px] font-medium text-black">
              Markets Served
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {markets.map((market, i) => (
              <div
                key={i}
                className="flex h-full flex-col gap-3.5 overflow-hidden border border-[#E8DDD0] bg-white pb-4"
              >
                <div className="relative h-[190px] w-full overflow-hidden">
                  <Image
                    src={market.image}
                    alt={market.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 295px"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <p className="px-4 text-xl font-medium text-black">
                  {market.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

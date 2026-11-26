export type ProductItem = {
  id: string;
  /** Card title. */
  name: string;
  /** Short size / grade label shown on the product photo. */
  label: string;
  image: string;
  description: string;
  commonUses: string;
};

export type ProductCategory = {
  id: string;
  tab: string;
  title: string;
  subtitle: string;
  image: string;
  items: ProductItem[];
};

export const productCategories: ProductCategory[] = [
  {
    id: "fine-aggregates",
    tab: "Fine Aggregates",
    title: "Fine Aggregates",
    subtitle:
      "Fine, uniformly graded sand processed for surface applications. Ensures smooth finish, reduced cracking, and strong adhesion in plastering and finishing layers.",
    image: "/images/products/fine-aggregates.jpg",
    items: [
      {
        id: "m-sand",
        name: "M-Sand – Manufactured Sand",
        label: "M-Sand",
        image: "/images/products/m-sand.jpg",
        description:
          "M-Sand is produced by crushing and processing rock into sand-sized particles. It is used as an alternative to natural sand in concrete and suitable masonry mixes, depending on the supplied grading.",
        commonUses:
          "Concrete production, RCC work, and masonry mixes where the specified grade is suitable.",
      },
      {
        id: "p-sand",
        name: "P-Sand – Plastering Sand",
        label: "P-Sand",
        image: "/images/products/p-sand.jpg",
        description:
          "P-Sand is manufactured sand processed to a finer grading for plastering applications. It is mixed with cement and water to plaster walls and ceilings. Its finer texture helps create a smooth, even surface ready for painting.",
        commonUses: "Internal and external wall plastering.",
      },
    ],
  },
  {
    id: "coarse-aggregates",
    tab: "Coarse Aggregates",
    title: "Coarse Aggregates",
    subtitle:
      "Machine-crushed and screened aggregates with controlled particle size distribution and minimal flakiness.",
    image: "/images/products/coarse-aggregates.jpg",
    items: [
      {
        id: "agg-6mm",
        name: "6 mm Aggregates",
        label: "6 mm",
        image: "/images/products/agg-6mm.jpg",
        description:
          "Small-sized crushed stones are used where a finer coarse aggregate is required. It can be incorporated into specified concrete mixes and manufactured concrete products.",
        commonUses:
          "Concrete blocks, pavers and selected precast products, subject to mix requirements.",
      },
      {
        id: "agg-12mm",
        name: "12 mm Aggregates",
        label: "12 mm",
        image: "/images/products/agg-12mm.jpg",
        description:
          "Crushed stone used in concrete mixes requiring smaller coarse aggregate. Selection depends on the concrete element dimensions, reinforcement spacing, and mix design. Their size helps concrete fit around closely spaced reinforcement. They are often combined with other aggregate sizes to achieve the required mix.",
        commonUses: "RCC, precast components and other specified concrete mixes.",
      },
      {
        id: "agg-20mm",
        name: "20 mm Aggregates",
        label: "20 mm",
        image: "/images/products/agg-20mm.jpg",
        description:
          "Crushed stone is commonly used as coarse aggregate in structural concrete. It is combined with sand, cement, and water according to the specified concrete mix design.",
        commonUses: "RCC slabs, beams, columns and foundations.",
      },
      {
        id: "agg-40mm",
        name: "40 mm Aggregates",
        label: "40 mm",
        image: "/images/products/agg-40mm.jpg",
        description:
          "Larger crushed stone used in applications that permit a bigger aggregate size. Suitability depends on the required grading, layer design, or concrete specification.",
        commonUses: "Mass concrete, drainage layers and specified civil works.",
      },
    ],
  },
  {
    id: "road-construction-materials",
    tab: "Road Construction Materials",
    title: "Road Construction Materials",
    subtitle: "Engineered materials for load distribution and pavement strength.",
    image: "/images/products/road-construction.jpg",
    items: [
      {
        id: "wmm",
        name: "WMM – Wet Mix Macadam",
        label: "WMM",
        image: "/images/products/wmm.jpg",
        description:
          "WMM is a graded mixture of crushed stones and fine particles mixed with water before laying. It is spread and compacted to form a strong, stable base beneath the road surface. This layer helps distribute traffic loads and supports the asphalt layers above.",
        commonUses:
          "Road base and sub-base layers, as specified in the pavement design.",
      },
      {
        id: "gsb",
        name: "GSB – Granular Sub-Base",
        label: "GSB",
        image: "/images/products/gsb.jpg",
        description:
          "GSB is a graded mixture of granular materials laid over the prepared soil to form the lower foundation of a road. It provides a stable platform for the road base and helps spread loads onto the ground below. Properly specified GSB also supports drainage and helps prevent fine soil from entering the upper layers.",
        commonUses:
          "Used to support roads, highways, pavements, and heavy-duty floors.",
      },
    ],
  },
];

export type MaterialGroup = {
  group: string;
  options: { value: string; label: string }[];
};

/**
 * Materials a customer can pick on the enquiry form. Built from the product
 * catalogue so the two never drift apart. W-Sand is still offered on the form
 * (the plants/process pages list it) even though it is not on the products page.
 */
export const materialGroups: MaterialGroup[] = productCategories.map((c) => ({
  group: c.tab,
  options: c.items.map((i) => ({ value: i.id, label: i.label })),
}));
materialGroups[0].options.push({ value: "w-sand", label: "W-Sand" });

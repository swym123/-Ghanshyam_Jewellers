import ring1 from "@/assets/ring-1.jpg";
import ring2 from "@/assets/ring-2.jpg";
import necklace1 from "@/assets/necklace-1.jpg";
import necklace2 from "@/assets/necklace-2.jpg";
import earring1 from "@/assets/earring-1.jpg";
import earring2 from "@/assets/earring-2.jpg";
import bracelet1 from "@/assets/bracelet-1.jpg";
import bracelet2 from "@/assets/bracelet-2.jpg";

/** Boutique contact details — frontend only, no backend required. */
export const BOUTIQUE = {
  name: "Ghanshyam Jewellers",
  tagline: "Timeless Jewellery for Every Occasion💎 Bridal | Daily Wear | Custom Design",
  whatsapp: "919499759901",
  instagram: "ghanshyamjewels.in",
  email: "contact@ghanshyamjewels.in",
  phone: "+91 94997 59901",
  address: "Surendranagar, Gujarat📍| Since 1998",
  mapsQuery: "Surendranagar, Gujarat",
  hours: [
    { day: "Monday – Saturday", time: "10:00 – 20:00" },
    { day: "Sunday", time: "Closed" },
  ],
};

export type CategoryDef = {
  slug: string;
  name: string;
  blurb: string;
  image: string;
};

export const CATEGORIES: CategoryDef[] = [
  {
    slug: "rings",
    name: "Rings",
    blurb: "Solitaires, sculptural bands and heirloom settings.",
    image: ring1,
  },
  {
    slug: "necklaces",
    name: "Necklaces",
    blurb: "Everyday chains to statement diamond rivieres.",
    image: necklace2,
  },
  {
    slug: "earrings",
    name: "Earrings",
    blurb: "Hoops, studs and drops in warm 18K gold.",
    image: earring1,
  },
  {
    slug: "bracelets",
    name: "Bracelets",
    blurb: "Tennis lines and polished bangles, built to last.",
    image: bracelet1,
  },
];

export type Product = {
  id: string;
  title: string;
  description: string;
  categorySlug: string;
  category: string;
  price: string | null;
  material: string;
  purity: string;
  image: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "aurora-solitaire",
    title: "Aurora Solitaire Ring",
    description:
      "A brilliant-cut centre stone lifted on a tapered 18K gold band. Hand-set in our atelier with a knife-edge shank for a lighter silhouette on the finger.",
    categorySlug: "rings",
    category: "Rings",
    price: "₹2,05,000",
    material: "18K Yellow Gold · 0.70ct Diamond",
    purity: "IGI certified · VS clarity",
    image: ring1,
  },
  {
    id: "monolith-band",
    title: "Monolith Wide Band",
    description:
      "A substantial brushed band with a mirror-polished interior. Deliberately plain, deliberately heavy — a modern signet without the crest.",
    categorySlug: "rings",
    category: "Rings",
    price: "₹95,000",
    material: "22K Gold",
    purity: "916 hallmarked",
    image: ring2,
  },
  {
    id: "petit-cercle",
    title: "Petit Cercle Pendant",
    description:
      "A softly rounded circle pendant on a fine cable chain. Designed for daily wear and easy layering with longer pieces.",
    categorySlug: "necklaces",
    category: "Necklaces",
    price: "₹51,000",
    material: "18K Gold",
    purity: "750 hallmarked",
    image: necklace1,
  },
  {
    id: "riviere-drape",
    title: "Rivière Drape Necklace",
    description:
      "Two graduated lines of pear and marquise stones falling into a single drop. Our most requested piece for weddings and receptions.",
    categorySlug: "necklaces",
    category: "Necklaces",
    price: null,
    material: "18K Gold · 4.2ct Diamonds",
    purity: "IGI certified · VVS–VS clarity",
    image: necklace2,
  },
  {
    id: "torsade-hoops",
    title: "Torsade Hoops",
    description:
      "Twisted and smooth hoops paired in one profile, finished with a secure hinged clasp. Light enough to forget you are wearing them.",
    categorySlug: "earrings",
    category: "Earrings",
    price: "₹61,000",
    material: "18K Gold",
    purity: "750 hallmarked",
    image: earring1,
  },
  {
    id: "lumiere-drops",
    title: "Lumière Drop Earrings",
    description:
      "Pear-cut stones suspended beneath a round brilliant on a slim wire. A quiet, elongating drop for evening.",
    categorySlug: "earrings",
    category: "Earrings",
    price: "₹1,56,000",
    material: "18K Gold · 2.1ct Diamonds",
    purity: "IGI certified · VS clarity",
    image: earring2,
  },
  {
    id: "eternel-tennis",
    title: "Éternel Tennis Bracelet",
    description:
      "A continuous line of matched brilliants in four-prong settings, with a double-locking clasp for security.",
    categorySlug: "bracelets",
    category: "Bracelets",
    price: "₹2,69,000",
    material: "18K Gold · 3.0ct Diamonds",
    purity: "IGI certified · VS clarity",
    image: bracelet1,
  },
  {
    id: "meridian-bangle",
    title: "Meridian Bangle",
    description:
      "A perfectly round solid bangle with a seamless join. Slips on, stays put, and stacks beautifully in threes.",
    categorySlug: "bracelets",
    category: "Bracelets",
    price: "₹81,000",
    material: "22K Gold",
    purity: "916 hallmarked",
    image: bracelet2,
  },
];

export type Review = {
  id: string;
  productId: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
};

export const SEED_REVIEWS: Review[] = [
  {
    id: "r1",
    productId: "aurora-solitaire",
    name: "Amelia R.",
    rating: 5,
    comment:
      "The setting is even finer in person. They resized it in two days and the certificate was ready at pickup.",
    date: "2026-05-18",
  },
  {
    id: "r2",
    productId: "aurora-solitaire",
    name: "Daniel K.",
    rating: 5,
    comment: "Bought this as a proposal ring. Honest pricing, no pressure, beautiful result.",
    date: "2026-04-02",
  },
  {
    id: "r3",
    productId: "riviere-drape",
    name: "Priya M.",
    rating: 5,
    comment: "Wore it for our reception and it photographed unbelievably well.",
    date: "2026-06-11",
  },
  {
    id: "r4",
    productId: "torsade-hoops",
    name: "Sofia L.",
    rating: 4,
    comment: "My everyday hoops now. Slightly larger than I expected but I love them.",
    date: "2026-03-27",
  },
  {
    id: "r5",
    productId: "eternel-tennis",
    name: "Grace T.",
    rating: 5,
    comment: "The clasp feels genuinely secure — that was my only worry and it is solved.",
    date: "2026-02-09",
  },
  {
    id: "r6",
    productId: "meridian-bangle",
    name: "Hannah W.",
    rating: 5,
    comment: "Simple, heavy, flawless finish. Stacked it with two I already owned.",
    date: "2026-01-22",
  },
  {
    id: "r7",
    productId: "petit-cercle",
    name: "Noor A.",
    rating: 4,
    comment: "Delicate and understated. The chain length was exactly as described.",
    date: "2026-05-30",
  },
];

export function categoryBySlug(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug.toLowerCase());
}

export function productsByCategory(slug: string) {
  return PRODUCTS.filter((p) => p.categorySlug === slug.toLowerCase());
}

export function productById(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

export function whatsappLink(subject?: string) {
  const message = subject
    ? `Hi Ghanshyam Jewellers, I would like to inquire about ${subject}.`
    : "Hi Ghanshyam Jewellers, I would like to make an inquiry.";
  return `https://wa.me/${BOUTIQUE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function instagramLink() {
  return `https://instagram.com/${BOUTIQUE.instagram}`;
}

export function mapsLink() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    BOUTIQUE.mapsQuery,
  )}`;
}

export function averageRating(reviews: Review[]) {
  if (reviews.length === 0) return 0;
  return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
}

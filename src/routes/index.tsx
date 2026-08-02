import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown } from "lucide-react";

import heroImage from "@/assets/hero-jewelry.jpg";
import { CatalogGrid } from "@/components/CatalogGrid";
import { CategoryCard } from "@/components/CategoryCard";
import { Button } from "@/components/ui/button";
import { BOUTIQUE, CATEGORIES } from "@/lib/catalog";

const TITLE = "Ghanshyam Jewellers — Fine Jewellery Catalogue";
const DESCRIPTION =
  "Explore rings, necklaces, earrings and bracelets in hallmarked 18K and 22K gold with certified diamonds. Browse the catalogue and inquire on WhatsApp.";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search["q"] === "string" ? (search["q"] as string) : undefined,
  }),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: Index,
});

function Index() {
  const { q } = Route.useSearch();

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border">
        <img
          src={heroImage}
          alt="Diamond and gold necklace resting on cream silk"
          width={1920}
          height={1088}
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/90 to-background/20" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="max-w-xl">
            <span className="eyebrow">Est. 1998 · Goldsmith Quarter</span>
            <h1 className="mt-4 text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Jewellery made to be remembered
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
              {BOUTIQUE.tagline} Every piece is hand-finished in hallmarked gold with certified
              stones — priced transparently, sold without pressure.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" className="gap-2 rounded-full font-semibold">
                <a href="#catalog">
                  Explore Catalog
                  <ArrowDown className="size-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-xl">
          <span className="eyebrow">Shop by category</span>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Four collections, one standard
          </h2>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>

      <section
        id="catalog"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-8 sm:px-6 lg:px-8"
      >
        <div className="mb-8 max-w-xl">
          <span className="eyebrow">The catalogue</span>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Every piece in the atelier
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Filter by collection or search by metal and stone. Tap any piece for full specs,
            reviews and a direct WhatsApp inquiry.
          </p>
        </div>
        <CatalogGrid initialSearch={q ?? ""} />
      </section>
    </>
  );
}

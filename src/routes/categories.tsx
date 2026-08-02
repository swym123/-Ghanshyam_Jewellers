import { createFileRoute } from "@tanstack/react-router";

import { CategoryCard } from "@/components/CategoryCard";
import { CATEGORIES, productsByCategory } from "@/lib/catalog";

const TITLE = "Collections — Ghanshyam Jewellers";
const DESCRIPTION =
  "Browse Ghanshyam Jewellers collections: rings, necklaces, earrings and bracelets in hallmarked 18K and 22K gold.";

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: CategoriesPage,
});

function CategoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="max-w-xl">
        <span className="eyebrow">Collections</span>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Browse by category
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Four focused collections, each hand-finished in our atelier and documented with
          certification you can verify.
        </p>
      </header>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((category) => (
          <div key={category.slug}>
            <CategoryCard category={category} />
            <p className="mt-3 text-xs font-medium text-muted-foreground">
              {productsByCategory(category.slug).length} pieces
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

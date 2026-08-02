import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import { Input } from "@/components/ui/input";
import { ProductCard } from "@/components/ProductCard";
import { ProductModal } from "@/components/ProductModal";
import { CATEGORIES, PRODUCTS, type Product } from "@/lib/catalog";
import { cn } from "@/lib/utils";

type Props = {
  initialSearch?: string;
  /** When set, the grid is locked to one category and filter tabs are hidden. */
  lockedCategory?: string;
  showFilters?: boolean;
};

export function CatalogGrid({ initialSearch = "", lockedCategory, showFilters = true }: Props) {
  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState(lockedCategory ?? "all");
  const [selected, setSelected] = useState<Product | null>(null);

  const activeCategory = lockedCategory ?? category;

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesCategory = activeCategory === "all" || p.categorySlug === activeCategory;
      const matchesTerm =
        !term ||
        [p.title, p.material, p.description, p.category, p.purity].some((field) =>
          field.toLowerCase().includes(term),
        );
      return matchesCategory && matchesTerm;
    });
  }, [search, activeCategory]);

  return (
    <div>
      <div
        className={cn(
          "grid gap-4",
          showFilters ? "sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center" : "",
        )}
      >
        <div className="relative max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, metal or stone"
            aria-label="Search products"
            className="h-11 rounded-full bg-card pl-10"
          />
        </div>

        {showFilters && (
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            {[{ slug: "all", name: "All" }, ...CATEGORIES].map((tab) => (
              <button
                key={tab.slug}
                type="button"
                onClick={() => setCategory(tab.slug)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
                  activeCategory === tab.slug
                    ? "border-gold bg-gold/15 text-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-gold/50 hover:text-foreground",
                )}
              >
                {tab.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="py-20 text-center text-sm text-muted-foreground">
          No pieces match your search just yet.
        </p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={() => setSelected(product)}
            />
          ))}
        </div>
      )}

      <ProductModal product={selected} onOpenChange={(open) => !open && setSelected(null)} />
    </div>
  );
}

import { Link } from "@tanstack/react-router";

import type { CategoryDef } from "@/lib/catalog";

export function CategoryCard({ category }: { category: CategoryDef }) {
  return (
    <Link
      to="/category/$categoryName"
      params={{ categoryName: category.slug }}
      className="group relative block overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow duration-300 hover:shadow-lift focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <div className="aspect-4/5 overflow-hidden bg-muted sm:aspect-3/4">
        <img
          src={category.image}
          alt={`${category.name} collection`}
          loading="lazy"
          width={1000}
          height={1250}
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-foreground/80 via-foreground/25 to-transparent p-5 pt-14">
        <h3 className="text-lg font-semibold text-background">{category.name}</h3>
        <p className="mt-1 line-clamp-2 text-xs text-background/75">{category.blurb}</p>
      </div>
    </Link>
  );
}

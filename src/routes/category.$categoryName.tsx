import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

import { CatalogGrid } from "@/components/CatalogGrid";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { categoryBySlug, productsByCategory } from "@/lib/catalog";

export const Route = createFileRoute("/category/$categoryName")({
  loader: ({ params }) => {
    const category = categoryBySlug(params.categoryName);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Collection not found — Ghanshyam Jewellers" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${loaderData.category.name} Collection — Ghanshyam Jewellers`;
    const description = `${loaderData.category.blurb} Browse the Ghanshyam Jewellers ${loaderData.category.name.toLowerCase()} collection in hallmarked gold with certified stones.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useLoaderData();
  const count = productsByCategory(category.slug).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/">Home</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>
            <ChevronRight />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/categories">Categories</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>
            <ChevronRight />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage>{category.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <header className="mt-8 mb-10 overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_18rem] md:items-center">
          <div className="p-6 sm:p-10">
            <span className="eyebrow">{count} pieces available</span>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              {category.name} Collection
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              {category.blurb}
            </p>
          </div>
          <div className="hidden h-full md:block">
            <img
              src={category.image}
              alt={`${category.name} collection`}
              loading="lazy"
              width={1000}
              height={1250}
              className="size-full object-cover"
            />
          </div>
        </div>
      </header>

      <CatalogGrid lockedCategory={category.slug} showFilters={false} />
    </div>
  );
}

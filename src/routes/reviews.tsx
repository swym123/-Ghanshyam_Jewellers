import { createFileRoute, Link } from "@tanstack/react-router";
import { Quote } from "lucide-react";

import { StarRating } from "@/components/StarRating";
import { averageRating, productById } from "@/lib/catalog";
import { useReviews } from "@/lib/reviews-store";

const TITLE = "Customer Reviews — Ghanshyam Jewellers";
const DESCRIPTION =
  "Real customer reviews and star ratings across the Ghanshyam Jewellers catalogue — craftsmanship, service, resizing and certification.";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: ReviewsPage,
});

function ReviewsPage() {
  const reviews = useReviews();
  const avg = averageRating(reviews);
  const fiveStar = reviews.filter((r) => r.rating === 5).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="max-w-xl">
        <span className="eyebrow">Testimonials</span>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          What our customers say
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Ratings aggregated across every piece in the catalogue. Reviews are submitted from the
          product pages.
        </p>
      </header>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Average rating", value: avg.toFixed(1) },
          { label: "Total reviews", value: String(reviews.length) },
          { label: "Five-star reviews", value: String(fiveStar) },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-border bg-card p-6 shadow-soft"
          >
            <p className="text-3xl font-semibold tracking-tight">{stat.value}</p>
            <p className="mt-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => {
          const product = productById(review.productId);
          return (
            <article
              key={review.id}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-soft transition-shadow duration-300 hover:shadow-lift"
            >
              <Quote className="size-5 text-gold" />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground">
                {review.comment}
              </p>
              <div className="mt-5 border-t border-border pt-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-semibold">{review.name}</span>
                  <StarRating value={review.rating} size={13} />
                </div>
                {product && (
                  <Link
                    to="/category/$categoryName"
                    params={{ categoryName: product.categorySlug }}
                    className="mt-1 block truncate text-xs text-muted-foreground transition-colors hover:text-gold"
                  >
                    {product.title}
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/StarRating";
import { averageRating, type Product } from "@/lib/catalog";
import { useReviews } from "@/lib/reviews-store";

export function ProductCard({ product, onClick }: { product: Product; onClick: () => void }) {
  const allReviews = useReviews();
  const reviews = allReviews.filter((r) => r.productId === product.id);
  const avg = averageRating(reviews);

  return (
    <button
      type="button"
      onClick={onClick}
      className="group block w-full text-left focus-visible:outline-none"
    >
      <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lift group-focus-visible:ring-2 group-focus-visible:ring-ring">
        <div className="aspect-4/5 overflow-hidden bg-muted">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            width={1000}
            height={1250}
            className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>
        <div className="space-y-3 p-5">
          <div className="flex items-center justify-between gap-2">
            <Badge
              variant="outline"
              className="border-gold/40 bg-accent text-[0.65rem] font-semibold tracking-widest text-foreground uppercase"
            >
              {product.category}
            </Badge>
            {reviews.length > 0 && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <StarRating value={avg} size={12} />
                {avg.toFixed(1)}
              </span>
            )}
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-foreground">{product.title}</h3>
            <p className="mt-1 truncate text-sm text-muted-foreground">{product.material}</p>
          </div>
          <p className="pt-1 text-sm font-semibold text-foreground">
            {product.price ?? <span className="text-gold">Price on request</span>}
          </p>
        </div>
      </article>
    </button>
  );
}

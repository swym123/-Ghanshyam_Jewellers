import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { StarRating } from "@/components/StarRating";
import { averageRating, whatsappLink, type Product } from "@/lib/catalog";
import { addReview, useReviews } from "@/lib/reviews-store";

export function ProductModal({
  product,
  onOpenChange,
}: {
  product: Product | null;
  onOpenChange: (open: boolean) => void;
}) {
  const allReviews = useReviews();
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  useEffect(() => {
    setName("");
    setRating(0);
    setComment("");
  }, [product?.id]);

  const reviews = product ? allReviews.filter((r) => r.productId === product.id) : [];
  const avg = averageRating(reviews);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!product) return;
    if (!name.trim()) {
      toast.error("Please add your name");
      return;
    }
    if (rating < 1) {
      toast.error("Please pick a rating");
      return;
    }
    addReview({ productId: product.id, name: name.trim(), rating, comment: comment.trim() });
    toast.success("Thank you for your review");
    setName("");
    setRating(0);
    setComment("");
  }

  return (
    <Dialog open={Boolean(product)} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] gap-0 overflow-y-auto rounded-2xl p-0 sm:max-w-4xl">
        {product && (
          <div className="grid md:grid-cols-2">
            <div className="bg-muted md:sticky md:top-0 md:self-start">
              <img
                src={product.image}
                alt={product.title}
                width={1000}
                height={1250}
                className="aspect-square size-full object-cover md:aspect-4/5"
              />
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <div className="space-y-3">
                <Badge
                  variant="outline"
                  className="border-gold/40 bg-accent text-[0.65rem] font-semibold tracking-widest uppercase"
                >
                  {product.category}
                </Badge>
                <DialogTitle className="text-2xl font-semibold tracking-tight">
                  {product.title}
                </DialogTitle>
                <div className="flex items-center gap-2">
                  <StarRating value={avg} size={14} />
                  <span className="text-xs text-muted-foreground">
                    {reviews.length > 0
                      ? `${avg.toFixed(1)} · ${reviews.length} review${reviews.length > 1 ? "s" : ""}`
                      : "No reviews yet"}
                  </span>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {product.description}
              </p>

              <dl className="grid grid-cols-2 gap-5 rounded-xl border border-border bg-secondary/60 p-4 text-sm">
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-[0.6rem] font-semibold tracking-luxe text-muted-foreground uppercase">
                    Material
                  </dt>
                  <dd className="mt-1 font-medium">{product.material}</dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-[0.6rem] font-semibold tracking-luxe text-muted-foreground uppercase">
                    Certification
                  </dt>
                  <dd className="mt-1 font-medium">{product.purity}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-[0.6rem] font-semibold tracking-luxe text-muted-foreground uppercase">
                    Price
                  </dt>
                  <dd className="mt-1 font-semibold">{product.price ?? "On request"}</dd>
                </div>
              </dl>

              <Button asChild className="w-full gap-2 rounded-full font-semibold">
                <a
                  href={whatsappLink(product.title)}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <MessageCircle className="size-4" />
                  Inquire via WhatsApp
                </a>
              </Button>

              <section className="space-y-4 border-t border-border pt-6">
                <h3 className="text-sm font-semibold">Customer reviews</h3>
                {reviews.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    Be the first to share your thoughts.
                  </p>
                ) : (
                  <ul className="space-y-3">
                    {reviews.map((review) => (
                      <li key={review.id} className="rounded-xl bg-secondary/70 p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium">{review.name}</span>
                          <StarRating value={review.rating} size={12} />
                        </div>
                        {review.comment && (
                          <p className="mt-2 text-sm text-muted-foreground">{review.comment}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                )}

                <form onSubmit={submit} className="space-y-3 border-t border-border pt-4">
                  <p className="text-[0.6rem] font-semibold tracking-luxe text-muted-foreground uppercase">
                    Write a review
                  </p>
                  <Input
                    value={name}
                    maxLength={80}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                  />
                  <StarRating value={rating} onChange={setRating} size={22} />
                  <Textarea
                    value={comment}
                    maxLength={1000}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your experience"
                    rows={3}
                  />
                  <Button type="submit" variant="outline" className="rounded-full font-medium">
                    Submit review
                  </Button>
                </form>
              </section>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

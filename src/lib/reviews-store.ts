import { useSyncExternalStore } from "react";

import { SEED_REVIEWS, type Review } from "@/lib/catalog";

let reviews: Review[] = [...SEED_REVIEWS];
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return reviews;
}

/** Session-only review store — no backend, resets on reload. */
export function useReviews() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function addReview(review: Omit<Review, "id" | "date">) {
  reviews = [
    {
      ...review,
      id: `local-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
    },
    ...reviews,
  ];
  emit();
}

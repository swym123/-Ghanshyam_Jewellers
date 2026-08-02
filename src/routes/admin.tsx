import { createFileRoute, Link } from "@tanstack/react-router";
import { Lock } from "lucide-react";

import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Portal — Ghanshyam Jewellers" },
      {
        name: "description",
        content: "Staff portal for the Ghanshyam Jewellers catalogue.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16">
      <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-soft">
        <div className="mx-auto grid size-12 place-items-center rounded-full bg-accent text-gold">
          <Lock className="size-5" />
        </div>
        <h1 className="mt-5 text-xl font-semibold tracking-tight">Admin portal</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          The catalogue is currently frontend-only, so there is no sign-in or dashboard wired up
          yet. Add a backend later to manage products, images and reviews from here.
        </p>
        <Button asChild variant="outline" className="mt-6 rounded-full font-semibold">
          <Link to="/">Back to catalogue</Link>
        </Button>
      </div>
    </div>
  );
}

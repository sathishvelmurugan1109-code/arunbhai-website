import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { PRIMARY_WA, PRODUCTS } from "@/lib/site-data";
import materialsImg from "@/assets/materials.jpg";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — M Sand, Cement, Jalli, Bricks & Precast | A. Santhiya" },
      {
        name: "description",
        content:
          "M sand, P sand, cement, jalli in ½/¾/1½ inch sizes, gravel, red soil, bricks, precast cement rings & poles. Wholesale & retail on ECR.",
      },
      { property: "og:title", content: "Products — A. Santhiya Building Materials" },
      { property: "og:description", content: "Sand, cement, jalli, bricks and precast — wholesale & retail." },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border/50">
        <img src={materialsImg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        <div className="relative mx-auto max-w-4xl px-6 py-28 text-center">
          <div className="text-xs uppercase tracking-[0.3em] text-primary">Products</div>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl">
            Everything your <span className="text-gradient-gold">site</span> needs.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Sand, cement, aggregates, bricks and precast — supplied in single loads or by the truckload. Message us
            for today's rates and delivery timing.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((p) => (
              <article
                key={p.name}
                className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card p-8 transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-gold"
              >
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-luxury opacity-15 blur-2xl transition-opacity group-hover:opacity-40" />
                <div className="relative">
                  <div className="font-display text-sm uppercase tracking-[0.25em] text-primary">{p.tamil}</div>
                  <h2 className="mt-2 font-display text-3xl">{p.name}</h2>
                  <p className="mt-4 text-muted-foreground">{p.desc}</p>
                  <a
                    href={`https://wa.me/${PRIMARY_WA}?text=${encodeURIComponent(`Hi, I'd like a quote for ${p.name}.`)}`}
                    target="_blank"
                    rel="noopener"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                  >
                    <MessageCircle className="h-4 w-4" /> Get a quote
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

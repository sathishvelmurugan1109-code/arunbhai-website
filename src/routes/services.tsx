import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Truck } from "lucide-react";
import { PRIMARY_WA, SERVICES } from "@/lib/site-data";
import servicesImg from "@/assets/services.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — JCB, Tipper & Tractor Rental, Compound Wall | A. Santhiya" },
      {
        name: "description",
        content:
          "Hire JCB, tipper and tractor by the day. Turnkey compound wall, wire fencing and gate work across ECR and Keezhaputhupattu.",
      },
      { property: "og:title", content: "Services — A. Santhiya Building Materials" },
      {
        property: "og:description",
        content: "Equipment rental, compound wall, fencing and gate work on ECR.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border/50">
        <img src={servicesImg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        <div className="relative mx-auto max-w-4xl px-6 py-28 text-center">
          <div className="text-xs uppercase tracking-[0.3em] text-primary">Services</div>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl">
            Rental &amp; <span className="text-gradient-gold">construction</span>.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Beyond materials, we run a well-maintained rental fleet and take on compound wall, fencing and gate work
            end to end.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <article
                key={s.name}
                className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card p-8 transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-ember"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-gold text-primary-foreground shadow-gold">
                  <Truck className="h-5 w-5" />
                </div>
                <h2 className="mt-6 font-display text-2xl">{s.name}</h2>
                <p className="mt-3 text-muted-foreground">{s.desc}</p>
                <a
                  href={`https://wa.me/${PRIMARY_WA}?text=${encodeURIComponent(`Hi, I'd like to book ${s.name}.`)}`}
                  target="_blank"
                  rel="noopener"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                  <MessageCircle className="h-4 w-4" /> Book on WhatsApp
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

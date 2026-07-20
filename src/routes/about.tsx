import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Truck, Sparkles, MapPin, Award, HeartHandshake } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About A. Santhiya Building Materials — Trusted ECR Supplier" },
      {
        name: "description",
        content:
          "Family-run building materials & equipment rental supplier on ECR Main Road, Keezhaputhupattu. Proprietors A. Anbu and A. M. Arun, MBA.",
      },
      { property: "og:title", content: "About A. Santhiya Building Materials" },
      { property: "og:description", content: "Family-run building materials supplier on ECR." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="relative">
      <section className="border-b border-border/50 py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="text-xs uppercase tracking-[0.3em] text-primary">About Us</div>
          <h1 className="mt-4 font-display text-5xl leading-tight sm:text-6xl">
            A <span className="text-gradient-gold">family name</span> on every load.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            A. Santhiya Building Materials has grown from a modest yard on ECR Main Road into a trusted destination
            for construction materials, precast items and heavy equipment rental — serving homeowners, contractors
            and large-scale builders across the coast.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2">
          {[
            { name: "A. Anbu", role: "Proprietor", bio: "Runs the yard and material sourcing personally — the first name customers hear when they call." },
            { name: "A. M. Arun, MBA", role: "Proprietor", bio: "Leads operations, logistics and equipment rental — bringing modern process to a traditional trade." },
          ].map((o) => (
            <div key={o.name} className="rounded-3xl border border-border/60 bg-card p-10 shadow-ember">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-gradient-gold font-display text-2xl text-primary-foreground shadow-gold">
                {o.name[0]}
              </div>
              <div className="mt-6 font-display text-3xl">{o.name}</div>
              <div className="mt-1 text-xs uppercase tracking-[0.25em] text-primary">{o.role}</div>
              <p className="mt-4 text-muted-foreground">{o.bio}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border/50 bg-gradient-dark py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <div className="text-xs uppercase tracking-[0.3em] text-primary">What we stand for</div>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Values that show up on site.</h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: ShieldCheck, title: "Quality First", desc: "Materials we'd use on our own homes — sourced from proven quarries and brands." },
              { icon: Truck, title: "On-Time Delivery", desc: "We commit to a slot and we keep it. Your work shouldn't wait on materials." },
              { icon: HeartHandshake, title: "Fair Pricing", desc: "One honest quote for wholesale or retail. No last-minute surprises." },
              { icon: Award, title: "Trusted on ECR", desc: "Word-of-mouth business grown over years of consistent, reliable service." },
              { icon: Sparkles, title: "Personal Service", desc: "Deal directly with the owners — every order tracked personally." },
              { icon: MapPin, title: "Local Knowledge", desc: "We know ECR's sites, routes and access — deliveries land where they should." },
            ].map((v) => (
              <div
                key={v.title}
                className="group rounded-2xl border border-border/60 bg-card p-8 transition-all hover:-translate-y-1 hover:border-primary/60"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-gold text-primary-foreground shadow-gold">
                  <v.icon className="h-5 w-5" />
                </div>
                <div className="mt-6 font-display text-2xl">{v.title}</div>
                <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

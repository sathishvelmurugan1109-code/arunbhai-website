import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, MessageCircle, ArrowRight, Truck, ShieldCheck, Sparkles, MapPin } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import materialsImg from "@/assets/materials.jpg";
import servicesImg from "@/assets/services.jpg";
import { PHONES, PRIMARY_WA, PRODUCTS, SERVICES, USPS } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A. Santhiya Building Materials — Premium Sand, Cement & JCB Rental on ECR" },
      {
        name: "description",
        content:
          "Trusted supplier of M sand, cement, jalli, bricks & precast on ECR Main Road. JCB, tipper and tractor rental. Call 63691 28375.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="JCB and tipper truck at construction materials yard at sunset"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/20" />
        </div>
        <div className="relative mx-auto grid min-h-[92vh] max-w-7xl items-center px-6 py-24">
          <div className="max-w-2xl animate-fade-in">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background/40 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-primary backdrop-blur">
              <Sparkles className="h-3 w-3" /> Est. Trusted on ECR
            </div>
            <h1 className="mt-6 font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
              <span className="text-gradient-gold">A. Santhiya</span>
              <br />
              <span className="text-foreground">Building Materials</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
              Your trusted partner in quality building materials, precast items and heavy equipment rental —
              delivered anywhere on ECR.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={`https://wa.me/${PRIMARY_WA}`}
                target="_blank"
                rel="noopener"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3 text-sm font-semibold text-primary-foreground shadow-gold transition-transform hover:scale-105"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Now
              </a>
              <a
                href={`tel:+91${PHONES[0].replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-background/40 px-7 py-3 text-sm font-semibold text-primary backdrop-blur transition-colors hover:bg-primary/10"
              >
                <Phone className="h-4 w-4" /> {PHONES[0]}
              </a>
            </div>
            <div className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-border/50 pt-8">
              <Stat kpi="20+" label="Materials & Precast" />
              <Stat kpi="3" label="Rental Machines" />
              <Stat kpi="ECR" label="Doorstep Delivery" />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="relative border-t border-border/50 py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-2 md:items-center">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-primary">About Us</div>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
              Two generations of trust in every <span className="text-gradient-gold">load delivered</span>.
            </h2>
            <p className="mt-6 text-muted-foreground">
              A. Santhiya Building Materials is a family-run supplier on ECR Main Road, near Matha Kovil in
              Keezhaputhupattu. Under proprietors <span className="text-primary">A. Anbu</span> and{" "}
              <span className="text-primary">A. M. Arun, MBA</span>, we serve homeowners, contractors and
              large-scale builders with the same care — from a single tipper of jalli to full compound wall
              projects.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Badge icon={<ShieldCheck className="h-4 w-4" />} label="Quality Assured" />
              <Badge icon={<Truck className="h-4 w-4" />} label="Timely Delivery" />
              <Badge icon={<Sparkles className="h-4 w-4" />} label="Wholesale & Retail" />
              <Badge icon={<MapPin className="h-4 w-4" />} label="ECR Doorstep" />
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-luxury opacity-30 blur-2xl" />
            <img
              src={materialsImg}
              alt="Sand, jalli and cement bags"
              loading="lazy"
              className="relative rounded-3xl border border-border/60 object-cover shadow-ember"
            />
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="relative border-t border-border/50 bg-gradient-dark py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-primary">Products</div>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl">Everything your site needs.</h2>
            </div>
            <Link to="/products" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
              See all products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((p) => (
              <ProductCard key={p.name} name={p.name} tamil={p.tamil} desc={p.desc} />
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="relative border-t border-border/50 py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-2 md:items-center">
          <div className="relative order-2 md:order-1">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-luxury opacity-30 blur-2xl" />
            <img
              src={servicesImg}
              alt="Compound wall construction with precast rings and poles"
              loading="lazy"
              className="relative rounded-3xl border border-border/60 object-cover shadow-gold"
            />
          </div>
          <div className="order-1 md:order-2">
            <div className="text-xs uppercase tracking-[0.3em] text-primary">Services</div>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl">
              Beyond materials — <span className="text-gradient-gold">full-site support</span>.
            </h2>
            <p className="mt-6 text-muted-foreground">
              We rent out well-maintained JCBs, tippers and tractors, and take on compound wall, wire fencing and
              gate installation projects across ECR — end to end, with a single point of contact.
            </p>
            <div className="mt-8 grid gap-3">
              {SERVICES.map((s) => (
                <div
                  key={s.name}
                  className="group flex items-start gap-4 rounded-2xl border border-border/60 bg-card/60 p-4 transition-colors hover:border-primary/60"
                >
                  <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gradient-gold" />
                  <div className="min-w-0">
                    <div className="font-medium text-foreground">{s.name}</div>
                    <div className="text-sm text-muted-foreground">{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="relative border-t border-border/50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs uppercase tracking-[0.3em] text-primary">Why Choose Us</div>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">
              Built on <span className="text-gradient-gold">quality, timing and trust</span>.
            </h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {USPS.map((u, i) => (
              <div
                key={u.title}
                className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-8 transition-all hover:-translate-y-1 hover:border-primary/60"
              >
                <div className="font-display text-5xl text-gradient-gold opacity-70">0{i + 1}</div>
                <div className="mt-4 text-lg font-semibold">{u.title}</div>
                <p className="mt-2 text-sm text-muted-foreground">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative border-t border-border/50 bg-gradient-dark py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <div className="text-xs uppercase tracking-[0.3em] text-primary">Testimonials</div>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Trusted by builders on ECR.</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                q: "Delivery was on time and the M sand quality was excellent. Rates were the fairest I got in the area.",
                n: "Ramesh K.",
                r: "Homeowner, Kalapet",
              },
              {
                q: "We rented their JCB for two weeks for a compound wall job. Zero breakdowns and the operator was skilled.",
                n: "Suresh M.",
                r: "Contractor, Pondicherry",
              },
              {
                q: "Bought jalli, bricks and cement rings from Santhiya. Anbu sir handled everything personally — very reliable.",
                n: "Karthik R.",
                r: "Builder, Marakkanam",
              },
            ].map((t) => (
              <figure
                key={t.n}
                className="rounded-2xl border border-border/60 bg-card p-8 transition-transform hover:-translate-y-1"
              >
                <div className="font-display text-4xl leading-none text-primary">"</div>
                <blockquote className="mt-2 text-muted-foreground">{t.q}</blockquote>
                <figcaption className="mt-6 border-t border-border/60 pt-4">
                  <div className="font-medium text-foreground">{t.n}</div>
                  <div className="text-xs text-muted-foreground">{t.r}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="relative border-t border-border/50 py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="relative overflow-hidden rounded-3xl border border-primary/40 p-10 shadow-gold md:p-16">
            <div className="absolute inset-0 bg-gradient-luxury opacity-20" />
            <div className="relative text-center">
              <h2 className="font-display text-4xl sm:text-5xl">
                Ready to <span className="text-gradient-gold">order</span> or get a quote?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                Call or WhatsApp us on any of our three numbers — we'll confirm availability and delivery slot the
                same day.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {PHONES.map((p) => (
                  <a
                    key={p}
                    href={`https://wa.me/91${p.replace(/\s/g, "")}`}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-background/60 px-5 py-2.5 text-sm font-medium text-foreground backdrop-blur transition-colors hover:bg-primary/10"
                  >
                    <MessageCircle className="h-4 w-4 text-primary" /> {p}
                  </a>
                ))}
              </div>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                Or visit our contact page <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ kpi, label }: { kpi: string; label: string }) {
  return (
    <div>
      <div className="font-display text-3xl text-gradient-gold">{kpi}</div>
      <div className="mt-1 text-xs uppercase tracking-[0.15em] text-muted-foreground">{label}</div>
    </div>
  );
}

function Badge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/60 px-4 py-3">
      <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-gold text-primary-foreground">
        {icon}
      </div>
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

function ProductCard({ name, tamil, desc }: { name: string; tamil: string; desc: string }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-gold">
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-gold opacity-10 transition-opacity group-hover:opacity-25" />
      <div className="relative">
        <div className="font-display text-xs uppercase tracking-[0.2em] text-primary">{tamil}</div>
        <div className="mt-2 font-display text-2xl">{name}</div>
        <p className="mt-3 text-sm text-muted-foreground">{desc}</p>
      </div>
    </div>
  );
}

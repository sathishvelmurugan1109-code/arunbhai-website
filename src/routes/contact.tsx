import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, MessageCircle, MapPin, Mail, Send } from "lucide-react";
import { PHONES, PRIMARY_WA } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact A. Santhiya Building Materials — ECR Main Road, Keezhaputhupattu" },
      {
        name: "description",
        content:
          "Call or WhatsApp us on 63691 28375, 95667 97998 or 99944 74423. Visit our yard on ECR Main Road, near Matha Kovil, Keezhaputhupattu.",
      },
      { property: "og:title", content: "Contact — A. Santhiya Building Materials" },
      {
        property: "og:description",
        content: "Call or WhatsApp on ECR Main Road, Keezhaputhupattu.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi, I'm ${form.name} (${form.phone}).%0A${encodeURIComponent(form.message)}`;
    window.open(`https://wa.me/${PRIMARY_WA}?text=${text}`, "_blank");
    setSent(true);
  };

  return (
    <div>
      <section className="border-b border-border/50 py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="text-xs uppercase tracking-[0.3em] text-primary">Contact</div>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl">
            Let's <span className="text-gradient-gold">talk</span>.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Call, WhatsApp or drop by the yard. We usually confirm availability and delivery slots the same day.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-3">
          {PHONES.map((p, i) => (
            <div key={p} className="rounded-3xl border border-border/60 bg-card p-8 transition-all hover:border-primary/60 hover:shadow-gold">
              <div className="text-xs uppercase tracking-[0.25em] text-primary">Line {i + 1}</div>
              <div className="mt-3 font-display text-3xl">{p}</div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`tel:+91${p.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-full border border-primary/50 px-5 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
                >
                  <Phone className="h-4 w-4" /> Call
                </a>
                <a
                  href={`https://wa.me/91${p.replace(/\s/g, "")}`}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-5 py-2 text-sm font-semibold text-primary-foreground shadow-gold"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl">Visit the yard</h2>
            <div className="mt-6 space-y-4 text-muted-foreground">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-primary" />
                <div>
                  ECR Main Road, near Matha Kovil,
                  <br />
                  Keezhaputhupattu, Tamil Nadu
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 text-primary" />
                <div>Working hours: Mon – Sat, 7:00 AM – 8:00 PM</div>
              </div>
            </div>
            <div className="mt-8 overflow-hidden rounded-3xl border border-border/60 shadow-ember">
              <iframe
                title="Location map"
                src="https://www.google.com/maps?q=Keezhaputhupattu%20ECR&output=embed"
                loading="lazy"
                className="h-72 w-full"
              />
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="rounded-3xl border border-border/60 bg-card p-8 shadow-ember"
          >
            <h2 className="font-display text-3xl">Send an enquiry</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              We'll open WhatsApp with your message pre-filled — reply lands on our primary line.
            </p>
            <div className="mt-6 space-y-4">
              <Field label="Your name">
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="Full name"
                />
              </Field>
              <Field label="Phone">
                <input
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="+91 ..."
                />
              </Field>
              <Field label="Message">
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="What material or service do you need?"
                />
              </Field>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-sm font-semibold text-primary-foreground shadow-gold transition-transform hover:scale-[1.02]"
              >
                <Send className="h-4 w-4" /> Send on WhatsApp
              </button>
              {sent && (
                <p className="text-center text-xs text-primary">
                  Opening WhatsApp… if it didn't open, tap any number above.
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

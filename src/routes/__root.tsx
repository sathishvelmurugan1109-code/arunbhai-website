import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

const PHONES = ["63691 28375", "95667 97998", "99944 74423"];
const PRIMARY_WA = "916369128375";

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/products", label: "Products" },
    { to: "/services", label: "Services" },
    { to: "/contact", label: "Contact" },
  ] as const;
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-gold font-display text-lg font-bold text-primary-foreground shadow-gold">
            A
          </div>
          <div className="min-w-0">
            <div className="font-display text-lg leading-tight tracking-wide text-gradient-gold sm:text-xl">
              A. Santhiya
            </div>
            <div className="truncate text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Building Materials
            </div>
          </div>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              activeProps={{ className: "text-primary" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={`https://wa.me/${PRIMARY_WA}`}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-5 py-2 text-sm font-semibold text-primary-foreground shadow-gold transition-transform hover:scale-105"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </nav>
        <button
          className="rounded-md p-2 text-primary md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-border/60 bg-background/95 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-primary"
                activeProps={{ className: "bg-secondary text-primary" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
            <a
              href={`https://wa.me/${PRIMARY_WA}`}
              target="_blank"
              rel="noopener"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold px-5 py-2 text-sm font-semibold text-primary-foreground"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 bg-gradient-dark">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <div className="font-display text-2xl text-gradient-gold">A. Santhiya Building Materials</div>
          <p className="mt-3 text-sm text-muted-foreground">
            Your trusted partner in quality building materials, precast items and heavy equipment rental — serving
            ECR and surrounding regions with wholesale &amp; retail supply.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-primary">Visit</div>
          <p className="mt-3 text-sm text-muted-foreground">
            ECR Main Road, near Matha Kovil,<br />
            Keezhaputhupattu, Tamil Nadu
          </p>
          <div className="mt-4 text-xs uppercase tracking-[0.25em] text-primary">Proprietors</div>
          <p className="mt-2 text-sm text-muted-foreground">A. Anbu &nbsp;·&nbsp; A. M. Arun, MBA</p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-primary">Call / WhatsApp</div>
          <ul className="mt-3 space-y-2">
            {PHONES.map((p) => (
              <li key={p} className="flex items-center gap-3 text-sm">
                <a href={`tel:+91${p.replace(/\s/g, "")}`} className="text-foreground hover:text-primary">
                  <Phone className="mr-2 inline h-3.5 w-3.5" />
                  {p}
                </a>
                <a
                  href={`https://wa.me/91${p.replace(/\s/g, "")}`}
                  target="_blank"
                  rel="noopener"
                  className="text-xs text-primary hover:underline"
                >
                  WhatsApp
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} A. Santhiya Building Materials. All rights reserved.
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${PRIMARY_WA}`}
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-gold shadow-gold transition-transform hover:scale-110"
    >
      <MessageCircle className="h-6 w-6 text-primary-foreground" />
    </a>
  );
}

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl text-gradient-gold">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-gradient-gold px-6 py-2 text-sm font-semibold text-primary-foreground shadow-gold"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-2xl">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">Something went wrong. Try again.</p>
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="mt-6 rounded-full bg-gradient-gold px-6 py-2 text-sm font-semibold text-primary-foreground shadow-gold"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "A. Santhiya Building Materials — Sand, Cement, Jalli & JCB Rental | ECR" },
      {
        name: "description",
        content:
          "Premium supplier of M sand, P sand, cement, jalli, bricks, precast rings & poles. JCB, tipper and tractor rental. Wholesale & retail on ECR Main Road, Keezhaputhupattu.",
      },
      { property: "og:title", content: "A. Santhiya Building Materials" },
      {
        property: "og:description",
        content: "Quality construction materials, precast items & equipment rental on ECR.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </QueryClientProvider>
  );
}

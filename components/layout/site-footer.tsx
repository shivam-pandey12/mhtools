import Image from "next/image";
import Link from "next/link";

const productLinks = [
  { href: "/", label: "Home" },
  { href: "/tools", label: "Tools" },
  { href: "/categories", label: "Categories" },
  { href: "/popular", label: "Popular" },
  { href: "/new", label: "New Tools" },
  { href: "/guides", label: "Guides" },
  { href: "/request-tool", label: "Request a Tool" },
  { href: "/about", label: "About" }
];

const categoryLinks = [
  { href: "/categories/text-tools", label: "Text Tools" },
  { href: "/categories/developer-tools", label: "Developer Tools" },
  { href: "/categories/seo-tools", label: "SEO Tools" },
  { href: "/categories/image-tools", label: "Image Tools" },
  { href: "/categories/student-tools", label: "Student Tools" },
  { href: "/categories/utility-tools", label: "Utility Tools" },
  { href: "/categories/fun-tools", label: "Fun Tools" }
];

const legalLinks = [
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" }
];

const collectionLinks = [
  { href: "/collections/creator-tools", label: "Creator Tools" },
  { href: "/collections/seo-tools", label: "SEO Tools" },
  { href: "/collections/developer-tools", label: "Developer Tools" },
  { href: "/collections/student-tools", label: "Student Tools" },
  { href: "/collections/utility-tools", label: "Utility Tools" },
  { href: "/collections/fun-tools", label: "Fun Tools" }
];

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border/60 bg-background/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Link href="/" className="inline-flex items-center gap-3" aria-label="MH Tools home">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-primary/20 bg-card/80 p-1.5 shadow-lg shadow-primary/10">
              <Image
                src="/logo.png"
                alt=""
                width={112}
                height={112}
                sizes="56px"
                className="h-full w-full rounded-xl object-contain"
              />
            </span>
            <span>
              <span className="block text-xl font-bold">MH Tools</span>
              <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-primary">MH HORIZON</span>
            </span>
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
            A premium library of fast everyday tools for students, creators, developers, writers,
            and normal users.
          </p>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            A MH HORIZON Product
          </p>
        </div>
        <FooterColumn title="Product" links={productLinks} />
        <FooterColumn title="Categories" links={categoryLinks} />
        <FooterColumn title="Collections" links={collectionLinks} />
        <FooterColumn title="Legal" links={legalLinks} />
      </div>
      <div className="border-t border-border/60 px-4 py-5 text-center text-xs text-muted-foreground">
        Built for quick utility, clean SEO, and calm daily use.
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="text-sm font-semibold">{title}</p>
      <div className="mt-4 grid gap-3">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

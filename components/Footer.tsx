import Link from "next/link";

const services = [
  "Architectural Drafting",
  "Floor Plan Design",
  "3D Visualization",
  "Permit Drawings",
  "Interior Planning",
  "Custom Home Design",
];

const pages = [
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex flex-col leading-none mb-6 group">
              <span className="font-playfair text-2xl font-bold text-cream">VERTEX</span>
              <span className="font-mono text-[9px] tracking-[0.25em] text-terracotta uppercase">
                STUDIO
              </span>
            </Link>
            <p className="font-dm text-sm text-stone leading-relaxed mb-8">
              Where Architecture Meets Artistry. Residential design and drafting services across Arizona and beyond.
            </p>
            {/* Social links */}
            <div className="flex gap-5">
              {["IG", "LI", "HZ", "PI"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="font-mono text-[10px] tracking-wider text-stone hover:text-terracotta transition-colors duration-200"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Services column */}
          <div>
            <h4 className="font-mono text-[10px] tracking-[0.25em] text-stone uppercase mb-6">
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {services.map((s) => (
                <li key={s}>
                  <Link
                    href="/services"
                    className="font-dm text-sm text-cream/70 hover:text-terracotta transition-colors duration-200"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Pages column */}
          <div>
            <h4 className="font-mono text-[10px] tracking-[0.25em] text-stone uppercase mb-6">
              Company
            </h4>
            <ul className="flex flex-col gap-3">
              {pages.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    className="font-dm text-sm text-cream/70 hover:text-terracotta transition-colors duration-200"
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h4 className="font-mono text-[10px] tracking-[0.25em] text-stone uppercase mb-6">
              Contact
            </h4>
            <div className="flex flex-col gap-4">
              <div>
                <p className="font-mono text-[10px] tracking-wider text-stone mb-1">PHONE</p>
                <a
                  href="tel:6025550180"
                  className="font-dm text-sm text-cream/80 hover:text-terracotta transition-colors"
                >
                  (602) 555-0180
                </a>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-wider text-stone mb-1">EMAIL</p>
                <a
                  href="mailto:hello@vertexstudio.com"
                  className="font-dm text-sm text-cream/80 hover:text-terracotta transition-colors"
                >
                  hello@vertexstudio.com
                </a>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-wider text-stone mb-1">LOCATION</p>
                <p className="font-dm text-sm text-cream/80">Phoenix, Arizona</p>
              </div>
              <Link
                href="/contact"
                className="mt-2 inline-block bg-terracotta text-cream px-5 py-2.5 font-dm text-xs font-medium tracking-wide hover:bg-terracotta-dark transition-colors duration-200"
              >
                Start a Project →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[10px] tracking-wider text-stone/50">
            © {new Date().getFullYear()} VERTEX STUDIO. ALL RIGHTS RESERVED.
          </p>
          <p className="font-mono text-[10px] tracking-wider text-stone/50">
            PHOENIX, ARIZONA · LICENSE #ROC-312845
          </p>
        </div>
      </div>
    </footer>
  );
}

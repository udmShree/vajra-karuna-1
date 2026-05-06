import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Mail, Clock, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/vk-logo.jpeg";

const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Topbar */}
      <div
        className={`hidden lg:block bg-primary-deep text-white/90 text-xs transition-smooth ${scrolled ? "h-0 overflow-hidden opacity-0" : "h-auto opacity-100"}`}
      >
        <div className="container-x flex items-center justify-between py-2.5">
          <div className="flex items-center gap-6">
            <a
              href="tel:+919178038941"
              className="flex items-center gap-2 hover:text-primary transition-smooth"
            >
              <Phone className="h-3.5 w-3.5 text-primary" />
              +91 91780 38941
            </a>
            <a
              href="tel:+917879267774"
              className="flex items-center gap-2 hover:text-primary transition-smooth"
            >
              <Phone className="h-3.5 w-3.5 text-primary" />
              +91 78792 67774
            </a>
            <a
              href="mailto:vajrakaruna4485@gmail.com"
              className="flex items-center gap-2 hover:text-primary transition-smooth"
            >
              <Mail className="h-3.5 w-3.5 text-primary" />{" "}
              vajrakaruna4485@gmail.com
            </a>
            <span className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-primary" /> Mon–Sat, 10am–7pm
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white/90">Indore, Madhya Pradesh</span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav
        className={`transition-smooth ${scrolled ? "bg-background/95 backdrop-blur shadow-soft" : "bg-background/85 backdrop-blur-sm"}`}
      >
        <div className="container-x flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="h-12 w-12 rounded-full overflow-hidden bg-primary-deep shadow-soft ring-2 ring-primary/30">
              <img
                src={logo}
                alt="Vajra Karuna"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="leading-none">
              <div className="font-display text-2xl font-bold text-primary-deep">
                Vajra Karuna
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Strength · Compassion · Healing
              </div>
            </div>
          </Link>

          <ul className="hidden lg:flex items-center gap-1">
            {nav.map((n) => {
              const active = pathname === n.href;
              return (
                <li key={n.label}>
                  <Link
                    to={n.href}
                    className={`relative px-4 py-2 text-sm font-medium transition-smooth ${active ? "text-primary" : "text-foreground/80 hover:text-primary"}`}
                  >
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:flex items-center gap-4">
            {/* <a href="tel:+917987915203" className="text-right leading-tight hover:opacity-80 transition-smooth">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Helpline</div>
              <div className="text-sm font-bold text-primary-deep">+91 79879 15203</div>
            </a> */}
            <Button
              asChild
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 shadow-soft"
            >
              <a
                href="https://wa.me/9107987915203?text=Hello%20I%20want%20to%20book%20a%20consultation"
                target="_blank"
                rel="noopener noreferrer"
              >
                Book Consultation
              </a>
            </Button>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-foreground"
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden border-t bg-background animate-fade-in">
            <ul className="container-x py-4 flex flex-col gap-1">
              {nav.map((n) => (
                <li key={n.label}>
                  <Link
                    to={n.href}
                    onClick={() => setOpen(false)}
                    className="block py-2.5 text-sm font-medium hover:text-primary"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
              <Button
                asChild
                className="mt-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full"
              >
                <a
                  href="https://wa.me/9107987915203?text=Hello%20I%20want%20to%20book%20a%20consultation"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book Consultation
                </a>
              </Button>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}

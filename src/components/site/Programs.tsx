import { HeartHandshake, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const blocks = [
  {
    id: "addiction",
    eyebrow: "Vertical 01 · Recovery",
    title: "De-Addiction Sober House",
    desc: "Structured recovery using the 12-step program, guided by lived experience and real transformation.",
    href: "/services#addiction",
    Icon: HeartHandshake,
  },
  {
    id: "child",
    eyebrow: "Vertical 02 · Child Care",
    title: "Occupational Therapy For Child",
    desc: "Expert-led therapy programs for children with developmental and behavioural challenges.",
    href: "/services#child",
    Icon: Sparkles,
  },
];

export default function Programs() {
  return (
    <section id="programs" className="section-y bg-gradient-to-b from-background to-secondary/30">
      <div className="container-x">
        <div className="section-heading animate-fade-in">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-primary" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-primary font-semibold">
              Two Verticals · One Mission
            </span>
            <span className="h-px w-8 bg-primary" />
          </div>
          <h2 className="h-section mb-4">
            Choose the Path That Brought You Here
          </h2>
          <p className="lede max-w-xl mx-auto">
            Two specialised programs, one shared philosophy — guiding people back to clarity, dignity and growth.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {blocks.map(({ id, eyebrow, title, desc, href, Icon }) => (
            <Link to={href} key={id} className="squid-card group animate-slide-up">
              <Icon className="squid-icon h-9 w-9 mb-5" />
              <div className="squid-eyebrow">{eyebrow}</div>
              <h3 className="squid-title">{title}</h3>
              <p className="squid-desc">{desc}</p>
              <div className="go-corner" aria-hidden>
                <div className="go-arrow">→</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

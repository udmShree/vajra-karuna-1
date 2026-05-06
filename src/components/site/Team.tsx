// import { Facebook, Linkedin, Mail } from "lucide-react";
import d1 from "@/assets/founder-priyanka-real.png";
import d2 from "@/assets/founder-chime-real.jpeg";

const team = [
  {
    name: "Chime Dorjee",
    title: "Addiction Recovery Mentor · 14+ Years Sober",
    bio: "From a 14-year-old struggling with addiction to a recovered mentor — Chime now leads 12-step recovery programs, counselling and awareness campaigns inspired by his own transformation.",
    img: d2,
  },
  {
    name: "Dr. Priyanka Singh",
    title:
      "Occupational Therapist & Child Psychotherapist 15+ Years Experience",
    bio: "Specialist in child development and special-needs therapy — helping children build life skills, regulate behaviour and reach developmental milestones through personalised programs.",
    img: d1,
  },
];

export default function Team() {
  return (
    <section id="team" className="section-y bg-background">
      <div className="container-x">
        <div className="section-heading">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-primary" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-primary font-semibold">
              Meet Our Founders
            </span>
            <span className="h-px w-8 bg-primary" />
          </div>
          <h2 className="h-section">
            Two Leaders. Two Verticals. One Mission.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5 max-w-3xl mx-auto">
          {team.map((m) => (
            <article
              key={m.name}
              className="group card-pro overflow-hidden relative"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={m.img}
                  alt={m.name}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Content */}
              <div className="p-4 text-center relative z-10">
                <h3 className="font-display text-base font-semibold text-primary-deep">
                  {m.name}
                </h3>
                <div className="text-[11px] text-primary font-semibold mt-1 uppercase tracking-wider">
                  {m.title}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mt-2">
                  {m.bio}
                </p>
              </div>

              {/* ✅ Full card blue gradient on hover (same color) */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-deep/85 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Calendar, User, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import b1 from "@/assets/awareness-talk.jpg";
import b2 from "@/assets/awareness-group.webp";
import b3 from "@/assets/ceremony.webp";

const posts = [
  {
    img: b2,
    category: "Recovery",
    date: "Apr 12, 2026",
    author: "Chime Dorjee",
    title: "Building a Relapse Prevention Plan that Actually Works",
    excerpt:
      "Why structure, community and aftercare matter as much as the treatment itself.",
  },
  {
    img: b1,
    category: "Parenting",
    date: "Mar 28, 2026",
    author: "Dr. Priyanka Singh",
    title: "Helping Children Express Big Emotions",
    excerpt:
      "Practical play-based strategies parents can use at home to support emotional regulation.",
  },
  {
    img: b3,
    category: "Special Needs",
    date: "Mar 10, 2026",
    author: "Vajra Karuna Team",
    title: "Occupational Therapy: More Than Just Activities",
    excerpt:
      "How OT supports cognitive, motor and daily-living skills across ages and conditions.",
  },
];

const categories = ["Recovery", "Parenting", "Mental Health", "Special Needs"];

export default function Blog() {
  return (
    <section id="blog" className="section-y bg-background">
      <div className="container-x">
        <div className="section-heading">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-primary" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-primary font-semibold">
              Insights & Resources
            </span>
            <span className="h-px w-8 bg-primary" />
          </div>
          <h2 className="h-section">From Our Clinic</h2>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <span
                key={c}
                className="text-[10px] uppercase tracking-wider font-semibold px-3 py-1.5 rounded-full bg-secondary text-primary-deep border border-primary/20 hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {posts.map((p) => (
            <article
              key={p.title}
              className="group card-pro overflow-hidden relative"
            >
              {/* Image */}
              <Link
                to="/about"
                className="block relative overflow-hidden aspect-[16/10]"
              >
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  width={1000}
                  height={700}
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full z-10">
                  {p.category}
                </span>
              </Link>

              {/* Content */}
              <div className="p-5 relative z-10">
                <div className="flex items-center gap-3 text-[11px] text-muted-foreground mb-2">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3 w-3" /> {p.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <User className="h-3 w-3" /> {p.author}
                  </span>
                </div>

                <h3 className="font-display text-base font-semibold text-primary-deep leading-snug mb-2 group-hover:text-primary transition-smooth">
                  <Link to="/about">{p.title}</Link>
                </h3>

                <p className="text-muted-foreground text-xs leading-relaxed mb-4">
                  {p.excerpt}
                </p>

                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-deep hover:text-primary transition-smooth"
                >
                  Read Article
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-smooth" />
                </Link>
              </div>

              {/* ✅ Full card blue gradient hover */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-deep/85 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

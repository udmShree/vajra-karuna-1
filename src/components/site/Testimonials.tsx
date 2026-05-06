import { Quote, Star, HeartHandshake, Sparkles } from "lucide-react";

const stories = [
  {
    tag: "Recovery Story",
    Icon: HeartHandshake,
    text: "Years of addiction had taken everything from me. The 12-step program, the sober living routine and Chime's guidance gave me back my life — today I'm sober, working, and reunited with my family.",
    name: "Ramesh K.",
    role: "1 year sober",
    accent: "bg-primary-deep text-white",
  },
  {
    tag: "Parent Story",
    Icon: Sparkles,
    text: "My son was diagnosed with ADHD and struggled in school. After therapy with Dr. Priyanka, he is calmer, more confident and finally enjoying learning. We feel truly heard as a family.",
    name: "Anjali S.",
    role: "Parent, Indore",
    accent: "bg-card text-foreground border border-border",
  },
];

export default function Testimonials() {
  return (
    <section className="section-[1000px] bg-secondary/40">
      <div className="container-x">
        <div className="section-heading">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-primary" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-primary font-semibold">
              Voices of Transformation
            </span>
            <span className="h-px w-8 bg-primary" />
          </div>
          <h2 className="h-section">Two Journeys. Real Change.</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {stories.map((s) => (
            <article
              key={s.name}
              className={`relative rounded-xl p-5 md:p-6 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-0.5 ${s.accent}`}
            >
              <Quote className="h-6 w-6 text-primary mb-2 opacity-60" />
              <div className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.28em] font-semibold text-primary mb-2">
                <s.Icon className="h-3 w-3" /> {s.tag}
              </div>
              <p className="font-display text-sm md:text-[15px] leading-relaxed mb-4 italic">
                "{s.text}"
              </p>
              <div className="flex gap-1 mb-2">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-3 w-3 fill-primary text-primary" />
                ))}
              </div>
              <div className="font-semibold text-[13px]">{s.name}</div>
              <div className="text-[11px] opacity-70">{s.role}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

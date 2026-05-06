import PageShell from "@/components/site/PageShell";
import About from "@/components/site/About";
import Testimonials from "@/components/site/Testimonials";
import Gallery from "@/components/site/Gallery";
import { CircleCheck as CheckCircle2 } from "lucide-react";

const philosophy = [
  {
    title: "Vajra (वज्र)",
    desc: "Diamond-like strength, resilience and stability — the inner foundation needed for lasting change.",
  },
  {
    title: "Karuna (करुणा)",
    desc: "Compassion and empathy — the human warmth that makes real healing possible.",
  },
];

const strengths = [
  "12-step de-addiction & sober living",
  "Specialised child & occupational therapy",
  "Led by recovered mentor + clinical psychologist",
  "Personalised, family-inclusive programs",
  "50+ awareness campaigns · 1000+ students reached",
  "Long-term, measurable transformation",
];

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="About Us"
      title="Hope. Healing. Transformation."
      intro="Vajra Karuna is a rehabilitation and education center in Indore, Madhya Pradesh — uniting 12-step de-addiction recovery with specialised child & occupational therapy under one compassionate mission."
    >
      <About />

      <section className="py-16 bg-secondary/40">
        <div className="container-x grid lg:grid-cols-2 gap-8 md:gap-12">
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-primary" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-semibold">
                Our Philosophy
              </span>
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-deep leading-tight mb-4">
              Strength-based recovery, compassion-driven care
            </h2>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
              The name Vajra Karuna captures our core ideology — the diamond
              strength of Vajra paired with the gentle empathy of Karuna.
              Together, they shape a treatment model designed for sustainable
              healing rather than short-term symptom relief.
            </p>
          </div>
          <div className="grid gap-4">
            {philosophy.map((p) => (
              <div key={p.title} className=" card-pro p-5">
                <h3 className=" font-display text-lg font-semibold text-primary-deep mb-1.5">
                  {p.title}
                </h3>
                <p className=" text-muted-foreground text-sm leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container-x grid lg:grid-cols-2 gap-8 md:gap-12 items-start">
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-primary" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-semibold">
                Vision & Mission
              </span>
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-deep mb-4">
              A society free from addiction — where every child can thrive
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-3">
              <strong className="text-primary-deep">Vision —</strong> To create
              a society where individuals are free from addiction and every
              child has the opportunity to reach their full potential.
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              <strong className="text-primary-deep">Mission —</strong> Provide
              structured, compassionate recovery programs for addiction; deliver
              specialised therapy for children with developmental challenges;
              empower families with guidance; and spread awareness to prevent
              addiction at an early stage.
            </p>
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-primary-deep mb-4">
              Our Strengths
            </h3>
            <ul className="grid sm:grid-cols-2 gap-2.5">
              {strengths.map((s) => (
                <li
                  key={s}
                  className="flex items-start gap-2.5 text-sm text-foreground/85"
                >
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Gallery />
      <Testimonials />
    </PageShell>
  );
}

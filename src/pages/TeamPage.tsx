import PageShell from "@/components/site/PageShell";
import Team from "@/components/site/Team";
import CTA from "@/components/site/CTA";
import doctor1 from "@/assets/founder-priyanka-real.png";
import { CheckCircle2 } from "lucide-react";

const expertise = [
  {
    title: "Child Psychotherapy",
    items: [
      "Behavioural disorders",
      "Emotional disturbances",
      "Developmental challenges",
    ],
  },
  {
    title: "Mental Health Counselling",
    items: [
      "Anxiety & stress management",
      "Trauma-related conditions",
      "Emotional instability",
    ],
  },
  {
    title: "Occupational Therapy",
    items: [
      "Functional rehabilitation",
      "Cognitive skill development",
      "Motor skill enhancement",
      "Daily life activity improvement",
    ],
  },
];

export default function TeamPage() {
  return (
    <PageShell
      eyebrow="Our Team"
      title="Clinicians Who Care, Personally"
      intro="Vajra Karuna is led by a team that blends clinical expertise with genuine warmth — committed to your long-term healing."
    >
      <Team />

      <section className="py-16 bg-secondary/40">
        <div className="container-x grid lg:grid-cols-2 gap-10 items-center">
          <div className="relative">
            <img
              src={doctor1}
              alt="Dr. Priyanka Singh"
              className="w-full rounded-2xl shadow-card object-cover h-[280px] sm:h-[360px] md:h-[420px]"
            />
          </div>

          <div>
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-primary" />

              <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">
                Founder Spotlight
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-primary-deep leading-tight mb-3">
              Dr. Priyanka Singh
            </h2>

            <div className="text-primary-deep/70 font-medium mb-6">
              Co-founder · Occupational Therapist & Psychologist
            </div>

            <p className="text-muted-foreground leading-relaxed mb-4">
              Dr. Priyanka Singh is a trained Occupational Therapist and
              Psychologist actively involved in clinical mental health practice.
              As co-founder of Vajra Karuna, she leads therapy planning and
              execution, conducting sessions for both children and adults and
              designing intervention programs.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-8">
              Her approach is multi-disciplinary — combining evidence-based
              psychological therapies, behavioural modification techniques,
              child-centred therapeutic models and functional rehabilitation
              methods. The primary goal: sustainable and measurable improvement
              in patient functioning.
            </p>

            <h3 className="font-display text-xl font-semibold text-primary-deep mb-4">
              Areas of Expertise
            </h3>

            <div className="space-y-5">
              {expertise.map((e) => (
                <div key={e.title}>
                  <div className="font-semibold text-primary-deep mb-2">
                    {e.title}
                  </div>

                  <ul className="grid sm:grid-cols-2 gap-2">
                    {e.items.map((it) => (
                      <li
                        key={it}
                        className="flex items-start gap-2 text-sm text-foreground/85"
                      >
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container-x grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-primary" />

              <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">
                Co-founder
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-primary-deep leading-tight mb-3">
              Chime Dorjee
            </h2>

            <div className="text-primary-deep/70 font-medium mb-6">
              Co-founder · Addiction Recovery Mentor · 14+ Years Sober
            </div>

            <p className="text-muted-foreground leading-relaxed mb-4">
              At just 14 years old, Chime Dorjee's life was consumed by
              addiction. What began as experimentation became a destructive
              cycle — until he found hope through the 12-Step Recovery Program,
              peer support and an unwavering commitment to change.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              With over 14 years of recovery, Chime now leads recovery programs,
              provides counselling, conducts awareness campaigns and inspires
              others through real-life transformation. His journey is living
              proof that recovery is possible.
            </p>
          </div>

          <div className="bg-secondary/40 rounded-2xl p-6 md:p-10">
            <h3 className="font-display text-2xl font-semibold text-primary-deep mb-4">
              Why our team works
            </h3>

            <ul className="space-y-3">
              {[
                "A truly multi-disciplinary clinical approach",
                "Specialisation across age groups and conditions",
                "Compassion-driven, judgment-free environment",
                "Long-term outcomes over short-term fixes",
              ].map((s) => (
                <li
                  key={s}
                  className="flex items-start gap-3 text-foreground/85"
                >
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTA />
    </PageShell>
  );
}

import PageShell from "@/components/site/PageShell";
import CTA from "@/components/site/CTA";

import {
  Pill,
  Baby,
  Brain,
  HeartPulse,
  Users,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    icon: Pill,
    title: "De-Addiction & Sober Living",
    desc: "Structured 12-step recovery for substance abuse, in a disciplined sober living environment.",
    features: [
      "12-Step Recovery Program",
      "Sober living & daily routine",
      "Group therapy & peer support",
      "Relapse prevention strategies",
    ],
  },
  {
    icon: Baby,
    title: "Child Therapy",
    desc: "Specialised support for autism, ADHD, learning disabilities, cerebral palsy and developmental delays.",
    features: [
      "Behaviour modification",
      "Special education",
      "Play & emotional regulation",
      "Parent counselling",
    ],
  },
  {
    icon: HeartPulse,
    title: "Occupational Therapy",
    desc: "Functional rehabilitation that strengthens daily independence for children and adults.",
    features: [
      "Sensory integration therapy",
      "Cognitive skill development",
      "Motor skill enhancement",
      "Daily-living rehabilitation",
    ],
  },
  {
    icon: Brain,
    title: "Speech Therapy",
    desc: "Therapy for speech, language and communication delays in children.",
    features: [
      "Articulation training",
      "Language development",
      "Communication skills",
      "Parent guidance",
    ],
  },
  {
    icon: Users,
    title: "Family & Parent Counselling",
    desc: "Guidance for families navigating addiction recovery or a child's developmental journey.",
    features: [
      "Caregiver support",
      "Communication coaching",
      "Behavioural strategies",
      "Aftercare planning",
    ],
  },
  {
    icon: Sparkles,
    title: "Awareness & Outreach",
    desc: "School and community programs for early prevention of addiction and mental health awareness.",
    features: [
      "School awareness sessions",
      "Drug & alcohol prevention",
      "Community outreach",
      "Motivational talks",
    ],
  },
];

export default function ServicesPage() {
  return (
    <PageShell
      eyebrow="Our Services"
      title="Clinical Care, Delivered with Compassion"
      intro="A multi-disciplinary suite of services for children, adults and families — combining clinical science with a compassion-centred therapeutic model."
    >
      <section className="py-16 bg-background">
        <div className="container-x grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ icon: Icon, title, desc, features }) => (
            <article key={title} className="card-pro p-6">
              <div className="inline-flex items-center justify-center h-11 w-11 rounded-xl bg-primary-deep text-primary mb-4">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-semibold text-primary-deep mb-1.5">
                {title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {desc}
              </p>
              <ul className="space-y-1.5">
                {features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-xs text-foreground/85"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="py-14 bg-secondary/40">
        <div className="container-x text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-primary" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-semibold">
              Our Approach
            </span>
            <span className="h-px w-8 bg-primary" />
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-deep mb-4">
            Clinical Science + Compassion = Long-Term Recovery
          </h2>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
            Every plan combines evidence-based methodologies, structured
            therapeutic frameworks and professional standards with
            mindfulness-based, patient-centred healing — designed for
            sustainable, measurable improvement in functioning.
          </p>
        </div>
      </section>

      <CTA />
    </PageShell>
  );
}

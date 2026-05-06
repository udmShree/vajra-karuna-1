import { CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const recovery = [
  "12-Step Recovery Program",
  "Sober Living with Daily Routine",
  "Group Therapy & Peer Support",
  "Relapse Prevention & Aftercare",
];

const child = [
  "Autism, ADHD, Learning Disabilities",
  "Cerebral Palsy & Developmental Delays",
  "Sensory Integration & Speech Therapy",
  "Special Education & Parent Guidance",
];

export default function Snapshots() {
  return (
    <section className="section-y bg-secondary/40">
      <div className="container-x">
        <div className="section-heading">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-8 bg-primary" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-semibold">Program Snapshots</span>
            <span className="h-px w-8 bg-primary" />
          </div>
          <h2 className="h-section mb-3">What We Offer At a Glance</h2>
          <p className="lede max-w-xl mx-auto">A quick look at what each program covers and who it's designed for.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
        {/* Recovery */}
        <div className="bg-primary-deep text-white rounded-xl p-5 md:p-6 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-0.5 relative overflow-hidden">
          <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-primary/30 blur-3xl" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 mb-3">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span className="text-[9px] uppercase tracking-[0.28em] text-primary font-semibold">Addiction Snapshot</span>
            </div>
            <h3 className="font-display text-lg md:text-xl font-bold mb-3 leading-tight">Recovery That Works</h3>
            <ul className="space-y-2 mb-4 text-[13px]">
              {recovery.map((p) => (
                <li key={p} className="flex items-start gap-2 text-white/90">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <Button asChild size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-4 h-9 text-xs hover-lift">
              <Link to="/services#addiction">Start Recovery Journey</Link>
            </Button>
          </div>
        </div>

        {/* Child */}
        <div className="bg-card rounded-xl p-5 md:p-6 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-0.5 relative overflow-hidden border border-border">
          <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 mb-3">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-[9px] uppercase tracking-[0.28em] text-primary font-semibold">Child Therapy Snapshot</span>
            </div>
            <h3 className="font-display text-lg md:text-xl font-bold text-primary-deep mb-3 leading-tight">Specialised Child Care</h3>
            <ul className="space-y-2 mb-4 text-[13px]">
              {child.map((p) => (
                <li key={p} className="flex items-start gap-2 text-foreground/85">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <Button asChild size="sm" className="bg-primary-deep hover:bg-primary-deep/90 text-white rounded-full px-4 h-9 text-xs hover-lift">
              <Link to="/services#child">Support My Child</Link>
            </Button>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

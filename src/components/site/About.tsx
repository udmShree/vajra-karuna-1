import { CircleCheck as CheckCircle2, Award, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import about from "@/assets/building.webp";

const points = [
  "12-Step de-addiction & sober living",
  "Child therapy for autism, ADHD & LD",
  "Occupational & sensory integration therapy",
  "Family counselling & parent guidance",
];

export default function About() {
  return (
    <section id="about" className="section-y bg-background">
      <div className="container-x grid lg:grid-cols-[1.05fr_1fr] gap-14 lg:gap-20 items-center">
        <div className="relative mt-8 lg:mt-0">
          <div className="relative overflow-hidden rounded-2xl shadow-card group">
            <img src={about} alt="Vajra Karuna therapy space" loading="lazy" width={1200} height={1400} className="w-full h-[280px] sm:h-[360px] md:h-[440px] object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="absolute -bottom-6 right-2 lg:-right-6 bg-card rounded-xl shadow-elegant p-3 md:p-4 max-w-[170px] md:max-w-[210px] border hover-lift">
            <div className="flex items-center gap-3 mb-1.5">
              <Award className="h-5 w-5 md:h-6 md:w-6 text-primary shrink-0" />
              <div>
                <div className="font-display text-xl md:text-2xl font-bold text-primary-deep">14+</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Years of Sobriety</div>
              </div>
            </div>
            <p className="text-[11px] text-muted-foreground leading-relaxed">Recovery led by lived experience — Chime Dorjee, 12-step mentor.</p>
          </div>
          <div className="absolute -top-5 left-2 lg:-left-6 bg-primary-deep text-white rounded-xl shadow-elegant p-3 md:p-4 max-w-[160px] md:max-w-[190px] hover-lift">
            <ShieldCheck className="h-5 w-5 text-primary mb-1.5" />
            <div className="font-display text-xs md:text-sm font-semibold leading-snug">1000+ Students Reached · 50+ Awareness Campaigns</div>
          </div>
        </div>

        <div>
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-primary" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-primary font-semibold">About Vajra Karuna</span>
          </div>
          <h2 className="h-section mb-5">
            Hope. Healing. <span className="text-primary">Transformation.</span>
          </h2>
          <p className="lede mb-4">
            Vajra Karuna is a rehabilitation and education center in Indore, dedicated to transforming lives through compassion, structured recovery and expert therapeutic care.
          </p>
          <p className="lede mb-8">
            Led by Chime Dorjee — 14+ years sober, a 12-step recovery mentor — and Dr. Priyanka Singh, occupational therapist & child psychotherapist, we unite real-life recovery wisdom with clinical expertise.
          </p>

          <ul className="grid sm:grid-cols-2 gap-2.5 mb-7">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-sm text-foreground/85">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>{p}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3">
            <Button asChild className="bg-primary-deep hover:bg-primary-deep/90 text-white rounded-full px-6 h-11 hover-lift w-full sm:w-auto">
              <Link to="/about">Learn More</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full px-6 h-11 border-primary-deep text-primary-deep hover:bg-primary-deep hover:text-white hover-lift w-full sm:w-auto">
              <Link to="/services">Our Approach</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

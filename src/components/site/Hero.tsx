import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Heart, Baby } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero1 from "@/assets/awareness-group.webp";
import hero2 from "@/assets/vk-gallery-2.jpeg";
import hero3 from "@/assets/ceremony.webp";
import hero4 from "@/assets/slider1.png";

const slides = [
  {
    image: hero1,
    eyebrow: "Hope · Healing · Transformation",
    title: "Two Verticals.\nOne Mission — Healing Lives.",
    text: "A rehabilitation and education center in Indore — combining 12-step de-addiction recovery and specialised child therapy under one compassionate roof.",
  },
  {
    image: hero2,
    eyebrow: "12-Step Recovery · Sober Living",
    title: "Reclaim Your Life\nFrom Addiction.",
    text: "Structured sober living guided by Chime Dorjee — a recovered mentor with over 14 years of sobriety who has walked the path himself.",
  },
  {
    image: hero3,
    eyebrow: "Child Therapy · Occupational Therapy",
    title: "Help Your Child\nGrow & Thrive.",
    text: "Personalised therapy for autism, ADHD, learning disabilities, cerebral palsy and developmental delays — led by Dr. Priyanka Singh.",
  },
  {
    image: hero4,
    eyebrow: "Community Outreach · Awareness",
    title: "Build a Better Future\nFor Our Community.",
    text: "Engaging with local communities to raise awareness about addiction and mental health, and providing support for those in need.",
  },
];

export default function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, []);
  const go = (d: number) =>
    setI((p) => (p + d + slides.length) % slides.length);

  return (
    <section
      id="home"
      className="relative h-[100svh] min-h-[580px] w-full overflow-hidden"
    >
      {slides.map((s, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ${idx === i ? "opacity-100 z-10" : "opacity-0 z-0"}`}
        >
          <img
            src={s.image}
            alt=""
            className={`h-full w-full object-cover ${idx === i ? "animate-ken-burns" : ""}`}
          />
          <div
            className="absolute inset-0"
            style={{ background: "var(--gradient-hero)" }}
          />
        </div>
      ))}

      <div className="relative z-20 h-full container-x flex items-center pt-20 md:pt-0">
        <div className="max-w-2xl text-primary-foreground w-full">
          <div
            key={i + "-eb"}
            className="animate-fade-in inline-flex gap-3 mb-4 md:mb-6 max-w-full"
          >
            <span className="h-px w-10 bg-primary shrink-0 mt-[6px]" />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.32em] text-primary font-semibold leading-tight break-words">
              {slides[i].eyebrow}
            </span>
          </div>
          <h1
            key={i + "-t"}
            className="animate-slide-up font-display text-[26px] sm:text-[34px] sm:text-5xl md:text-6xl lg:text-[64px] font-bold leading-[1.1] md:leading-[1.05] tracking-tight whitespace-pre-line text-white drop-shadow-sm"
          >
            {slides[i].title}
          </h1>
          <p
            key={i + "-p"}
            className="animate-fade-in mt-4 md:mt-6 md:mt-7 text-sm sm:text-[15px] md:text-lg text-white/85 max-w-[560px] leading-[1.65]"
          >
            {slides[i].text}
          </p>
          <div
            key={i + "-b"}
            className="animate-fade-in mt-6 md:mt-8 md:mt-10 flex flex-col sm:flex-row flex-wrap gap-3"
          >
            <Button
              asChild
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-7 h-12 shadow-elegant text-sm font-semibold hover-lift w-full sm:w-auto"
            >
              <Link to="/services#addiction">
                <Heart className="h-4 w-4 mr-2" fill="currentColor" /> Start
                Recovery Journey
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-full px-7 h-12 text-sm font-semibold bg-white/5 backdrop-blur border border-white/70 text-white hover:bg-white hover:text-primary-deep hover-lift w-full sm:w-auto"
            >
              <Link to="/services#child">
                <Baby className="h-4 w-4 mr-2" /> Support My Child
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <button
        onClick={() => go(-1)}
        aria-label="Previous"
        className="hidden md:flex absolute left-5 lg:left-8 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full border border-white/30 bg-white/5 backdrop-blur text-white hover:bg-primary hover:border-primary transition-smooth items-center justify-center"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        onClick={() => go(1)}
        aria-label="Next"
        className="hidden md:flex absolute right-5 lg:right-8 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full border border-white/30 bg-white/5 backdrop-blur text-white hover:bg-primary hover:border-primary transition-smooth items-center justify-center"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2.5">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all ${idx === i ? "w-8 bg-primary" : "w-1.5 bg-white/50 hover:bg-white"}`}
          />
        ))}
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import g1 from "@/assets/vk-gallery-1.jpeg";
import g2 from "@/assets/vk-gallery-2.jpeg";
import g3 from "@/assets/vk-gallery-3.jpeg";
import g4 from "@/assets/vk-gallery-4.jpeg";
import g5 from "@/assets/vk-gallery-5.jpeg";
import g6 from "@/assets/vk-gallery-6.jpeg";
import g7 from "@/assets/vk-gallery-7.jpeg";

const slides = [
  {
    src: g1,
    title: "Drugs & Alcohol Awareness Campaign",
    desc: "A full-house student gathering during one of our flagship 'Say No to Drugs & Alcohol' awareness campaigns — empowering young minds to make informed, life-saving choices.",
  },
  {
    src: g2,
    title: "Honouring a Young Changemaker",
    desc: "Founder Chime Dorjee felicitates a student volunteer with a traditional khada — celebrating the courage of youth who pledge to live drug- and alcohol-free.",
  },
  {
    src: g3,
    title: "School Outreach — Listening Together",
    desc: "Students and young monks attend a Vajra Karuna mental health and addiction awareness session, learning early about prevention, emotions and healthy living.",
  },
  {
    src: g4,
    title: "Community Awareness Drive",
    desc: "A large school assembly hosting our team for an interactive talk on substance abuse, peer pressure and emotional well-being.",
  },
  {
    src: g5,
    title: "Live Awareness Talk",
    desc: "Founder Chime Dorjee shares his personal recovery journey on stage — turning lived experience into a powerful message of hope for hundreds of students.",
  },
  {
    src: g6,
    title: "Collaboration with Spiritual Leaders",
    desc: "The Vajra Karuna team alongside revered monastic and community leaders — building a united front against addiction through compassion and dharma.",
  },
  {
    src: g7,
    title: "Addiction Free India — Save Life",
    desc: "Our nationwide initiative under the 'Addiction Free India' banner, taking the recovery message to schools, monasteries and communities across the country.",
  },
];

export default function Gallery() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((p) => (p + d + slides.length) % slides.length);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="gallery" className="section-y bg-gradient-to-b from-secondary/40 to-background">
      <div className="container-x">
        <div className="section-heading">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-8 bg-primary" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-semibold">Inside Vajra Karuna</span>
            <span className="h-px w-8 bg-primary" />
          </div>
          <h2 className="h-section mb-3">Real Work. Real Impact.</h2>
          <p className="lede max-w-xl mx-auto">
            Awareness drives, school sessions, recovery talks and community outreach — moments from the work we do every day.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 items-center bg-card rounded-2xl shadow-card overflow-hidden border border-border/60">
          {/* Image side */}
          <div className="relative bg-primary-deep aspect-[4/3] lg:aspect-auto lg:h-[460px] flex items-center justify-center overflow-hidden">
            {slides.map((s, idx) => (
              <img
                key={idx}
                src={s.src}
                alt={s.title}
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${idx === i ? "opacity-100" : "opacity-0"}`}
              />
            ))}

            <button
              onClick={() => go(-1)}
              aria-label="Previous"
              className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-white/90 hover:bg-primary hover:text-primary-foreground text-primary-deep flex items-center justify-center shadow-soft transition-smooth"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next"
              className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-white/90 hover:bg-primary hover:text-primary-foreground text-primary-deep flex items-center justify-center shadow-soft transition-smooth"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${idx === i ? "w-7 bg-primary" : "w-1.5 bg-white/60 hover:bg-white"}`}
                />
              ))}
            </div>
          </div>

          {/* Text side */}
          <div className="p-6 lg:p-9">
            <div className="text-[10px] uppercase tracking-[0.3em] text-primary font-semibold mb-3">
              {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </div>
            <h3 key={i + "-title"} className="animate-fade-in font-display text-lg md:text-xl font-bold text-primary-deep leading-tight mb-3">
              {slides[i].title}
            </h3>
            <p key={i + "-desc"} className="animate-fade-in text-muted-foreground leading-relaxed text-sm">
              {slides[i].desc}
            </p>

            <div className="mt-6 grid grid-cols-4 sm:grid-cols-7 gap-1.5">
              {slides.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  className={`relative aspect-square rounded-md overflow-hidden border-2 transition-all hover:scale-105 ${idx === i ? "border-primary shadow-soft" : "border-transparent opacity-60 hover:opacity-100"}`}
                  aria-label={`Show ${s.title}`}
                >
                  <img src={s.src} alt={s.title} className="absolute inset-0 h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

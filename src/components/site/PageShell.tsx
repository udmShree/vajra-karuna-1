import { ReactNode } from "react";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";

export default function PageShell({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="relative pt-28 pb-10 md:pt-32 md:pb-6 bg-primary-deep text-white overflow-hidden">
          <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-primary/30 blur-3xl" />
          <div className="absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-primary-glow/20 blur-3xl" />
          <div className="relative container-x animate-fade-in">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-primary" />
              <span className="text-[10px]   uppercase tracking-[0.3em] text-primary font-semibold">
                {eyebrow}
              </span>
            </div>
            <h1 className="font-display block max-sm:text-2xl text-3xl md:text-5xl font-bold leading-tight max-w-3xl md:ml-[200px] md:inline-flex">
              {title}
            </h1>
            {intro && (
              <p className="mt-4 block max-sm:text-sm text-sm md:text-base text-white/80 max-w-2xl leading-relaxed md:ml-[350px] md:inline-flex">
                {intro}
              </p>
            )}
          </div>
        </section>
        {children}
      </main>
      <Footer />
    </div>
  );
}

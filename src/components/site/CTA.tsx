import { Phone, MessageCircle, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="section-y bg-background">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-2xl bg-primary-deep p-6 sm:p-7 md:p-12 shadow-card">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary/30 blur-3xl" />
          <div className="absolute -left-8 -bottom-16 h-56 w-56 rounded-full bg-primary-glow/20 blur-3xl" />
          <div className="relative grid md:grid-cols-[1fr_auto] gap-6 md:gap-8 items-center">
            <div className="text-white">
              <div className="text-[10px] uppercase tracking-[0.3em] text-primary font-semibold mb-2">
                Don't wait another day
              </div>
              <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold leading-tight mb-2">
                Take the First Step Today
              </h3>
              <p className="text-white/85 text-sm max-w-xl">
                Recovery or therapy — we're here when you need us.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <Button
                asChild
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full h-12 px-5 text-sm hover-lift w-full sm:w-auto"
              >
                <a href="tel:+917987915203.">
                  <Phone className="h-4 w-4 mr-2" /> Recovery Helpline
                </a>
              </Button>
              <Button
                asChild
                className="bg-[#25D366] hover:bg-[#25D366]/90 text-white rounded-full h-12 px-5 text-sm hover-lift w-full sm:w-auto"
              >
                <a
                  href="https://wa.me/917987915203"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaWhatsapp className="h-4 w-4 mr-2" /> WhatsApp Now
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full h-12 px-5 text-sm bg-transparent border border-white text-white hover:bg-white hover:text-primary-deep hover-lift w-full sm:w-auto"
              >
                <Link to="/contact">
                  <Calendar className="h-4 w-4 mr-2" /> Book Appointment
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

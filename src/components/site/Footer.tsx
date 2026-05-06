import {
  Heart,
  Facebook,
  Instagram,
  Linkedin,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/vk-logo.jpeg";

export default function Footer() {
  return (
    <footer id="contact" className="bg-primary-deep text-white/80">
      <div className="container-x pt-12 sm:pt-16 md:pt-20 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <div className="flex items-center gap-2.5 mb-5">
              {/* <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Heart className="h-5 w-5" fill="currentColor" />
              </div> */}

              <div className="h-[50px] w-[50px] rounded-full overflow-hidden bg-primary-deep shadow-soft ring-2 ring-primary/30">
                <img
                  src={logo}
                  alt="Vajra Karuna"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="leading-none">
                <div className="font-display text-2xl font-bold text-white">
                  Vajra Karuna
                </div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-primary">
                  Strength · Compassion · Healing
                </div>
              </div>
            </div>

            <p className="text-sm leading-relaxed mb-6 text-white/70">
              Hope. Healing. Transformation. — A rehabilitation and education
              center in Indore integrating 12-step de-addiction recovery and
              specialised child & occupational therapy under one mission.
            </p>

            <div className="flex gap-3">
              {[
                {
                  icon: Facebook,
                  link: "https://www.facebook.com/VajraKarunaOfficial",
                },
                {
                  icon: Instagram,
                  link: "https://www.instagram.com/vajrakaruna/",
                },
                // {
                //   icon: Linkedin,
                //   link: "#",
                // },
              ].map(({ icon: I, link }, k) => (
                <a
                  key={k}
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="social"
                  className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-smooth"
                >
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display text-lg font-semibold text-white mb-5">
              Explore
            </h4>

            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/about"
                  className="hover:text-primary transition-smooth"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/services"
                  className="hover:text-primary transition-smooth"
                >
                  Services
                </Link>
              </li>

              <li>
                <Link
                  to="/team"
                  className="hover:text-primary transition-smooth"
                >
                  Our Team
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:text-primary transition-smooth"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-display text-lg font-semibold text-white mb-5">
              Services
            </h4>

            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/services#addiction"
                  className="hover:text-primary transition-smooth"
                >
                  De-Addiction & Sober Living
                </Link>
              </li>
              <li>
                <Link
                  to="/services#child"
                  className="hover:text-primary transition-smooth"
                >
                  Child Therapy
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-primary transition-smooth"
                >
                  Occupational Therapy
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-primary transition-smooth"
                >
                  Speech Therapy
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-primary transition-smooth"
                >
                  Family & Parent Counselling
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-display text-lg font-semibold text-white mb-5">
              Contact
            </h4>

            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" />

                <a
                  href="https://www.google.com/maps?q=Indore,+Madhya+Pradesh,+India"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary transition-smooth"
                >
                  226 B, Kanadia Main Rd, Sanchar Nagar Ext, Sanchar Nagar
                  Extension, Indore, Madhya Pradesh 452016
                </a>
              </li>

              <li className="flex gap-3">
                <Phone className="h-4 w-4 mt-0.5 text-primary shrink-0" />

                <a
                  href="tel:+919178038941"
                  className="hover:text-primary transition-smooth"
                >
                  Recovery: +91 91780 38941
                </a>
              </li>

              <li className="flex gap-3">
                <Phone className="h-4 w-4 mt-0.5 text-primary shrink-0" />

                <a
                  href="tel:+917879267774"
                  className="hover:text-primary transition-smooth"
                >
                  Therapy: +91 78792 67774
                </a>
              </li>

              <li className="flex gap-3">
                <Mail className="h-4 w-4 mt-0.5 text-primary shrink-0" />

                <a
                  href="mailto:vajrakaruna4485@gmail.com"
                  className="hover:text-primary transition-smooth break-all"
                >
                  vajrakaruna4485@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-7 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 text-xs text-white/60">
          <p>© {new Date().getFullYear()} Vajra Karuna. All rights reserved.</p>
          <p>Developed By UDM❤️</p>

          {/* <div className="flex gap-6">
            <a href="#" className="hover:text-primary">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-primary">
              Terms of Service
            </a>
          </div> */}
        </div>
      </div>
    </footer>
  );
}

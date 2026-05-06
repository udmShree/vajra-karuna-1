import { useState } from "react";
import PageShell from "@/components/site/PageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      toast.success(
        "Thank you — our team will reach out within one business day.",
      );
      (e.target as HTMLFormElement).reset();
      setSubmitting(false);
    }, 600);
  };

  return (
    <PageShell
      eyebrow="Contact"
      title="We're Here to Listen"
      intro="Reach out for a confidential consultation. Whether it's for you, your child or a loved one — we'll guide you through the next steps with care."
    >
      <section className="py-16 bg-background">
        <div className="container-x grid sm:grid-cols-3 gap-5 mb-12">
          {[
            {
              icon: MapPin,
              title: "Visit Us",
              lines: [
                "226, Kanadia Main Rd",
                "Vaibhav Nagar Extension",
                "Indore, Madhya Pradesh 452016",
              ],
            },
            {
              icon: Phone,
              title: "Call Us",
              lines: [
                "Recovery: +91 91780 38941",
                "Therapy: +91 78792 67774",
                "Mon–Sat, 10am – 7pm",
              ],
            },
            {
              icon: Mail,
              title: "Email Us",
              lines: ["vajrakaruna4485@gmail.com", "We reply within 24 hours"],
            },
          ].map(({ icon: Icon, title, lines }) => (
            <div key={title} className="card-pro p-6 text-center">
              <div className="inline-flex items-center justify-center h-11 w-11 rounded-xl bg-primary-deep text-primary mb-3">
                <Icon className="h-5 w-5" />
              </div>

              <h3 className="font-display text-base font-semibold text-primary-deep mb-1.5">
                {title}
              </h3>

              {lines.map((l) => (
                <p
                  key={l}
                  className="text-muted-foreground text-xs leading-relaxed break-words"
                >
                  {l}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="container-x grid lg:grid-cols-2 gap-12">
          <div>
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-primary" />
              <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">
                Book a Consultation
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-primary-deep leading-tight mb-6">
              Send us a message
            </h2>

            <form onSubmit={onSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    name="name"
                    required
                    placeholder="Your name"
                    className="mt-1.5 h-11 rounded-xl"
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    name="phone"
                    required
                    placeholder="+91 …"
                    className="mt-1.5 h-11 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="mt-1.5 h-11 rounded-xl"
                />
              </div>

              <div>
                <Label htmlFor="subject">I'm enquiring about</Label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder="Child therapy, addiction recovery, counselling…"
                  className="mt-1.5 h-11 rounded-xl"
                />
              </div>

              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us a little about what brings you here."
                  className="mt-1.5 rounded-xl"
                />
              </div>

              <Button
                disabled={submitting}
                type="submit"
                size="lg"
                className="bg-primary-deep hover:bg-primary-deep/90 text-white rounded-full px-8 h-12 w-full sm:w-auto"
              >
                {submitting ? "Sending…" : "Send Message"}
              </Button>

              <p className="text-xs text-muted-foreground">
                Your details are kept strictly confidential.
              </p>
            </form>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden shadow-card border h-[260px] sm:h-[340px] md:h-[400px]">
              <iframe
                title="Vajra Karuna location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.236314642038!2d75.91616157490196!3d22.719456279387366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962e2c372aa77d3%3A0xa869e621881426cf!2s226%2C%20Kanadia%20Main%20Rd%2C%20Vaibhav%20Nagar%20Extension%2C%20c%20extension%2C%20Vaibhav%20Nagar%20Sector%20A%2C%20Indore%2C%20Madhya%20Pradesh%20452016!5e0!3m2!1sen!2sin!4v1777987852045!5m2!1sen!2sin"
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="bg-primary-deep text-white rounded-2xl p-6 md:p-8">
              <Clock className="h-7 w-7 text-primary mb-3" />

              <h3 className="font-display text-xl font-semibold mb-3">
                Clinic Hours
              </h3>

              <ul className="text-sm space-y-1.5 text-white/80">
                <li className="flex justify-between">
                  <span>Monday – Friday</span>
                  <span>10:00 – 19:00</span>
                </li>

                <li className="flex justify-between">
                  <span>Saturday</span>
                  <span>10:00 – 17:00</span>
                </li>

                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span>By appointment</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

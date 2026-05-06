import { useState } from "react";
// import {
//   Phone,
//   CircleAlert as AlertCircle,
//   X,
//   MessageCircle,
// } from "lucide-react";
// import { FaWhatsapp } from "react-icons/fa";

export default function StickyCTA() {
  // const [openWhatsapp, setOpenWhatsapp] = useState(false);

  // const services = [
  //   "Depression Therapy",
  //   "Anxiety Treatment",
  //   "Trauma & PTSD",
  //   "Relationship Counselling",
  //   "Individual Therapy",
  // ];

  // const items = [
  // {
  //   Icon: Phone,
  //   label: "Recovery",
  //   href: "tel:+919178038941",
  //   cls: "bg-primary-deep text-white hover:bg-primary-deep/90",
  // },

  // {
  //   Icon: AlertCircle,
  //   label: "Therapy",
  //   href: "tel:+917879267774",
  //   cls: "bg-primary text-primary-foreground hover:bg-primary/90",
  // },
  // ];

  return (
    <>
      {/* Sticky Buttons */}
      {/* <div className="absolute right-3 bottom-3 sm:right-4 sm:bottom-4 z-50 flex flex-col gap-2 sm:gap-3">
        {items.map(({ Icon, label, href, cls }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            aria-label={label}
            className={`group flex items-center gap-2 rounded-full shadow-elegant pl-3 pr-3 sm:pr-4 h-11 sm:h-12 transition-all duration-300 ${cls}`}
          >
            <span className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/15 shrink-0">
              <Icon className="h-4 w-4" />
            </span>

            <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
              {label}
            </span>
          </a>
        ))} */}

      {/* Sticky WhatsApp Button */}
      {/* <button
          onClick={() => setOpenWhatsapp(!openWhatsapp)}
          aria-label="WhatsApp"
          className="group flex items-center justify-center rounded-full shadow-2xl h-14 w-14 bg-[#25D366] text-white hover:scale-105 transition-all duration-300"
        >
          {openWhatsapp ? (
            <X className="h-7 w-7" />
          ) : (
            <FaWhatsapp className="h-7 w-7" />
          )}
        </button>
      </div> */}

      {/* WhatsApp Popup */}
      {/* {openWhatsapp && (
        <div className="fixed bottom-24 right-3 sm:right-4 z-50 w-[320px] sm:w-[360px] overflow-hidden rounded-[28px] bg-white shadow-2xl border border-white/20 animate-in slide-in-from-bottom-5 duration-300"> */}

      {/* Header */}
      {/* <div className="bg-[#25D366] p-5 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-14 w-14 rounded-full bg-white flex items-center justify-center">
                <FaWhatsapp className="h-8 w-8 text-[#25D366]" />
              </div>

              <div>
                <h3 className="text-xl font-bold leading-none">
                  Avanya Singh
                </h3>

                <p className="text-white/90 text-sm mt-1">
                  Psychologist
                </p>
              </div>
            </div> */}
      {/* 
            <button
              onClick={() => setOpenWhatsapp(false)}
              className="h-12 w-12 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/20 transition"
            >
              <X className="h-6 w-6" />
            </button>
          </div> */}

      {/* Body */}
      {/* <div className="bg-[#f6f7fb] p-5 max-h-[420px] overflow-y-auto">
            <p className="text-gray-600 text-lg mb-5">
              Choose a service to start conversation:
            </p>

            <div className="space-y-4">
              {services.map((service) => (
                <a
                  key={service}
                  href={`https://wa.me/919178038941?text=${encodeURIComponent(
                    `Hello, I need help regarding ${service}`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl bg-white px-5 py-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span className="text-[18px] font-medium text-gray-700">
                    {service}
                  </span>

                  <MessageCircle className="h-6 w-6 text-gray-400" />
                </a>
              ))}
            </div>
          </div>
        </div> */}
      {/* )} */}
    </>
  );
}

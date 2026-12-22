"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Gift,
  MessageCircle,
  Pause,
  Play,
  Sparkles,
  X,
  ZoomIn,
} from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";

export interface FestiveOfferPoster {
  id: string;
  image: string;
  title: string;
  color: string;
  fabric: string;
  gsm: string;
  originalPrice: number;
  offerPrice: number;
  moq: string;
  productHref: string;
  contactProduct: string;
}

const CHRISTMAS_OFFER_POSTERS: FestiveOfferPoster[] = [
  {
    id: "regular-fit-rn-white",
    image: "/images/christmas-sale/01-regular-fit-round-neck-white-180gsm.jpg",
    title: "Regular Fit Round Neck T-Shirt",
    color: "White",
    fabric: "PolyCotton Blend",
    gsm: "180 GSM",
    originalPrice: 95,
    offerPrice: 65,
    moq: "10 pcs",
    productHref: "/products/regular-fit/polycotton-180gsm",
    contactProduct: "Regular Fit T-Shirts",
  },
  {
    id: "polycotton-polo-black",
    image: "/images/christmas-sale/02-polycotton-polo-black-220gsm.jpg",
    title: "Polycotton Polo",
    color: "Black",
    fabric: "Polycotton Blend",
    gsm: "220 GSM",
    originalPrice: 145,
    offerPrice: 130,
    moq: "10 pcs",
    productHref: "/products/polo/polycotton-220gsm",
    contactProduct: "Polo T-Shirts",
  },
  {
    id: "pc-polo-royal-blue",
    image: "/images/christmas-sale/03-pc-polo-royal-blue-220gsm.jpg",
    title: "PC Polo",
    color: "Royal Blue",
    fabric: "PolyCotton Blend",
    gsm: "220 GSM",
    originalPrice: 145,
    offerPrice: 130,
    moq: "10 pcs",
    productHref: "/products/polo/polycotton-220gsm",
    contactProduct: "Polo T-Shirts",
  },
  {
    id: "pc-polo-grey-melange",
    image: "/images/christmas-sale/04-pc-polo-grey-melange-220gsm.jpg",
    title: "PC Polo",
    color: "Grey Melange",
    fabric: "PolyCotton Blend",
    gsm: "220 GSM",
    originalPrice: 145,
    offerPrice: 130,
    moq: "10 pcs",
    productHref: "/products/polo/polycotton-220gsm",
    contactProduct: "Polo T-Shirts",
  },
  {
    id: "cotton-polo-navy",
    image: "/images/christmas-sale/05-cotton-polo-navy-240gsm.jpg",
    title: "100% Cotton Polo",
    color: "Navy",
    fabric: "100% Cotton",
    gsm: "240 GSM",
    originalPrice: 285,
    offerPrice: 220,
    moq: "10 pcs",
    productHref: "/products/polo/cotton-240gsm",
    contactProduct: "Polo T-Shirts",
  },
  {
    id: "saleena-polo-black",
    image: "/images/christmas-sale/06-saleena-polo-black-160gsm.jpg",
    title: "Saleena Polyester Polo",
    color: "Black",
    fabric: "Saleena Polyester",
    gsm: "160 GSM",
    originalPrice: 140,
    offerPrice: 120,
    moq: "10 pcs",
    productHref: "/products/polo/saleena-polo-160gsm",
    contactProduct: "Polo T-Shirts",
  },
  {
    id: "saleena-polo-golden-yellow",
    image: "/images/christmas-sale/07-saleena-polo-golden-yellow-160gsm.jpg",
    title: "Saleena Polyester Polo",
    color: "Golden Yellow",
    fabric: "Saleena Polyester",
    gsm: "160 GSM",
    originalPrice: 140,
    offerPrice: 120,
    moq: "10 pcs",
    productHref: "/products/polo/saleena-polo-160gsm",
    contactProduct: "Polo T-Shirts",
  },
  {
    id: "saleena-polo-maroon",
    image: "/images/christmas-sale/08-saleena-polo-maroon-160gsm.jpg",
    title: "Saleena Polyester Polo",
    color: "Maroon",
    fabric: "Saleena Polyester",
    gsm: "160 GSM",
    originalPrice: 140,
    offerPrice: 120,
    moq: "10 pcs",
    productHref: "/products/polo/saleena-polo-160gsm",
    contactProduct: "Polo T-Shirts",
  },
  {
    id: "cotton-polo-maroon",
    image: "/images/christmas-sale/09-cotton-polo-maroon-240gsm.jpg",
    title: "100% Cotton Polo",
    color: "Maroon",
    fabric: "100% Cotton",
    gsm: "240 GSM",
    originalPrice: 285,
    offerPrice: 220,
    moq: "10 pcs",
    productHref: "/products/polo/cotton-240gsm",
    contactProduct: "Polo T-Shirts",
  },
  {
    id: "honeycomb-polo-navy",
    image: "/images/christmas-sale/10-honeycomb-polo-navy-160gsm.jpg",
    title: "Honeycomb Polyester Polo",
    color: "Navy",
    fabric: "Honeycomb Polyester",
    gsm: "160 GSM",
    originalPrice: 160,
    offerPrice: 120,
    moq: "10 pcs",
    productHref: "/products/polo/honeycomb-160gsm-polo",
    contactProduct: "Polo T-Shirts",
  },
  {
    id: "dot-knit-rn-navy",
    image: "/images/christmas-sale/11-dot-knit-round-neck-navy-160gsm.jpg",
    title: "Dot Knit Polyester Round Neck",
    color: "Navy",
    fabric: "Dot Knit Polyester",
    gsm: "160 GSM",
    originalPrice: 120,
    offerPrice: 85,
    moq: "10 pcs",
    productHref: "/products/regular-fit/dot-knit-160gsm",
    contactProduct: "Regular Fit T-Shirts",
  },
  {
    id: "cotton-hoodie-black",
    image: "/images/christmas-sale/12-cotton-hoodie-no-zip-black-300gsm.jpg",
    title: "100% Cotton Hoodie (Without Zip)",
    color: "Black",
    fabric: "100% Cotton",
    gsm: "300 GSM",
    originalPrice: 496,
    offerPrice: 445,
    moq: "10 pcs",
    productHref: "/products/hoodie/cotton-fleece-300gsm-hoodie-without-zip",
    contactProduct: "Custom Merchandise",
  },
];

function getDiscountPercent(originalPrice: number, offerPrice: number) {
  return Math.round(((originalPrice - offerPrice) / originalPrice) * 100);
}

export default function ChristmasOfferBanner() {
  const siteSettings = useSiteSettings();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [activePosterIndex, setActivePosterIndex] = useState<number | null>(null);

  const phoneNumber = siteSettings.whatsAppNumber
    ? siteSettings.whatsAppNumber.replace(/\D/g, "")
    : "919944466311";

  const activePoster =
    activePosterIndex !== null ? CHRISTMAS_OFFER_POSTERS[activePosterIndex] : null;

  // Gentle auto-scroll that loops seamlessly through the 12 posters (sub-pixel safe for 60–144Hz)
  useEffect(() => {
    const el = trackRef.current;
    if (!el || isPaused || isHovered || activePosterIndex !== null) return;

    let rafId = 0;
    let lastTime = performance.now();
    let floatPos = el.scrollLeft;
    const speedPxPerSec = 45;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const halfWidth = el.scrollWidth / 2;
      if (halfWidth > 0) {
        // Keep floatPos in sync if user manually clicked prev/next or swiped
        if (Math.abs(el.scrollLeft - floatPos) > 2) {
          floatPos = el.scrollLeft;
        }
        floatPos += speedPxPerSec * dt;
        if (floatPos >= halfWidth) {
          floatPos -= halfWidth;
        }
        el.scrollLeft = floatPos;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, isHovered, activePosterIndex]);

  // Keyboard navigation inside lightbox modal
  useEffect(() => {
    if (activePosterIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActivePosterIndex(null);
      } else if (event.key === "ArrowRight") {
        setActivePosterIndex((prev) =>
          prev === null ? null : (prev + 1) % CHRISTMAS_OFFER_POSTERS.length
        );
      } else if (event.key === "ArrowLeft") {
        setActivePosterIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + CHRISTMAS_OFFER_POSTERS.length) % CHRISTMAS_OFFER_POSTERS.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePosterIndex]);

  const scrollByCards = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 360, behavior: "smooth" });
  };

  const handleRequestQuote = (poster: FestiveOfferPoster) => {
    setActivePosterIndex(null);
    window.dispatchEvent(
      new CustomEvent("select-product", {
        detail: {
          product: poster.contactProduct,
          message: `Hi! I'm interested in the Christmas & New Year Offer (20th Dec – 10th Jan): ${poster.title} (${poster.color}, ${poster.fabric}, ${poster.gsm}) at ₹${poster.offerPrice}/pc (Catalogue ₹${poster.originalPrice}), MOQ ${poster.moq}.`,
        },
      })
    );
    const target = document.querySelector("#contact");
    if (target) {
      const headerOffset = 90;
      const position = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: position, behavior: "smooth" });
    }
  };

  const getWhatsAppUrl = (poster: FestiveOfferPoster) => {
    const text = `Hi Cut N Stitch Apparel! I'm interested in the Christmas & New Year Offer (20th Dec – 10th Jan):\n• ${poster.title} – ${poster.color}\n• ${poster.fabric} | ${poster.gsm}\n• Festive Offer Price: ₹${poster.offerPrice} (Actual ₹${poster.originalPrice})\n• MOQ: ${poster.moq}\nPlease share available sizes and order details.`;
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
  };

  // Duplicate list once for seamless infinite horizontal sliding
  const loopPosters = [...CHRISTMAS_OFFER_POSTERS, ...CHRISTMAS_OFFER_POSTERS];

  return (
    <section
      id="christmas-offer"
      aria-label="Christmas and New Year Offer"
      style={{ paddingTop: "calc(var(--header-height, 68px) + 0.75rem)" }}
      className="relative z-20 mx-auto w-full max-w-7xl px-3 pb-0 sm:px-6 lg:px-8"
    >
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative overflow-hidden rounded-2xl border border-[#d4af37]/35 bg-gradient-to-r from-[#1a0709]/95 via-[#0f172a]/95 to-[#071f14]/95 shadow-[0_12px_40px_-16px_rgba(212,175,55,0.35)] backdrop-blur-md"
      >
        {/* Subtle festive top shimmer accent line */}
        <div className="h-[2px] w-full bg-gradient-to-r from-red-600 via-[#d4af37] to-emerald-500" />

        {/* Subtle ambient festive glows */}
        <div className="pointer-events-none absolute -left-16 -top-16 h-40 w-40 rounded-full bg-red-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-emerald-600/20 blur-3xl" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-20 w-72 -translate-x-1/2 rounded-full bg-[#d4af37]/10 blur-2xl" />

        {/* Compact header row */}
        <div className="relative z-10 flex items-center justify-between gap-2 px-3 pt-2 pb-1.5 sm:px-4 sm:pt-2.5">
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
            <span className="inline-flex items-center gap-1 rounded-full border border-red-400/40 bg-red-600/25 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-100 sm:px-2.5 sm:text-[11px]">
              <Gift size={11} className="shrink-0 text-[#f6d56a]" />
              <span className="truncate">Christmas &amp; New Year Offer</span>
            </span>

            <span className="inline-flex items-center gap-1 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/15 px-2 py-0.5 text-[10px] font-semibold text-[#f6d56a] sm:px-2.5 sm:text-[11px]">
              <Calendar size={10} className="shrink-0" />
              20th Dec – 10th Jan
            </span>

            <span className="hidden items-center gap-1 text-[11px] font-medium text-white/75 md:inline-flex">
              <Sparkles size={11} className="text-[#d4af37]" />
              12 Festive Deals • MOQ 10 pcs • Tap any poster to view &amp; order
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              aria-label="Scroll offers left"
              className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-black sm:h-7 sm:w-7"
            >
              <ChevronLeft size={13} />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Resume auto slide" : "Pause auto slide"}
              title={isPaused ? "Resume auto slide" : "Pause auto slide"}
              className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-black sm:h-7 sm:w-7"
            >
              {isPaused ? <Play size={11} /> : <Pause size={11} />}
            </button>
            <button
              type="button"
              onClick={() => scrollByCards(1)}
              aria-label="Scroll offers right"
              className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-black sm:h-7 sm:w-7"
            >
              <ChevronRight size={13} />
            </button>
          </div>
        </div>

        {/* Edge fade masks + sliding poster track */}
        <div className="relative pb-2.5">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 bg-gradient-to-r from-[#1a0709] to-transparent sm:w-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-5 bg-gradient-to-l from-[#071f14] to-transparent sm:w-10" />

          <div
            ref={trackRef}
            className="hide-scrollbar flex gap-2 overflow-x-auto px-3 sm:gap-2.5 sm:px-4"
          >
            {loopPosters.map((poster, loopIdx) => {
              const realIdx = loopIdx % CHRISTMAS_OFFER_POSTERS.length;
              const discount = getDiscountPercent(poster.originalPrice, poster.offerPrice);

              return (
                <button
                  key={`${poster.id}-${loopIdx}`}
                  type="button"
                  onClick={() => setActivePosterIndex(realIdx)}
                  aria-label={`View offer poster: ${poster.title} ${poster.color} at ₹${poster.offerPrice}`}
                  className="group relative flex w-[122px] shrink-0 flex-col overflow-hidden rounded-xl border border-white/15 bg-black/50 text-left shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4af37]/80 hover:shadow-[0_10px_24px_-8px_rgba(212,175,55,0.45)] sm:w-[134px] md:w-[142px]"
                >
                  {/* Full poster image in compact square frame */}
                  <div className="relative aspect-square w-full overflow-hidden bg-neutral-950">
                    <Image
                      src={poster.image}
                      alt={`${poster.title} ${poster.color} (${poster.gsm}) Christmas & New Year Offer ₹${poster.offerPrice}`}
                      fill
                      sizes="(max-width: 640px) 122px, (max-width: 768px) 134px, 142px"
                      className="object-contain transition-transform duration-500 group-hover:scale-105"
                      loading={loopIdx < CHRISTMAS_OFFER_POSTERS.length ? "eager" : "lazy"}
                    />
                    <span className="absolute left-1.5 top-1.5 rounded-full bg-red-600/95 px-1.5 py-0.5 text-[9px] font-extrabold tracking-tight text-white shadow">
                      -{discount}%
                    </span>
                    <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/35 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#d4af37]/70 bg-black/80 px-2 py-0.5 text-[10px] font-bold text-[#f6d56a]">
                        <ZoomIn size={11} />
                        View
                      </span>
                    </span>
                  </div>

                  {/* Compact label strip underneath poster */}
                  <div className="flex items-center justify-between gap-1 border-t border-white/10 bg-black/75 px-1.5 py-1 sm:px-2 sm:py-1.5">
                    <div className="min-w-0">
                      <p className="truncate text-[10px] font-semibold leading-tight text-white">
                        {poster.title}
                      </p>
                      <p className="truncate text-[9px] leading-tight text-white/60">
                        {poster.color} • {poster.gsm}
                      </p>
                    </div>
                    <div className="shrink-0 text-right leading-none">
                      <p className="text-[11px] font-extrabold text-[#f6d56a]">
                        ₹{poster.offerPrice}
                      </p>
                      <p className="text-[9px] text-white/45 line-through">
                        ₹{poster.originalPrice}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Full-poster preview modal */}
      <AnimatePresence>
        {activePoster && activePosterIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActivePosterIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${activePoster.title} Christmas & New Year Offer`}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#d4af37]/40 bg-[#0b1120] shadow-2xl"
            >
              {/* Modal top bar */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-black/50 px-4 py-2.5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-red-600/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      20th Dec – 10th Jan
                    </span>
                    <span className="text-[11px] font-medium text-white/60">
                      {activePosterIndex + 1} / {CHRISTMAS_OFFER_POSTERS.length}
                    </span>
                  </div>
                  <h3 className="mt-1 truncate text-sm font-bold text-white sm:text-base">
                    {activePoster.title} — {activePoster.color}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePosterIndex(null)}
                  aria-label="Close offer poster"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-black"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Poster view with prev/next */}
              <div className="relative flex flex-1 items-center justify-center bg-black p-3 sm:p-4">
                <div className="relative h-[52vh] w-full sm:h-[60vh]">
                  <Image
                    src={activePoster.image}
                    alt={`${activePoster.title} ${activePoster.color} Christmas & New Year Sale Poster`}
                    fill
                    sizes="(max-width: 768px) 92vw, 640px"
                    className="object-contain"
                    priority
                  />
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setActivePosterIndex(
                      (activePosterIndex - 1 + CHRISTMAS_OFFER_POSTERS.length) %
                        CHRISTMAS_OFFER_POSTERS.length
                    )
                  }
                  aria-label="Previous offer poster"
                  className="absolute left-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white transition hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-black sm:left-4"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActivePosterIndex(
                      (activePosterIndex + 1) % CHRISTMAS_OFFER_POSTERS.length
                    )
                  }
                  aria-label="Next offer poster"
                  className="absolute right-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white transition hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-black sm:right-4"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              {/* Bottom CTA actions */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-white/10 bg-black/60 px-4 py-3">
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-extrabold text-[#f6d56a]">
                    ₹{activePoster.offerPrice}
                  </span>
                  <span className="text-xs text-white/50 line-through">
                    ₹{activePoster.originalPrice}
                  </span>
                  <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
                    MOQ {activePoster.moq}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={activePoster.productHref}
                    onClick={() => setActivePosterIndex(null)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:border-[#d4af37] hover:text-[#f6d56a]"
                  >
                    View Product
                    <ArrowRight size={13} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleRequestQuote(activePoster)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#d4af37] px-3.5 py-1.5 text-xs font-bold text-black transition hover:brightness-110"
                  >
                    Get Quote
                  </button>
                  <a
                    href={getWhatsAppUrl(activePoster)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-1.5 text-xs font-bold text-white transition hover:brightness-110"
                  >
                    <MessageCircle size={13} />
                    WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

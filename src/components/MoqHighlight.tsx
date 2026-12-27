"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Factory,
  PackageCheck,
  Palette,
  Sparkles,
} from "lucide-react";

export default function MoqHighlight() {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector("#contact");
    if (target) {
      const headerOffset = 90;
      const position = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: position, behavior: "smooth" });
    }
  };

  return (
    <section
      id="moq-policy"
      aria-label="Order Quantity and Live Stock Policy"
      className="relative z-10 overflow-hidden bg-transparent py-5 sm:py-7 lg:py-8"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative overflow-hidden rounded-3xl border border-[#d4af37]/40 bg-white/90 p-4 shadow-[0_20px_60px_-24px_rgba(212,175,55,0.28)] backdrop-blur-md sm:p-6 lg:p-7 dark:bg-slate-900/90"
        >
          {/* Top accent line */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-emerald-500 via-[#d4af37] to-amber-500" />
          <div className="pointer-events-none absolute -left-20 -top-20 h-44 w-44 rounded-full bg-emerald-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 -bottom-20 h-44 w-44 rounded-full bg-[#d4af37]/15 blur-3xl" />

          {/* Section header */}
          <div className="relative z-10 mb-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#8A6A1F] dark:text-[#f6d56a]">
                <Sparkles size={12} />
                Order Quantity Guide
              </span>
              <h2 className="text-lg font-extrabold tracking-tight text-slate-950 sm:text-xl dark:text-white">
                Check Live Stock First for{" "}
                <span className="text-emerald-600 dark:text-emerald-400">Zero MOQ</span>
              </h2>
            </div>

            <Link
              href="/live-stock"
              className="group inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-[0_6px_18px_-4px_rgba(16,185,129,0.55)] transition-all hover:scale-[1.03] hover:bg-emerald-500 sm:text-sm"
            >
              <PackageCheck size={15} />
              Check Live Stock
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Two highlighted policy cards */}
          <div className="relative z-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
            {/* Card 1: Ready Stock — NO MOQ */}
            <div className="group flex h-full flex-col justify-between rounded-2xl border border-emerald-500/40 bg-emerald-50/75 p-5 transition-all duration-300 hover:border-emerald-500/70 hover:shadow-[0_12px_30px_-14px_rgba(16,185,129,0.35)] dark:bg-emerald-950/35">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                    <CheckCircle2 size={12} />
                    Ready Stock Items
                  </span>
                  <span className="rounded-full border border-emerald-600/30 bg-white px-2.5 py-0.5 text-xs font-black tracking-tight text-emerald-700 dark:border-emerald-400/40 dark:bg-emerald-900/50 dark:text-emerald-300">
                    NO MOQ
                  </span>
                </div>

                <h3 className="mt-3.5 text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl dark:text-white">
                  No Minimum Order Quantity
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  For all <strong className="font-semibold text-slate-950 dark:text-white">ready stock items</strong>, you can order{" "}
                  <strong className="font-semibold text-emerald-700 dark:text-emerald-300">any quantity</strong> as per live availability.{" "}
                  <strong className="font-semibold text-slate-950 dark:text-white">Any range of customization &amp; branding</strong> can be done directly on live stock.
                </p>

                <div className="mt-3.5 flex flex-wrap gap-2">
                  {["No MOQ Limit", "Printing & Embroidery", "Custom Labels & Branding"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-full border border-emerald-600/20 bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 dark:border-emerald-500/25 dark:bg-slate-900/70 dark:text-emerald-200"
                      >
                        <Palette size={11} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-emerald-600/15 dark:border-emerald-500/20 flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-emerald-800/80 dark:text-emerald-200/80">
                  Updated directly from our inventory
                </span>
                <Link
                  href="/live-stock"
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-emerald-700 transition hover:underline dark:text-emerald-300"
                >
                  View Live Stock
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* Card 2: Without Stock — MOQ 100 Pieces */}
            <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#d4af37]/40 bg-[#FFF8E8]/80 p-5 transition-all duration-300 hover:border-[#d4af37]/80 hover:shadow-[0_12px_30px_-14px_rgba(212,175,55,0.35)] dark:bg-[#d4af37]/10">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d4af37] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-black shadow-sm">
                    <Factory size={12} />
                    Without Stock Items
                  </span>
                  <span className="rounded-full border border-[#8A6A1F]/30 bg-white px-2.5 py-0.5 text-xs font-black tracking-tight text-[#8A6A1F] dark:border-[#d4af37]/40 dark:bg-slate-900/70 dark:text-[#f6d56a]">
                    MOQ: 100 PCS
                  </span>
                </div>

                <h3 className="mt-3.5 text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl dark:text-white">
                  100 Pieces Minimum Order
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  For styles, colors, or GSMs{" "}
                  <strong className="font-semibold text-slate-950 dark:text-white">without live stock</strong>, custom manufacturing starts at{" "}
                  <strong className="font-semibold text-[#8A6A1F] dark:text-[#f6d56a]">100 pieces</strong> per order. Please{" "}
                  <Link href="/live-stock" className="font-semibold text-slate-950 underline decoration-[#d4af37]/60 underline-offset-2 hover:text-[#f6d56a] dark:text-white">check our Live Stock first</Link>{" "}
                  for no-MOQ availability.
                </p>

                <div className="mt-3.5 flex flex-wrap gap-2">
                  {["Made-to-Order Production", "Custom GSM & Colors", "Full OEM / Private Label"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-full border border-[#d4af37]/30 bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#6b5218] dark:border-[#d4af37]/30 dark:bg-slate-900/70 dark:text-[#f6d56a]"
                      >
                        <Sparkles size={11} className="shrink-0 text-[#b89228] dark:text-[#d4af37]" />
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#d4af37]/20 flex flex-wrap items-center justify-between gap-2">
                <Link
                  href="/live-stock"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#8A6A1F] transition hover:underline dark:text-[#f6d56a]"
                >
                  Check Live Stock First
                  <ArrowRight size={13} />
                </Link>
                <a
                  href="#contact"
                  onClick={scrollToContact}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#d4af37]/50 bg-white px-3 py-1 text-xs font-bold text-slate-900 transition hover:bg-[#d4af37] hover:text-black dark:bg-slate-900 dark:text-white dark:hover:bg-[#d4af37] dark:hover:text-black"
                >
                  Request Custom Quote
                </a>
              </div>
            </div>
          </div>

          {/* Subtle bottom tip bar */}
          <div className="relative z-10 mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-xs font-medium text-slate-600 dark:text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>
              Want smaller quantities with complete customization &amp; branding?{" "}
              <Link
                href="/live-stock"
                className="font-bold text-emerald-700 underline underline-offset-2 hover:text-emerald-600 dark:text-emerald-400"
              >
                Check Live Stock now →
              </Link>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

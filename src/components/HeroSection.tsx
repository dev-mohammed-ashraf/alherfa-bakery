"use client";

import React from "react";
import { m } from "motion/react";
import { Menu, ShoppingCart, ShoppingBag, ArrowLeft } from "lucide-react";
import { BAKERY_WHATSAPP_GREETING_URL, NAV_ITEMS } from "@/data/bakery";
import { ARTISAN_EASE } from "./MotionPrimitives";
import {
  BrandLogo,
  BrickOvenIcon,
  ChefHatIcon,
  OrganicLeafIcon,
  WhatsAppIcon,
} from "./Icons";

interface HeroSectionProps {
  activeSection: string;
  cartCount: number;
  cartBump: boolean;
  onOpenCart: () => void;
  onOpenMobileMenu: () => void;
}

export function HeroSection({
  activeSection,
  cartCount,
  cartBump,
  onOpenCart,
  onOpenMobileMenu,
}: HeroSectionProps) {
  return (
    <>
      {/* ===================== MOBILE HEADER (matches iPhone mockup, sticky) ===================== */}
      <header className="sticky top-0 z-50 flex items-center justify-between bg-[#F9EAD9]/95 backdrop-blur-sm px-3.5 sm:px-6 py-2 rounded-b-[22px] shadow-[0_4px_16px_rgba(62,30,12,0.09)] -mb-4 lg:hidden">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="فتح القائمة"
          className="min-w-[44px] min-h-[44px] flex items-center justify-center text-espresso-900 rounded-full hover:bg-parchment-300/70 transition"
        >
          <Menu className="w-6 h-6" strokeWidth={2.2} />
        </button>

        <BrandLogo compact />

        <button
          type="button"
          onClick={onOpenCart}
          aria-label="سلة المشتريات"
          className="relative min-w-[44px] min-h-[44px] flex items-center justify-center text-espresso-900 rounded-full hover:bg-parchment-300/70 transition"
        >
          <ShoppingCart className="w-[22px] h-[22px]" strokeWidth={2} />
          <span
            className={`absolute top-1 left-1 min-w-[18px] h-[18px] px-1 rounded-full bg-espresso-800 text-[#FFF9F2] text-[0.68rem] font-extrabold flex items-center justify-center leading-none ${
              cartBump ? "animate-badge-bump" : ""
            }`}
          >
            {cartCount}
          </span>
        </button>
      </header>

      {/* ===================== HERO SECTION ===================== */}
      <section
        id="home"
        className="relative w-full overflow-hidden lg:min-h-[560px] xl:min-h-[630px] lg:aspect-[1048/446] 2xl:max-h-[850px]"
      >
        {/* ---------- DESKTOP TOP NAVIGATION (links dead-centered relative to full viewport width) ---------- */}
        <m.nav
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: ARTISAN_EASE }}
          aria-label="التنقل الرئيسي"
          className="hidden lg:grid lg:grid-cols-[1fr_auto_1fr] relative z-30 items-center pt-3 xl:pt-4 pb-2 px-[clamp(1.25rem,3vw,4rem)]"
        >
          {/* RIGHT (RTL Col 1): Brand Logo right-aligned cleanly over the cream panel */}
          <div className="justify-self-start pt-0.5">
            <BrandLogo />
          </div>

          {/* CENTER (Col 2): Navigation links mathematically centered across full screen width */}
          <ul className="justify-self-center flex items-center gap-[clamp(0.85rem,1.6vw,2.1rem)]">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`relative pb-1.5 text-[clamp(0.82rem,0.92vw,1.04rem)] font-bold whitespace-nowrap transition-colors duration-200 ${
                      isActive
                        ? "text-honey-light"
                        : "text-[#F5E7D7] hover:text-honey-light"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute bottom-0 right-0 h-[2px] rounded-full bg-honey-light transition-all duration-200 ${
                        isActive ? "w-full" : "w-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* FAR LEFT (RTL Col 3): Order CTA Pill + Shopping Cart with Gold Badge */}
          <div className="justify-self-end flex items-center gap-3 xl:gap-4">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-honey-light to-honey-dark text-espresso-950 font-extrabold text-[clamp(0.8rem,0.88vw,0.96rem)] px-3.5 xl:px-5 py-1.5 shadow-[0_4px_12px_rgba(18,7,2,0.34)] hover:brightness-105 hover:-translate-y-0.5 transition whitespace-nowrap"
            >
              <span>اطلب الآن</span>
              <span className="inline-flex items-center justify-center w-[21px] h-[21px] rounded-full border border-espresso-950/40">
                <ShoppingBag className="w-3 h-3" strokeWidth={2.3} />
              </span>
            </a>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="سلة المشتريات"
              className="relative p-1.5 text-[#F8EDE0] rounded-full hover:bg-white/15 transition"
            >
              <ShoppingCart className="w-[21px] h-[21px]" strokeWidth={2} />
              <span
                className={`absolute -top-0.5 -left-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-honey-light text-espresso-950 text-[0.68rem] font-extrabold flex items-center justify-center leading-none shadow ${
                  cartBump ? "animate-badge-bump" : ""
                }`}
              >
                {cartCount}
              </span>
            </button>
          </div>
        </m.nav>

        {/* ---------- DESKTOP HERO PHOTO LAYER (left 74% matching extended hero-bakery.jpg 1:1) ---------- */}
        <div className="hidden lg:block absolute top-0 left-0 w-[74%] h-[93.3%] z-[1] overflow-hidden bg-[#2A1308]">
          <m.img
            initial={{ scale: 1.045, opacity: 0.85 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: ARTISAN_EASE }}
            src="/images/hero-bakery.jpg?v=2"
            alt="كرواسون بالزبدة طازج وخبز ساوردو ريفي وسنابل قمح ذهبية في مخبز الحرفة"
            className="w-full h-full object-cover object-left-top"
          />
          {/* Subtle top espresso scrim so nav links read crisply */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(44,20,9,0.72) 0%, rgba(44,20,9,0.28) 14%, rgba(44,20,9,0) 30%)",
            }}
          />
        </div>

        {/* ---------- EXACT SILKY-SMOOTH VECTOR DESKTOP HERO S-WAVE & SAND RIBBON (1048x446) ---------- */}
        <svg
          viewBox="0 0 1048 446"
          preserveAspectRatio="none"
          shapeRendering="geometricPrecision"
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-[2]"
        >
          <defs>
            <linearGradient id="exactHeroCream" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FAF0E4" />
              <stop offset="52%" stopColor="#F8E9D7" />
              <stop offset="100%" stopColor="#F4DFC8" />
            </linearGradient>
            <linearGradient id="exactSandWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F2DFC9" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#EAD3B8" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#E7CEB1" stopOpacity="0.92" />
            </linearGradient>
          </defs>

          {/* Primary organic cream panel + pure vector anti-aliased S-wave (top shifted right so nav links always sit on dark photo) */}
          <path
            d="M 764,0
               C 734,44 658,62 608,88
               C 582,105 578,136 593,161
               C 611,191 658,216 658,260
               C 658,308 598,342 546,374
               C 502,400 442,392 368,396
               C 268,402 132,382 0,350
               L 0,446 L 1048,446 L 1048,0 Z"
            fill="url(#exactHeroCream)"
          />

          {/* Secondary subtle toasted-sand lower wave curving beneath the 3 feature badges */}
          <path
            d="M 0,368
               C 145,400 280,418 415,402
               C 510,391 585,402 678,422
               C 775,442 910,420 1048,392
               L 1048,446 L 0,446 Z"
            fill="url(#exactSandWave)"
          />

          {/* Soft lower cream blend into the Menu section background */}
          <path
            d="M 0,415
               C 240,432 455,414 670,436
               C 815,448 940,438 1048,425
               L 1048,446 L 0,446 Z"
            fill="#F7E6D3"
          />
        </svg>

        {/* ---------- MOBILE HERO IMAGE + CONVEX CREAM ARCH ---------- */}
        <div className="relative lg:hidden w-full h-[230px] sm:h-[300px] md:h-[365px] overflow-hidden bg-[#2A1308]">
          <m.img
            initial={{ scale: 1.05, opacity: 0.85 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.85, ease: ARTISAN_EASE }}
            src="/images/hero-bakery-mobile.jpg"
            alt="كرواسون بالزبدة وخبز ساوردو ريفي من مخبز الحرفة"
            className="w-full h-full object-cover object-center"
          />
          <svg
            viewBox="0 0 430 68"
            preserveAspectRatio="none"
            shapeRendering="geometricPrecision"
            aria-hidden="true"
            className="absolute -bottom-[1px] left-0 w-full h-[44px] sm:h-[52px] pointer-events-none"
          >
            <path d="M0,48 Q215,-16 430,48 L430,68 L0,68 Z" fill="#F9EAD9" />
          </svg>
        </div>

        {/* ---------- HERO COPY, CTAS & 3 FEATURE BADGES ---------- */}
        <div className="relative z-10 w-full bg-[#F9EAD9] lg:bg-transparent px-5 sm:px-8 pt-2 pb-8 lg:px-[clamp(1.5rem,3.2vw,4rem)] lg:pt-2 xl:pt-6 2xl:pt-10 lg:pb-6 flex justify-center lg:justify-start">
          {/* Desktop width kept safely at 33.8% so copy & buttons stay strictly inside the pure cream wave at every viewport from 1024px to 2560px */}
          <div className="w-full max-w-[420px] md:max-w-[540px] lg:max-w-none lg:w-[33.8%] text-center lg:text-right flex flex-col items-center lg:items-start">
            <m.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.08, ease: ARTISAN_EASE }}
              className="flex flex-col gap-1.5 xl:gap-2 font-black tracking-tight text-[clamp(2.1rem,7vw,3rem)] lg:text-[clamp(2.25rem,3.55vw,4.2rem)] leading-[1.32] mb-3.5 xl:mb-4 2xl:mb-5"
            >
              <span className="text-espresso-900">مخبز حرفي</span>
              <span className="text-terracotta">بمذاق أصيل</span>
            </m.h1>

            <m.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.18, ease: ARTISAN_EASE }}
              className="text-[clamp(0.88rem,2.4vw,0.98rem)] lg:text-[clamp(0.84rem,1vw,1.12rem)] font-semibold text-espresso-700 leading-[1.78] max-w-[345px] sm:max-w-[440px] lg:max-w-[440px] mb-5 xl:mb-6 2xl:mb-8"
            >
              مخبزنا يجمع بين الوصفات التقليدية والمكونات الطبيعية ليمنحك خبزاً
              طازجاً ومخبوزات استثنائية كل يوم.
            </m.p>

            {/* Primary & Secondary CTA Buttons */}
            <m.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.28, ease: ARTISAN_EASE }}
              className="w-full flex flex-col sm:flex-row sm:justify-center lg:justify-start items-center gap-2.5 xl:gap-3.5 mb-6 xl:mb-8"
            >
              <a
                href="#menu"
                className="w-full max-w-[310px] sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-honey-light to-honey-dark text-espresso-950 font-extrabold text-[clamp(0.86rem,0.94vw,1.02rem)] px-6 lg:px-[clamp(1rem,1.45vw,1.8rem)] py-2.5 shadow-gold hover:brightness-105 hover:-translate-y-0.5 transition whitespace-nowrap"
              >
                <span>اطلب الآن</span>
                <ArrowLeft className="w-4 h-4 shrink-0" strokeWidth={2.5} />
              </a>

              <a
                href={BAKERY_WHATSAPP_GREETING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full max-w-[310px] sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#FFF9F2]/60 border border-[#C0A284] text-espresso-900 font-bold text-[clamp(0.84rem,0.92vw,1rem)] px-5 lg:px-[clamp(0.9rem,1.3vw,1.6rem)] py-2.5 hover:bg-[#FFF9F2] hover:border-espresso-800 hover:-translate-y-0.5 transition whitespace-nowrap"
              >
                <span>تواصل معنا</span>
                <WhatsAppIcon className="w-[18px] h-[18px] xl:w-[19px] xl:h-[19px] text-espresso-850 shrink-0" />
              </a>
            </m.div>

            {/* 3 Artisan Highlights (nestled into the wider lower cream wave bay) */}
            <div
              className="w-full max-w-[380px] sm:max-w-[440px] lg:w-[118%] lg:max-w-[480px] grid grid-cols-3 gap-2 sm:gap-3 xl:gap-4"
              aria-label="مميزات مخبز الحرفة"
            >
              <m.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.36, ease: ARTISAN_EASE }}
                className="flex flex-col items-center text-center gap-1.5"
              >
                <ChefHatIcon className="w-7 h-7 sm:w-8 sm:h-8 xl:w-9 xl:h-9 2xl:w-10 2xl:h-10 text-ochre" />
                <span className="text-[clamp(0.73rem,0.82vw,0.94rem)] font-bold text-espresso-900 leading-[1.35]">
                  وصفات
                  <br />
                  حرفية أصيلة
                </span>
              </m.div>

              <m.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.44, ease: ARTISAN_EASE }}
                className="flex flex-col items-center text-center gap-1.5"
              >
                <BrickOvenIcon className="w-7 h-7 sm:w-8 sm:h-8 xl:w-9 xl:h-9 2xl:w-10 2xl:h-10 text-ochre" />
                <span className="text-[clamp(0.73rem,0.82vw,0.94rem)] font-bold text-espresso-900 leading-[1.35]">
                  مخبوزات
                  <br />
                  طازجة يومياً
                </span>
              </m.div>

              <m.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.52, ease: ARTISAN_EASE }}
                className="flex flex-col items-center text-center gap-1.5"
              >
                <OrganicLeafIcon className="w-7 h-7 sm:w-8 sm:h-8 xl:w-9 xl:h-9 2xl:w-10 2xl:h-10 text-ochre" />
                <span className="text-[clamp(0.73rem,0.82vw,0.94rem)] font-bold text-espresso-900 leading-[1.35]">
                  مكونات طبيعية
                  <br />
                  100%
                </span>
              </m.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

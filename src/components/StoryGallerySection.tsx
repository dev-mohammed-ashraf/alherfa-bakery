"use client";

import React from "react";
import { m } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { GALLERY_PHOTOS, type GalleryPhoto } from "@/data/bakery";
import { ARTISAN_EASE, FadeUp, VIEWPORT_ONCE } from "./MotionPrimitives";

interface StoryGallerySectionProps {
  onOpenStory: () => void;
  onSelectPhoto: (photo: GalleryPhoto) => void;
}

export function StoryGallerySection({
  onOpenStory,
  onSelectPhoto,
}: StoryGallerySectionProps) {
  return (
    <section className="relative z-[5] pt-2 pb-4 lg:pb-0">
      <div className="grid grid-cols-1 lg:grid-cols-[0.86fr_1.18fr] gap-6 lg:gap-7 items-stretch px-5 sm:px-8 lg:px-0 lg:ps-11 xl:ps-14 2xl:ps-20">
        {/* RIGHT SIDE (RTL Col 1): Gallery Collage — من أجواء مخبزنا */}
        <div
          id="gallery"
          className="flex flex-col justify-end lg:pb-7"
        >
          <FadeUp y={14}>
            <h2 className="text-[clamp(1.15rem,1.35vw,1.52rem)] font-black text-espresso-900 mb-3 text-right">
              من أجواء مخبزنا
            </h2>
          </FadeUp>

          {/* Exact 3-tile bento matching mockup:
              Right col: tall combined bakery rack photo (sourdough + croissant)
              Left col: 2 stacked tiles (berries croissant top + seeded rolls bottom) */}
          <div className="grid grid-cols-[1.26fr_0.86fr] gap-2.5 sm:gap-3">
            {/* Tall Wide Rack Tile (Right in RTL) */}
            <m.button
              type="button"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.56, delay: 0.06, ease: ARTISAN_EASE }}
              onClick={() => onSelectPhoto(GALLERY_PHOTOS.mainRack)}
              className="group relative w-full h-[212px] sm:h-[268px] md:h-[296px] lg:h-[276px] xl:h-[312px] 2xl:h-[356px] rounded-[18px] overflow-hidden bg-espresso-900 shadow-[0_8px_22px_rgba(62,30,12,0.14)] hover:-translate-y-0.5 transition-all duration-200"
            >
              <img
                src={GALLERY_PHOTOS.mainRack.src}
                alt={GALLERY_PHOTOS.mainRack.alt}
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
            </m.button>

            {/* Stacked Left Column (2 Tiles) */}
            <div className="flex flex-col gap-2.5 sm:gap-3">
              <m.button
                type="button"
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.54, delay: 0.14, ease: ARTISAN_EASE }}
                onClick={() => onSelectPhoto(GALLERY_PHOTOS.berries)}
                className="group relative w-full h-[101px] sm:h-[128px] md:h-[142px] lg:h-[132px] xl:h-[150px] 2xl:h-[172px] rounded-[16px] overflow-hidden bg-espresso-900 shadow-[0_8px_20px_rgba(62,30,12,0.13)] hover:-translate-y-0.5 transition-all duration-200"
              >
                <img
                  src={GALLERY_PHOTOS.berries.src}
                  alt={GALLERY_PHOTOS.berries.alt}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </m.button>

              <m.button
                type="button"
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.54, delay: 0.22, ease: ARTISAN_EASE }}
                onClick={() => onSelectPhoto(GALLERY_PHOTOS.rolls)}
                className="group relative w-full h-[101px] sm:h-[128px] md:h-[142px] lg:h-[132px] xl:h-[150px] 2xl:h-[172px] rounded-[16px] overflow-hidden bg-espresso-900 shadow-[0_8px_20px_rgba(62,30,12,0.13)] hover:-translate-y-0.5 transition-all duration-200"
              >
                <img
                  src={GALLERY_PHOTOS.rolls.src}
                  alt={GALLERY_PHOTOS.rolls.alt}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </m.button>
            </div>
          </div>
        </div>

        {/* LEFT SIDE (RTL Col 2): Dark Espresso Organic S-Curved Story Card */}
        <div
          id="about"
          className="relative flex items-stretch lg:drop-shadow-[0_14px_26px_rgba(45,18,6,0.14)]"
        >
          {/* Zero-size inline SVG clipPath definition for razor-clean vector organic right edge */}
          <svg
            width="0"
            height="0"
            aria-hidden="true"
            className="absolute pointer-events-none"
          >
            <defs>
              <clipPath id="storyOrganicClip" clipPathUnits="objectBoundingBox">
                <path d="M 0,0 L 0.89,0 C 0.962,0 1,0.105 0.994,0.265 C 0.986,0.44 0.944,0.56 0.946,0.725 C 0.948,0.855 0.96,0.935 0.972,1 L 0,1 Z" />
              </clipPath>
            </defs>
          </svg>

          <m.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.65, ease: ARTISAN_EASE }}
            className="story-card-organic relative w-full min-h-[310px] sm:min-h-[340px] lg:min-h-[350px] xl:min-h-[385px] 2xl:min-h-[430px] overflow-hidden bg-[#351708] rounded-[26px] lg:rounded-none shadow-[0_14px_34px_rgba(45,18,6,0.16)] lg:shadow-none flex items-end lg:items-center justify-start px-5 py-6 sm:px-7 sm:py-8 lg:px-10 xl:px-12 2xl:px-16 lg:py-9"
          >
            {/* Extracted Exact Baker Kneading Dough Photo aligned on the left side */}
            <img
              src="/images/story-baker.jpg"
              alt="خباز يعجن العجين يدوياً بالدقيق في مخبز الحرفة"
              className="absolute inset-y-0 left-0 w-full lg:w-[58%] h-full object-cover object-center lg:object-left z-[1]"
            />

            {/* Smooth espresso gradient blending baker hands into dark text canvas */}
            <div
              aria-hidden="true"
              className="absolute inset-0 z-[2] hidden lg:block"
              style={{
                background:
                  "linear-gradient(270deg, #351708 0%, #38190A 44%, rgba(56,25,10,0.92) 52%, rgba(56,25,10,0.28) 64%, rgba(56,25,10,0) 76%)",
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 z-[2] lg:hidden"
              style={{
                background:
                  "linear-gradient(0deg, rgba(46,20,8,0.96) 0%, rgba(46,20,8,0.82) 55%, rgba(46,20,8,0.22) 100%)",
              }}
            />

            {/* Right-aligned Story Copy */}
            <m.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.56, delay: 0.14, ease: ARTISAN_EASE }}
              className="relative z-[4] w-full lg:w-[54%] max-w-[390px] 2xl:max-w-[450px] text-right lg:ps-6"
            >
              <span className="inline-block text-[clamp(0.8rem,0.88vw,0.96rem)] font-bold text-honey-light mb-1.5">
                عن مخبز الحرفة
              </span>

              <h2 className="text-[clamp(1.5rem,2.15vw,2.55rem)] font-black text-[#FFF8F0] leading-[1.36] mb-3">
                قصة شغف..
                <br />
                ولقمة خبز حقيقية
              </h2>

              <p className="text-[clamp(0.84rem,0.95vw,1.04rem)] font-medium text-[#E5D5C4] leading-[1.78] mb-5">
                بدأت رحلتنا من شغف بسيط بالخبز التقليدي، واليوم نعمل بشغف كل يوم
                لإعداد مخبوزات طازجة بجودة عالية وباستخدام أفضل المكونات
                الطبيعية.
              </p>

              <button
                type="button"
                onClick={onOpenStory}
                className="inline-flex items-center gap-2 rounded-full bg-[#F5E6D3] text-espresso-900 font-extrabold text-[clamp(0.84rem,0.9vw,0.98rem)] px-5 xl:px-6 py-2 shadow-[0_6px_16px_rgba(18,7,2,0.28)] hover:bg-honey-light hover:-translate-y-0.5 transition"
              >
                <span>تعرف علينا أكثر</span>
                <ArrowLeft className="w-4 h-4" strokeWidth={2.4} />
              </button>
            </m.div>
          </m.div>
        </div>
      </div>
    </section>
  );
}

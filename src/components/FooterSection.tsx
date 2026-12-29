"use client";

import React, { useState } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { BAKERY_WHATSAPP_GREETING_URL } from "@/data/bakery";
import { WhatsAppIcon, WheatCornerDecor } from "./Icons";
import { FadeUp } from "./MotionPrimitives";

export function FooterSection() {
  const [mapScale, setMapScale] = useState(1);

  const zoomIn = () => setMapScale((s) => Math.min(1.8, Number((s + 0.2).toFixed(2))));
  const zoomOut = () => setMapScale((s) => Math.max(1, Number((s - 0.2).toFixed(2))));

  return (
    <footer
      id="contact"
      className="relative z-[8] bg-gradient-to-b from-[#F9ECE0] via-[#F6E6D5] to-[#F1DDC7] pt-7 pb-12 md:pb-10 px-5 sm:px-8 lg:ps-12 lg:pe-28 xl:ps-14 xl:pe-32 2xl:ps-20 2xl:pe-44 lg:-mt-4"
    >
      {/* Subtle curved cream top edge separating Story/Gallery from Footer */}
      <svg
        viewBox="0 0 1440 54"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 left-0 w-full h-9"
      >
        <path
          d="M0,30 C320,-8 680,46 1060,18 C1240,5 1365,12 1440,22 L1440,54 L0,54 Z"
          fill="#F9ECE0"
        />
      </svg>

      {/* Bottom-left Golden Wheat Stalks Decoration */}
      <WheatCornerDecor />

      {/* 4-Column RTL Footer Grid matching exact order:
          Rightmost: Map | Center-Right: موقعنا | Center-Left: ساعات العمل | Leftmost: تواصل معنا */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.24fr_0.86fr_0.96fr_1fr] gap-7 lg:gap-8 items-start">
        {/* Column 1 (Rightmost in RTL): Interactive Smouha Alexandria Map Card */}
        <FadeUp delay={0.04}>
          <div
            aria-label="خريطة موقع مخبز الحرفة في سموحة، الإسكندرية"
            className="relative w-full h-[160px] xl:h-[174px] 2xl:h-[192px] rounded-[14px] overflow-hidden border border-[#E2CEB9] bg-[#ECEAE4] shadow-[0_8px_20px_rgba(62,30,12,0.09)]"
          >
            <div
              className="relative w-full h-full transition-transform duration-300 ease-out origin-center"
              style={{ transform: `scale(${mapScale})` }}
            >
              <svg
                viewBox="0 0 360 200"
                preserveAspectRatio="xMidYMid slice"
                className="w-full h-full block"
                aria-hidden="true"
              >
                <rect width="360" height="200" fill="#ECEAE4" />
                <path d="M0,0 L120,0 L95,62 L0,84 Z" fill="#DDE7D5" />
                <path d="M235,0 L360,0 L360,74 L268,58 Z" fill="#DCE6D3" />
                <path d="M18,136 L112,115 L128,185 L22,200 Z" fill="#DFE8D8" />
                <path d="M250,118 L345,102 L360,175 L268,195 Z" fill="#E1E9DB" />
                <path d="M140,-10 C118,55 82,115 48,210" stroke="#C4DCF0" strokeWidth="10" fill="none" />
                <g stroke="#FFFFFF" strokeWidth="2.4" fill="none" opacity="0.9">
                  <path d="M0,45 L360,24" />
                  <path d="M0,98 L360,72" />
                  <path d="M0,152 L360,128" />
                  <path d="M68,0 L92,200" />
                  <path d="M150,0 L176,200" />
                  <path d="M228,0 L248,200" />
                  <path d="M302,0 L322,200" />
                  <path d="M25,180 L195,90 L335,175" />
                </g>
                <path d="M-10,122 C95,94 210,74 370,46" stroke="#FFFFFF" strokeWidth="7.5" fill="none" />
                <path d="M-10,122 C95,94 210,74 370,46" stroke="#F8F5EE" strokeWidth="4.5" fill="none" />
                <path d="M196,-10 C186,68 176,136 164,210" stroke="#FFFFFF" strokeWidth="6.5" fill="none" />
                <text
                  x="112"
                  y="128"
                  fill="#8C938D"
                  fontSize="7.5"
                  fontWeight="700"
                  transform="rotate(-11 112 128)"
                >
                  شارع فوزي معاذ
                </text>
                <text x="268" y="38" fill="#7D9176" fontSize="7.2" fontWeight="700">
                  نادي سموحة
                </text>
              </svg>

              {/* Red Location Pin */}
              <div
                className="pointer-events-none absolute top-[46%] left-[52%] -translate-x-1/2 -translate-y-[88%] drop-shadow-[0_3px_5px_rgba(59,30,17,0.28)]"
                title="مخبز الحرفة — الإسكندرية، سموحة"
              >
                <svg width="34" height="42" viewBox="0 0 34 42" fill="none">
                  <ellipse cx="17" cy="39" rx="7" ry="2.5" fill="rgba(59,30,17,0.22)" />
                  <path
                    d="M17 2C9.8 2 4 7.8 4 15c0 9.6 13 23.5 13 23.5S30 24.6 30 15C30 7.8 24.2 2 17 2Z"
                    fill="#DF3B2F"
                    stroke="#FFFFFF"
                    strokeWidth="1.6"
                  />
                  <circle cx="17" cy="14.5" r="5" fill="#FFFFFF" />
                </svg>
              </div>
            </div>

            {/* Bottom-Left Zoom Controls (+ / -) */}
            <div className="absolute bottom-2.5 left-2.5 z-10 flex flex-col bg-white rounded-lg shadow-[0_3px_10px_rgba(45,22,10,0.16)] overflow-hidden">
              <button
                type="button"
                onClick={zoomIn}
                aria-label="تكبير الخريطة"
                className="w-[26px] h-[26px] text-espresso-900 font-extrabold text-base leading-none flex items-center justify-center hover:bg-parchment-100 transition"
              >
                +
              </button>
              <span className="h-[1px] bg-[#E6DFD6]" />
              <button
                type="button"
                onClick={zoomOut}
                aria-label="تصغير الخريطة"
                className="w-[26px] h-[26px] text-espresso-900 font-extrabold text-base leading-none flex items-center justify-center hover:bg-parchment-100 transition"
              >
                −
              </button>
            </div>
          </div>
        </FadeUp>

        {/* Column 2: موقعنا */}
        <FadeUp delay={0.1} className="text-right pt-1">
          <h3 className="inline-flex items-center gap-1.5 text-[clamp(0.95rem,1.02vw,1.12rem)] font-black text-espresso-900 mb-2">
            <MapPin className="w-4 h-4 text-espresso-800 shrink-0" strokeWidth={2.2} />
            <span>موقعنا</span>
          </h3>
          <p className="text-[clamp(0.83rem,0.88vw,0.96rem)] font-semibold text-espresso-700 leading-[1.68]">
            الإسكندرية، سموحة
            <br />
            شارع فوزي معاذ، بجوار النادي
          </p>
          <a
            href="https://maps.google.com/?q=Fawzy+Moaz+St,+Smouha,+Alexandria,+Egypt"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center mt-3.5 px-5 py-1.5 rounded-full border border-[#BDA083] bg-[#FFF9F2]/70 text-espresso-900 text-[clamp(0.8rem,0.84vw,0.9rem)] font-bold hover:bg-honey-light hover:border-honey-dark hover:-translate-y-0.5 transition"
          >
            عرض على الخريطة
          </a>
        </FadeUp>

        {/* Column 3: ساعات العمل */}
        <FadeUp delay={0.16} className="text-right pt-1">
          <h3 className="inline-flex items-center gap-1.5 text-[clamp(0.95rem,1.02vw,1.12rem)] font-black text-espresso-900 mb-2">
            <Clock className="w-4 h-4 text-espresso-800 shrink-0" strokeWidth={2.2} />
            <span>ساعات العمل</span>
          </h3>
          <div>
            <p className="text-[clamp(0.83rem,0.88vw,0.96rem)] font-semibold text-espresso-700">
              يومياً من السبت إلى الخميس
            </p>
            <p className="text-[clamp(0.83rem,0.88vw,0.96rem)] font-extrabold text-espresso-900">
              07:00 ص – 10:00 م
            </p>
          </div>
          <div className="mt-2.5">
            <p className="text-[clamp(0.83rem,0.88vw,0.96rem)] font-semibold text-espresso-700">الجمعة</p>
            <p className="text-[clamp(0.83rem,0.88vw,0.96rem)] font-extrabold text-espresso-900">
              08:00 ص – 11:00 م
            </p>
          </div>
        </FadeUp>

        {/* Column 4 (Leftmost in RTL): تواصل معنا */}
        <FadeUp delay={0.22} className="text-right pt-1">
          <h3 className="inline-flex items-center gap-1.5 text-[clamp(0.95rem,1.02vw,1.12rem)] font-black text-espresso-900 mb-2">
            <Phone className="w-4 h-4 text-espresso-800 shrink-0" strokeWidth={2.2} />
            <span>تواصل معنا</span>
          </h3>
          <p className="text-[clamp(0.83rem,0.88vw,0.96rem)] font-semibold text-espresso-700 leading-[1.65] max-w-[265px] mb-3">
            نسعد بخدمتك دائماً، تواصل معنا لأي استفسار أو طلب خاص.
          </p>
          <div className="flex flex-col gap-1.5">
            <a
              href={BAKERY_WHATSAPP_GREETING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[clamp(0.83rem,0.88vw,0.96rem)] font-bold text-espresso-900 hover:text-terracotta transition whitespace-nowrap"
            >
              <WhatsAppIcon className="w-[16px] h-[16px] text-espresso-800 shrink-0" />
              <span dir="ltr">+20 100 123 4567</span>
            </a>
            <a
              href="mailto:info@alherfa-bakery.com"
              className="inline-flex items-center gap-2 text-[clamp(0.83rem,0.88vw,0.96rem)] font-bold text-espresso-900 hover:text-terracotta transition break-words"
            >
              <Mail className="w-[15px] h-[15px] text-espresso-800 shrink-0" strokeWidth={2} />
              <span dir="ltr">info@alherfa-bakery.com</span>
            </a>
          </div>
        </FadeUp>
      </div>
    </footer>
  );
}

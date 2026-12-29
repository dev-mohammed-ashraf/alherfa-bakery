import React from "react";

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href="#home"
      aria-label="مخبز الحرفة — ARTISAN BAKERY"
      className="inline-flex flex-col items-center leading-none transition-transform duration-200 hover:-translate-y-0.5"
    >
      <svg
        className={
          compact
            ? "w-[58px] sm:w-[66px] h-[18px] sm:h-[20px] mb-0.5"
            : "w-[clamp(66px,6.2vw,92px)] h-auto mb-0.5"
        }
        viewBox="0 0 110 34"
        fill="none"
        aria-hidden="true"
      >
        {/* Left curved golden wheat stalk */}
        <path
          d="M55 24 C45 14, 30 10, 14 14"
          stroke="#DA982C"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <ellipse cx="47" cy="14" rx="5.5" ry="2.4" transform="rotate(-38 47 14)" fill="#E2A434" />
        <ellipse cx="38" cy="10.5" rx="5.5" ry="2.4" transform="rotate(-22 38 10.5)" fill="#E2A434" />
        <ellipse cx="29" cy="9.5" rx="5.2" ry="2.3" transform="rotate(-8 29 9.5)" fill="#E2A434" />
        <ellipse cx="20" cy="10.5" rx="4.8" ry="2.1" transform="rotate(8 20 10.5)" fill="#E2A434" />
        <ellipse cx="43" cy="21" rx="5.2" ry="2.3" transform="rotate(-18 43 21)" fill="#D38E24" />
        <ellipse cx="33" cy="18.5" rx="5.2" ry="2.3" transform="rotate(-5 33 18.5)" fill="#D38E24" />
        <ellipse cx="23" cy="18" rx="4.8" ry="2.1" transform="rotate(10 23 18)" fill="#D38E24" />

        {/* Right curved golden wheat stalk */}
        <path
          d="M55 24 C65 14, 80 10, 96 14"
          stroke="#DA982C"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <ellipse cx="63" cy="14" rx="5.5" ry="2.4" transform="rotate(38 63 14)" fill="#E2A434" />
        <ellipse cx="72" cy="10.5" rx="5.5" ry="2.4" transform="rotate(22 72 10.5)" fill="#E2A434" />
        <ellipse cx="81" cy="9.5" rx="5.2" ry="2.3" transform="rotate(8 81 9.5)" fill="#E2A434" />
        <ellipse cx="90" cy="10.5" rx="4.8" ry="2.1" transform="rotate(-8 90 10.5)" fill="#E2A434" />
        <ellipse cx="67" cy="21" rx="5.2" ry="2.3" transform="rotate(18 67 21)" fill="#D38E24" />
        <ellipse cx="77" cy="18.5" rx="5.2" ry="2.3" transform="rotate(5 77 18.5)" fill="#D38E24" />
        <ellipse cx="87" cy="18" rx="4.8" ry="2.1" transform="rotate(-10 87 18)" fill="#D38E24" />

        {/* Center kernel */}
        <ellipse cx="55" cy="15" rx="2.5" ry="5.5" fill="#E6AB3D" />
      </svg>

      <span
        className={`font-black tracking-tight text-espresso-900 ${
          compact
            ? "text-[1.08rem] sm:text-[1.18rem] leading-[1.12]"
            : "text-[clamp(1.2rem,1.45vw,1.65rem)] leading-[1.12]"
        }`}
      >
        مخبز الحرفة
      </span>
      <span
        className={`font-extrabold uppercase tracking-[0.16em] text-[#6E472D] mt-0.5 ${
          compact
            ? "text-[0.46rem] sm:text-[0.5rem]"
            : "text-[clamp(0.5rem,0.58vw,0.66rem)]"
        }`}
      >
        ARTISAN BAKERY
      </span>
    </a>
  );
}

export function ChefHatIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 26h14v4H11z" />
      <path d="M11 26v-3.5C7.8 22 6 19.6 6 16.7c0-3 2.4-5.4 5.4-5.4.5 0 1 .1 1.4.2C13.8 9 15.8 7.5 18 7.5s4.2 1.5 5.2 4c.4-.1.9-.2 1.4-.2 3 0 5.4 2.4 5.4 5.4 0 2.9-1.8 5.3-5 5.8V26" />
      <line x1="15" y1="22.5" x2="15" y2="26" />
      <line x1="21" y1="22.5" x2="21" y2="26" />
    </svg>
  );
}

export function BrickOvenIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 27h26" />
      <path d="M7 27v-8a11 11 0 0 1 22 0v8" />
      <path d="M12.5 27v-6.5a5.5 5.5 0 0 1 11 0V27" />
      <line x1="18" y1="8" x2="18" y2="14.5" />
      <line x1="12" y1="10" x2="14.8" y2="15.2" />
      <line x1="24" y1="10" x2="21.2" y2="15.2" />
      <line x1="8" y1="16" x2="12.8" y2="18.2" />
      <line x1="28" y1="16" x2="23.2" y2="18.2" />
    </svg>
  );
}

export function OrganicLeafIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M27.5 8.5C17 8.5 9.5 14 9.5 23.5c0 1.4.2 2.6.5 3.5.9.3 2.1.5 3.5.5 9.5 0 14-7.5 14-19Z" />
      <path d="M9.5 27.5C13 22 18.5 16.8 24.5 13" />
      <path d="M14.5 21.5l-1.5-4.5" />
      <path d="M19 17.5l3.8 1.2" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "w-[18px] h-[18px]" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {/* Perfectly centered circular WhatsApp speech bubble */}
      <path
        d="M4.3 15.1A8.5 8.5 0 1 1 8.05 19.05L3.1 20.65L4.3 15.1Z"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Classic crisp WhatsApp handset centered cleanly inside the bubble */}
      <path
        d="M15.48 13.72c-.19-.1-1.15-.57-1.33-.63-.18-.07-.31-.1-.44.1-.13.2-.5.63-.62.76-.11.13-.23.15-.42.05-.2-.1-.83-.3-1.57-.97-.58-.52-.97-1.16-1.09-1.36-.11-.2-.01-.3.09-.4.09-.09.2-.23.29-.34.1-.12.13-.2.2-.33.06-.13.03-.25-.02-.35-.05-.1-.44-1.06-.6-1.45-.16-.38-.32-.33-.44-.33h-.38c-.13 0-.34.05-.52.25-.18.2-.68.67-.68 1.63s.7 1.89.8 2.02c.1.13 1.38 2.11 3.35 2.96.47.2.83.32 1.12.41.47.15.9.13 1.24.08.38-.06 1.15-.47 1.31-.93.16-.46.16-.85.11-.93-.05-.08-.18-.13-.37-.23Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function WheatCornerDecor() {
  return (
    <div
      className="pointer-events-none absolute -bottom-3 -left-3 z-10 w-[96px] h-[96px] sm:w-[120px] sm:h-[120px] md:w-[155px] md:h-[155px] lg:w-[185px] lg:h-[185px] 2xl:w-[215px] 2xl:h-[215px] opacity-80 md:opacity-100 drop-shadow-[0_6px_10px_rgba(72,38,14,0.18)]"
      aria-hidden="true"
    >
      <svg viewBox="0 0 210 210" fill="none" className="w-full h-full">
        <defs>
          <linearGradient id="wheatGoldA" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9A5B1A" />
            <stop offset="50%" stopColor="#D79630" />
            <stop offset="100%" stopColor="#F2C264" />
          </linearGradient>
          <linearGradient id="wheatGoldB" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#864A13" />
            <stop offset="55%" stopColor="#C68122" />
            <stop offset="100%" stopColor="#E7B14B" />
          </linearGradient>
        </defs>
        {/* Tall golden wheat stalk */}
        <g transform="rotate(-12 18 205)">
          <path d="M18 212 C28 162, 42 112, 62 46" stroke="url(#wheatGoldB)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M62 46 L72 18 M55 62 L76 34 M49 78 L72 52 M43 96 L66 72" stroke="#D9A043" strokeWidth="0.9" opacity="0.72" />
          <path d="M59 54 L46 28 M52 70 L37 44 M46 88 L32 62 M40 105 L27 80" stroke="#D9A043" strokeWidth="0.9" opacity="0.72" />
          <ellipse cx="62" cy="48" rx="4.5" ry="11" transform="rotate(14 62 48)" fill="url(#wheatGoldA)" />
          <ellipse cx="52" cy="64" rx="4.8" ry="11.5" transform="rotate(-18 52 64)" fill="url(#wheatGoldB)" />
          <ellipse cx="61" cy="68" rx="4.8" ry="11.5" transform="rotate(34 61 68)" fill="url(#wheatGoldA)" />
          <ellipse cx="46" cy="82" rx="5" ry="12" transform="rotate(-18 46 82)" fill="url(#wheatGoldB)" />
          <ellipse cx="56" cy="87" rx="5" ry="12" transform="rotate(34 56 87)" fill="url(#wheatGoldA)" />
          <ellipse cx="41" cy="101" rx="5.2" ry="12.5" transform="rotate(-16 41 101)" fill="url(#wheatGoldB)" />
          <ellipse cx="50" cy="106" rx="5.2" ry="12.5" transform="rotate(34 50 106)" fill="url(#wheatGoldA)" />
          <ellipse cx="36" cy="120" rx="5" ry="12" transform="rotate(-14 36 120)" fill="url(#wheatGoldB)" />
          <ellipse cx="45" cy="125" rx="5" ry="12" transform="rotate(32 45 125)" fill="url(#wheatGoldA)" />
        </g>
        {/* Center sweeping wheat stalk */}
        <g transform="rotate(20 26 200)">
          <path d="M16 212 C34 166, 62 122, 92 70" stroke="url(#wheatGoldB)" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M92 70 L108 42 M82 86 L108 62 M73 102 L98 80" stroke="#D9A043" strokeWidth="0.9" opacity="0.72" />
          <path d="M87 78 L78 48 M78 94 L66 64 M68 110 L56 82" stroke="#D9A043" strokeWidth="0.9" opacity="0.72" />
          <ellipse cx="92" cy="72" rx="4.6" ry="11.5" transform="rotate(26 92 72)" fill="url(#wheatGoldA)" />
          <ellipse cx="79" cy="86" rx="5" ry="12" transform="rotate(-6 79 86)" fill="url(#wheatGoldB)" />
          <ellipse cx="89" cy="92" rx="5" ry="12" transform="rotate(46 89 92)" fill="url(#wheatGoldA)" />
          <ellipse cx="69" cy="103" rx="5.2" ry="12.5" transform="rotate(-6 69 103)" fill="url(#wheatGoldB)" />
          <ellipse cx="79" cy="109" rx="5.2" ry="12.5" transform="rotate(46 79 109)" fill="url(#wheatGoldA)" />
          <ellipse cx="60" cy="121" rx="5.2" ry="12.5" transform="rotate(-4 60 121)" fill="url(#wheatGoldB)" />
          <ellipse cx="70" cy="127" rx="5.2" ry="12.5" transform="rotate(46 70 127)" fill="url(#wheatGoldA)" />
          <ellipse cx="51" cy="139" rx="5" ry="12" transform="rotate(-4 51 139)" fill="url(#wheatGoldB)" />
          <ellipse cx="61" cy="145" rx="5" ry="12" transform="rotate(46 61 145)" fill="url(#wheatGoldA)" />
        </g>
        {/* Lower leaning wheat ear */}
        <g transform="rotate(42 22 200)">
          <path d="M12 208 C42 182, 76 156, 118 122" stroke="url(#wheatGoldB)" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M118 122 L144 102 M104 132 L134 116" stroke="#D9A043" strokeWidth="0.9" opacity="0.72" />
          <ellipse cx="116" cy="124" rx="4.5" ry="11" transform="rotate(52 116 124)" fill="url(#wheatGoldA)" />
          <ellipse cx="100" cy="132" rx="4.8" ry="11.5" transform="rotate(20 100 132)" fill="url(#wheatGoldB)" />
          <ellipse cx="107" cy="141" rx="4.8" ry="11.5" transform="rotate(68 107 141)" fill="url(#wheatGoldA)" />
          <ellipse cx="86" cy="144" rx="5" ry="12" transform="rotate(20 86 144)" fill="url(#wheatGoldB)" />
          <ellipse cx="93" cy="153" rx="5" ry="12" transform="rotate(68 93 153)" fill="url(#wheatGoldA)" />
          <ellipse cx="72" cy="156" rx="5" ry="12" transform="rotate(22 72 156)" fill="url(#wheatGoldB)" />
          <ellipse cx="79" cy="165" rx="5" ry="12" transform="rotate(68 79 165)" fill="url(#wheatGoldA)" />
        </g>
        <path d="M0 198 C45 170, 95 152, 148 168 C102 174, 58 188, 12 212 Z" fill="url(#wheatGoldB)" opacity="0.55" />
      </svg>
    </div>
  );
}

"use client";

import React from "react";
import { m } from "motion/react";
import {
  CATEGORY_FILTERS,
  type CategoryId,
  PRODUCTS,
  type Product,
} from "@/data/bakery";
import { ARTISAN_EASE, FadeUp, VIEWPORT_ONCE } from "./MotionPrimitives";

interface MenuSectionProps {
  activeCategory: CategoryId;
  recentlyAddedId: string | null;
  cartQuantities: Record<string, number>;
  onCategoryChange: (cat: CategoryId) => void;
  onAddToCart: (product: Product) => void;
  onUpdateQty: (id: string, delta: number) => void;
}

export function MenuSection({
  activeCategory,
  recentlyAddedId,
  cartQuantities,
  onCategoryChange,
  onAddToCart,
  onUpdateQty,
}: MenuSectionProps) {
  const visibleProducts =
    activeCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      className="relative z-[6] pt-6 pb-10 lg:pt-2 lg:pb-12 rounded-t-[34px] lg:rounded-none bg-gradient-to-b from-[#EFDCC7] via-[#F7E7D5] to-[#F4E2CE] lg:bg-none"
    >
      <div className="w-full px-5 sm:px-8 lg:px-11 xl:px-14 2xl:px-20">
        {/* Asymmetric Desktop Header (matches mockup exactly):
            Desktop: Filter Pills on RIGHT (under 3 feature icons), Title block on LEFT (under left hero wave)
            Mobile: Title centered ABOVE filter pills */}
        <FadeUp className="flex flex-col-reverse lg:flex-row lg:items-end justify-between gap-4 lg:gap-6 mb-5 lg:mb-6">
          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="تصنيفات المنيو"
            className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5 sm:gap-2 lg:gap-2.5 lg:pb-1"
          >
            {CATEGORY_FILTERS.map((cat) => {
              const isActive = activeCategory === cat.id;
              const count =
                cat.id === "all"
                  ? PRODUCTS.length
                  : PRODUCTS.filter((p) => p.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 sm:px-5 lg:px-5 py-1.5 text-[clamp(0.76rem,0.88vw,0.96rem)] font-bold transition-all duration-200 ${
                    isActive
                      ? "bg-[#561B0A] text-[#FFF9F2] shadow-[0_5px_14px_rgba(77,35,18,0.28)]"
                      : "bg-[#EFE0CE] text-[#613B27] border border-[#DFC4A6]/60 hover:bg-[#E7D2BA] hover:-translate-y-0.5"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`min-w-[20px] h-[20px] px-1.5 rounded-full text-[0.72rem] font-extrabold inline-flex items-center justify-center leading-none ${
                      isActive
                        ? "bg-honey-light/25 text-honey-light"
                        : "bg-espresso-900/10 text-espresso-800"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Menu Heading Block (Left side on desktop, centered on mobile) */}
          <div className="text-center lg:text-right lg:me-auto lg:ms-10 xl:ms-24 2xl:ms-32">
            <span className="inline-block text-[clamp(0.78rem,0.9vw,0.95rem)] font-extrabold text-[#C27834] mb-0.5">
              قائمة المخبوزات
            </span>
            <h2 className="text-[clamp(1.5rem,2.2vw,2.5rem)] font-black text-espresso-900 leading-[1.2] mb-1">
              منيو مخبز الحرفة
            </h2>
            <p className="hidden lg:block text-[clamp(0.84rem,0.95vw,1.02rem)] font-semibold text-espresso-600">
              تشكيلة مختارة من المخبوزات الطازجة التي نعدها يومياً في مخبزنا
            </p>
          </div>
        </FadeUp>

        {/* 4-Card Product Grid (1 col on ultra-narrow <360px, 2 cols on mobile/tablet, 4 cols on desktop) */}
        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5 xl:gap-6">
          {visibleProducts.map((product, index) => {
            const isAdded = recentlyAddedId === product.id;
            const qtyInCart = cartQuantities[product.id] ?? 0;

            return (
              <m.article
                key={`${activeCategory}-${product.id}`}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.52,
                  delay: index * 0.07,
                  ease: ARTISAN_EASE,
                }}
                className="group bg-[#FAF2E7] rounded-[18px] border border-[#E2C8AC]/60 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-espresso-900">
                  <img
                    src={product.image}
                    alt={product.alt}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  {qtyInCart > 0 && (
                    <span className="absolute top-2.5 right-2.5 rounded-full bg-espresso-900/90 text-honey-light text-[0.72rem] font-extrabold px-2.5 py-0.5 shadow backdrop-blur-sm">
                      في السلة: {qtyInCart}
                    </span>
                  )}
                </div>

                <div className="p-2.5 sm:p-3.5 lg:p-4 2xl:p-5 flex flex-col flex-1">
                  <div className="text-right mb-2.5 sm:mb-3">
                    <h3 className="text-[clamp(0.88rem,1.06vw,1.18rem)] font-extrabold text-espresso-900 leading-snug mb-0.5">
                      {product.name}
                    </h3>
                    <p className="text-[clamp(0.84rem,0.98vw,1.08rem)] font-extrabold text-espresso-800">
                      {product.price} ج.م
                    </p>
                  </div>

                  {qtyInCart > 0 ? (
                    <div className="mt-auto w-full lg:w-auto lg:self-end inline-flex items-center justify-between lg:justify-center gap-1.5 sm:gap-3 rounded-full bg-[#4D2312] text-[#FFF8F0] px-2 sm:px-2.5 py-1 shadow-sm">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, 1)}
                        aria-label={`زيادة كمية ${product.name}`}
                        className="w-6 h-6 rounded-full bg-honey text-espresso-950 font-black text-sm flex items-center justify-center hover:brightness-105 transition"
                      >
                        +
                      </button>
                      <span className="text-[0.82rem] sm:text-[0.86rem] font-extrabold min-w-[18px] text-center">
                        {qtyInCart}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, -1)}
                        aria-label={`تقليل كمية ${product.name}`}
                        className="w-6 h-6 rounded-full bg-[#FFF8F0]/15 text-[#FFF8F0] font-black text-sm flex items-center justify-center hover:bg-[#FFF8F0]/25 transition"
                      >
                        −
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onAddToCart(product)}
                      className={`mt-auto w-full lg:w-auto lg:self-end rounded-full px-2.5 sm:px-4 lg:px-5 py-1.5 text-[0.76rem] sm:text-[0.82rem] lg:text-[0.85rem] 2xl:text-[0.92rem] font-bold border transition-all duration-200 ${
                        isAdded
                          ? "bg-espresso-800 border-espresso-800 text-[#FFF8F0]"
                          : "bg-[#F4E6D5] border-[#DEC2A4] text-[#4C2916] hover:bg-honey hover:border-honey-dark hover:text-espresso-950"
                      }`}
                    >
                      {isAdded ? "✓ تمت الإضافة" : "+ أضف للسلة"}
                    </button>
                  )}
                </div>
              </m.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Copy, Trash2, X } from "lucide-react";
import {
  BAKERY_WHATSAPP_GREETING_URL,
  NAV_ITEMS,
  type GalleryPhoto,
  type OrderCustomerDetails,
  type Product,
} from "@/data/bakery";
import { WhatsAppIcon } from "./Icons";
import { ARTISAN_EASE } from "./MotionPrimitives";

export interface CartItem {
  product: Product;
  qty: number;
}

export interface ToastMessage {
  id: number;
  text: string;
}

interface OverlaysProps {
  cartOpen: boolean;
  mobileMenuOpen: boolean;
  storyOpen: boolean;
  lightboxPhoto: GalleryPhoto | null;
  cartItems: CartItem[];
  cartCount: number;
  cartTotal: number;
  toasts: ToastMessage[];
  onCloseDrawers: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onWhatsAppCheckout: (customer: OrderCustomerDetails) => void;
  onCopyOrder: (customer: OrderCustomerDetails) => void;
  onCloseStory: () => void;
  onCloseLightbox: () => void;
}

export function Overlays({
  cartOpen,
  mobileMenuOpen,
  storyOpen,
  lightboxPhoto,
  cartItems,
  cartCount,
  cartTotal,
  toasts,
  onCloseDrawers,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onWhatsAppCheckout,
  onCopyOrder,
  onCloseStory,
  onCloseLightbox,
}: OverlaysProps) {
  const [customerName, setCustomerName] = useState("");
  const [fulfillment, setFulfillment] = useState<"pickup" | "delivery">("pickup");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [addressError, setAddressError] = useState(false);

  const showBackdrop = cartOpen || mobileMenuOpen;

  const currentCustomer: OrderCustomerDetails = {
    name: customerName,
    fulfillment,
    address,
    notes,
  };

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    if (fulfillment === "delivery" && !address.trim()) {
      setAddressError(true);
      return;
    }
    setAddressError(false);
    onWhatsAppCheckout(currentCustomer);
  };

  return (
    <>
      {/* Drawer Backdrop */}
      {showBackdrop && (
        <div
          onClick={onCloseDrawers}
          className="fixed inset-0 z-[90] bg-[#220F07]/55 backdrop-blur-[3px]"
          aria-hidden="true"
        />
      )}

      {/* Mobile Navigation Drawer (slides from right in RTL) */}
      <aside
        aria-label="قائمة التنقل"
        aria-hidden={!mobileMenuOpen}
        className={`fixed top-0 bottom-0 right-0 z-[100] w-[min(360px,86vw)] bg-[#FAF3EA] shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-[#E6D4BF]">
          <div className="flex flex-col">
            <span className="text-[1.2rem] font-black text-espresso-900 leading-tight">
              مخبز الحرفة
            </span>
            <span className="text-[0.55rem] font-extrabold tracking-[0.16em] text-[#6E472D]">
              ARTISAN BAKERY
            </span>
          </div>
          <button
            type="button"
            onClick={onCloseDrawers}
            aria-label="إغلاق القائمة"
            className="w-9 h-9 rounded-full bg-[#F4E7D8] border border-[#DCC4AA] text-espresso-900 flex items-center justify-center hover:bg-honey transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex flex-col gap-1.5 p-5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={onCloseDrawers}
              className="px-4 py-3 rounded-xl text-[1.02rem] font-bold text-espresso-900 hover:bg-[#EFE1D0] hover:text-terracotta transition"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mt-auto p-5 border-t border-[#E6D4BF] flex flex-col gap-2.5">
          <a
            href="#menu"
            onClick={onCloseDrawers}
            className="w-full text-center rounded-full bg-gradient-to-b from-honey-light to-honey-dark text-espresso-950 font-extrabold py-2.5 shadow-gold"
          >
            اطلب الآن ←
          </a>
          <a
            href={BAKERY_WHATSAPP_GREETING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#C0A284] text-espresso-900 font-bold py-2.5 hover:bg-[#F3E6D6] transition"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#1E8E4E]" />
            <span>تواصل عبر واتساب</span>
          </a>
        </div>
      </aside>

      {/* Shopping Cart Drawer (slides from left in RTL) */}
      <aside
        aria-label="سلة المشتريات"
        aria-hidden={!cartOpen}
        className={`fixed top-0 bottom-0 left-0 z-[100] w-[min(420px,92vw)] bg-[#FAF3EA] shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
          cartOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E6D4BF]">
          <div className="flex items-center gap-2.5">
            <h2 className="text-[1.16rem] font-black text-espresso-900">
              سلة المشتريات
            </h2>
            {cartCount > 0 && (
              <span className="rounded-full bg-[#4D2312] text-[#FFF8F0] text-[0.74rem] font-extrabold px-2.5 py-0.5">
                {cartCount} قطع
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {cartItems.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="text-[0.78rem] font-bold text-terracotta hover:underline px-2 py-1"
              >
                إفراغ السلة
              </button>
            )}
            <button
              type="button"
              onClick={onCloseDrawers}
              aria-label="إغلاق السلة"
              className="w-9 h-9 rounded-full bg-[#F4E7D8] border border-[#DCC4AA] text-espresso-900 flex items-center justify-center hover:bg-honey transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Cart Items + Order Details Form */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col gap-3.5">
          {cartItems.length === 0 ? (
            <div className="m-auto text-center py-12 px-4">
              <div className="text-4xl mb-3">🥐</div>
              <p className="text-[1rem] font-extrabold text-espresso-900 mb-1">
                سلتك فارغة حالياً
              </p>
              <span className="block text-[0.86rem] text-espresso-600 mb-5">
                اختر مخبوزاتك الطازجة من منيو مخبز الحرفة وأضفها للسلة
              </span>
              <a
                href="#menu"
                onClick={onCloseDrawers}
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-b from-honey-light to-honey-dark text-espresso-950 font-extrabold text-[0.88rem] px-6 py-2 shadow-gold"
              >
                تصفح المنيو ←
              </a>
            </div>
          ) : (
            <>
              {/* Product Rows */}
              <div className="flex flex-col gap-2.5">
                {cartItems.map(({ product, qty }) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3 bg-[#FFFAF3] border border-[#E8D7C3] rounded-[14px] p-2.5"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-[54px] rounded-[10px] object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-[0.9rem] font-extrabold text-espresso-900 truncate">
                        {product.name}
                      </div>
                      <div className="text-[0.76rem] font-semibold text-espresso-600">
                        {product.price} ج.م × {qty}
                      </div>
                      <div className="text-[0.86rem] font-extrabold text-terracotta">
                        {product.price * qty} ج.م
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label={`حذف ${product.name}`}
                        className="text-espresso-600 hover:text-red-700 transition p-0.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <div className="inline-flex items-center gap-1.5 bg-[#F3E6D6] rounded-full px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          aria-label="زيادة الكمية"
                          className="w-6 h-6 rounded-full bg-[#FFF9F2] text-espresso-900 font-extrabold hover:bg-honey transition"
                        >
                          +
                        </button>
                        <span className="text-[0.84rem] font-extrabold min-w-[18px] text-center">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          aria-label="تقليل الكمية"
                          className="w-6 h-6 rounded-full bg-[#FFF9F2] text-espresso-900 font-extrabold hover:bg-honey transition"
                        >
                          −
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Customer Details for WhatsApp Order */}
              <form
                id="whatsappCheckoutForm"
                onSubmit={handleSubmitWhatsApp}
                className="mt-1 bg-[#F5EADC] border border-[#E5D2BC] rounded-[16px] p-3.5 flex flex-col gap-3"
              >
                <div className="text-[0.86rem] font-black text-espresso-900">
                  تفاصيل الاستلام والإرسال
                </div>

                {/* Fulfillment Toggle */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFulfillment("pickup");
                      setAddressError(false);
                    }}
                    className={`rounded-xl py-2 px-2.5 text-[0.8rem] font-bold border transition ${
                      fulfillment === "pickup"
                        ? "bg-[#4D2312] text-[#FFF9F2] border-[#4D2312]"
                        : "bg-[#FFFAF3] text-espresso-800 border-[#DEC4A7] hover:bg-[#EFE0CE]"
                    }`}
                  >
                    استلام من الفرع
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillment("delivery")}
                    className={`rounded-xl py-2 px-2.5 text-[0.8rem] font-bold border transition ${
                      fulfillment === "delivery"
                        ? "bg-[#4D2312] text-[#FFF9F2] border-[#4D2312]"
                        : "bg-[#FFFAF3] text-espresso-800 border-[#DEC4A7] hover:bg-[#EFE0CE]"
                    }`}
                  >
                    توصيل للمنزل
                  </button>
                </div>

                {/* Name */}
                <div>
                  <label
                    htmlFor="order-customer-name"
                    className="block text-[0.78rem] font-bold text-espresso-800 mb-1"
                  >
                    الاسم (اختياري)
                  </label>
                  <input
                    id="order-customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="اكتب اسمك هنا..."
                    className="w-full rounded-xl bg-[#FFFAF3] border border-[#DEC4A7] px-3 py-2 text-[16px] sm:text-[0.86rem] text-espresso-900 placeholder:text-espresso-600/60 focus:outline-none focus:border-espresso-800"
                  />
                </div>

                {/* Address (shown when delivery selected) */}
                {fulfillment === "delivery" && (
                  <div>
                    <label
                      htmlFor="order-customer-address"
                      className="block text-[0.78rem] font-bold text-espresso-800 mb-1"
                    >
                      عنوان التوصيل <span className="text-terracotta">*</span>
                    </label>
                    <input
                      id="order-customer-address"
                      type="text"
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        if (addressError) setAddressError(false);
                      }}
                      placeholder="المنطقة، الشارع، رقم العمارة والشقة..."
                      className={`w-full rounded-xl bg-[#FFFAF3] border px-3 py-2 text-[16px] sm:text-[0.86rem] text-espresso-900 placeholder:text-espresso-600/60 focus:outline-none ${
                        addressError
                          ? "border-red-600"
                          : "border-[#DEC4A7] focus:border-espresso-800"
                      }`}
                    />
                    {addressError && (
                      <p className="text-[0.74rem] font-bold text-red-700 mt-1">
                        يرجى إدخال عنوان التوصيل لإرسال الطلب عبر واتساب.
                      </p>
                    )}
                  </div>
                )}

                {/* Notes */}
                <div>
                  <label
                    htmlFor="order-customer-notes"
                    className="block text-[0.78rem] font-bold text-espresso-800 mb-1"
                  >
                    ملاحظات إضافية (اختياري)
                  </label>
                  <input
                    id="order-customer-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="مثال: تقطيع خبز الساوردو، وقت استلام محدد..."
                    className="w-full rounded-xl bg-[#FFFAF3] border border-[#DEC4A7] px-3 py-2 text-[16px] sm:text-[0.86rem] text-espresso-900 placeholder:text-espresso-600/60 focus:outline-none focus:border-espresso-800"
                  />
                </div>
              </form>
            </>
          )}
        </div>

        {/* Sticky Cart Checkout Footer */}
        {cartItems.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-[#E6D4BF] bg-[#F5EADC] flex flex-col gap-2.5">
            <div className="flex items-center justify-between text-[1.05rem] font-black text-espresso-900">
              <span>الإجمالي ({cartCount} قطع)</span>
              <strong>{cartTotal} ج.م</strong>
            </div>

            {/* Primary WhatsApp Order Button */}
            <button
              type="submit"
              form="whatsappCheckoutForm"
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1E9E52] hover:bg-[#198947] text-white font-extrabold text-[0.94rem] py-3 px-5 shadow-[0_8px_20px_rgba(30,158,82,0.32)] hover:-translate-y-0.5 transition"
            >
              <WhatsAppIcon className="w-5 h-5 text-white" />
              <span>إتمام الطلب عبر واتساب</span>
            </button>

            {/* Secondary Copy Order Details Button */}
            <button
              type="button"
              onClick={() => onCopyOrder(currentCustomer)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FFFAF3] border border-[#D4B798] text-espresso-900 font-bold text-[0.82rem] py-2 hover:bg-[#EFE0CE] transition"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>نسخ تفاصيل الطلب</span>
            </button>
          </div>
        )}
      </aside>

      {/* Artisan Story Modal */}
      <AnimatePresence>
        {storyOpen && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="story-modal-title"
            onClick={onCloseStory}
            className="fixed inset-0 z-[120] bg-[#220F07]/65 backdrop-blur-[4px] flex items-center justify-center p-5"
          >
            <m.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.28, ease: ARTISAN_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[520px] bg-[#FAF3EA] rounded-[22px] p-7 border border-[#E4D0B8] shadow-2xl text-right"
            >
              <button
                type="button"
                onClick={onCloseStory}
                aria-label="إغلاق"
                className="absolute top-4 left-4 w-9 h-9 rounded-full bg-[#F4E7D8] border border-[#DCC4AA] text-espresso-900 flex items-center justify-center hover:bg-honey transition"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="inline-block text-[0.84rem] font-extrabold text-[#C27834]">
                عن مخبز الحرفة
              </span>
              <h2
                id="story-modal-title"
                className="text-[1.45rem] font-black text-espresso-900 mt-1 mb-3.5"
              >
                حكاية العجين الطبيعي والفرن الحرفي
              </h2>
              <p className="text-[0.94rem] text-espresso-700 leading-[1.85] mb-3">
                في مخبز الحرفة نؤمن أن الخبز الأصيل يحتاج إلى وقت، صبر، ومكونات
                نقية لا أكثر. نُخمّر عجين الساوردو لدينا لأكثر من 24 ساعة باستخدام
                خميرة طبيعية حية، ونستخدم الزبدة الطبيعية 100% لإعداد طبقات
                الكرواسون الهش يومياً قبل شروق الشمس.
              </p>
              <p className="text-[0.94rem] text-espresso-700 leading-[1.85] mb-5">
                يزورنا عشاق المخبوزات الطازجة يومياً في فرعنا بسموحة — الإسكندرية
                للاستمتاع برائحة الخبز الدافئ الخارج لتوّه من الفرن الحجري.
              </p>
              <a
                href="#menu"
                onClick={onCloseStory}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-honey-light to-honey-dark text-espresso-950 font-extrabold px-6 py-2.5 shadow-gold"
              >
                تصفح المنيو ←
              </a>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Gallery Lightbox Modal */}
      <AnimatePresence>
        {lightboxPhoto && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label="معاينة الصورة"
            onClick={onCloseLightbox}
            className="fixed inset-0 z-[120] bg-[#180A04]/85 backdrop-blur-[4px] flex items-center justify-center p-5"
          >
            <m.div
              initial={{ opacity: 0, scale: 0.93 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.26, ease: ARTISAN_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-[min(860px,92vw)] text-center"
            >
              <button
                type="button"
                onClick={onCloseLightbox}
                aria-label="إغلاق المعاينة"
                className="absolute -top-3 -left-3 w-9 h-9 rounded-full bg-white/20 border border-white/35 text-white flex items-center justify-center hover:bg-white/30 transition"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                className="max-h-[76vh] rounded-[18px] mx-auto shadow-2xl"
              />
              <p className="mt-3.5 text-[#F6EADC] text-[0.98rem] font-bold">
                {lightboxPhoto.caption}
              </p>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Toast Notifications */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-5 sm:right-5 z-[150] flex flex-col gap-2.5 max-w-[calc(100vw-2rem)] sm:max-w-[380px]"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <m.div
              key={toast.id}
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.24, ease: ARTISAN_EASE }}
              className="bg-espresso-850 text-[#FFF8F0] px-4 py-3 rounded-[14px] text-[0.88rem] font-bold shadow-[0_10px_26px_rgba(34,15,7,0.3)] border-r-4 border-honey-light"
            >
              {toast.text}
            </m.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}

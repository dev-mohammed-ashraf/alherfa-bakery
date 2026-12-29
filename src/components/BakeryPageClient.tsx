"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  PRODUCTS,
  type CategoryId,
  type GalleryPhoto,
  type OrderCustomerDetails,
  type Product,
} from "@/data/bakery";
import { HeroSection } from "./HeroSection";
import { MenuSection } from "./MenuSection";
import { StoryGallerySection } from "./StoryGallerySection";
import { FooterSection } from "./FooterSection";
import { Overlays, type CartItem, type ToastMessage } from "./Overlays";

const CART_STORAGE_KEY = "alherfa_bakery_cart_v1";

export function BakeryPageClient() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [activeSection, setActiveSection] = useState<string>("home");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartHydrated, setCartHydrated] = useState(false);
  const [cartBump, setCartBump] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const toastCounter = useRef(0);

  const showToast = useCallback((text: string) => {
    const id = ++toastCounter.current;
    setToasts((prev) => [...prev, { id, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  /* Hydrate persisted cart safely on client */
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Array<{ id: string; qty: number }>;
        if (Array.isArray(parsed)) {
          const restored: CartItem[] = [];
          for (const entry of parsed) {
            const product = PRODUCTS.find((p) => p.id === entry.id);
            if (product && typeof entry.qty === "number" && entry.qty > 0) {
              restored.push({ product, qty: Math.floor(entry.qty) });
            }
          }
          setCart(restored);
        }
      }
    } catch {
      /* Ignore storage errors */
    } finally {
      setCartHydrated(true);
    }
  }, []);

  /* Persist cart to localStorage on change */
  useEffect(() => {
    if (!cartHydrated) return;
    try {
      const compact = cart.map((item) => ({
        id: item.product.id,
        qty: item.qty,
      }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      /* Ignore storage errors */
    }
  }, [cart, cartHydrated]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.qty, 0),
    [cart]
  );

  const cartQuantities = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of cart) {
      map[item.product.id] = item.qty;
    }
    return map;
  }, [cart]);

  const triggerBadgeBump = useCallback(() => {
    setCartBump(false);
    requestAnimationFrame(() => setCartBump(true));
    setTimeout(() => setCartBump(false), 350);
  }, []);

  const handleAddToCart = useCallback(
    (product: Product) => {
      setCart((prev) => {
        const existing = prev.find((i) => i.product.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i
          );
        }
        return [...prev, { product, qty: 1 }];
      });

      triggerBadgeBump();
      setRecentlyAddedId(product.id);
      setTimeout(() => {
        setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
      }, 900);

      showToast(`تمت إضافة "${product.name}" إلى السلة`);
    },
    [showToast, triggerBadgeBump]
  );

  const handleUpdateQty = useCallback(
    (id: string, delta: number) => {
      setCart((prev) =>
        prev
          .map((item) =>
            item.product.id === id ? { ...item, qty: item.qty + delta } : item
          )
          .filter((item) => item.qty > 0)
      );
      triggerBadgeBump();
    },
    [triggerBadgeBump]
  );

  const handleRemoveItem = useCallback(
    (id: string) => {
      const target = cart.find((i) => i.product.id === id);
      setCart((prev) => prev.filter((item) => item.product.id !== id));
      if (target) {
        showToast(`تم حذف "${target.product.name}" من السلة`);
      }
    },
    [cart, showToast]
  );

  const handleClearCart = useCallback(() => {
    setCart([]);
    showToast("تم إفراغ سلة المشتريات");
  }, [showToast]);

  const handleWhatsAppCheckout = useCallback(
    (customer: OrderCustomerDetails) => {
      if (cart.length === 0) return;
      const message = buildWhatsAppOrderMessage(cart, cartTotal, customer);
      const url = buildWhatsAppOrderUrl(message);
      window.open(url, "_blank", "noopener,noreferrer");
      showToast("تم تجهيز تفاصيل طلبك وفتح واتساب للإرسال ✓");
    },
    [cart, cartTotal, showToast]
  );

  const handleCopyOrder = useCallback(
    async (customer: OrderCustomerDetails) => {
      if (cart.length === 0) return;
      const message = buildWhatsAppOrderMessage(cart, cartTotal, customer);
      try {
        await navigator.clipboard.writeText(message);
        showToast("تم نسخ تفاصيل الطلب بنجاح ✓");
      } catch {
        showToast("تعذر النسخ التلقائي — يمكنك إرسال الطلب مباشرة عبر واتساب");
      }
    },
    [cart, cartTotal, showToast]
  );

  /* Lock scroll when any overlay is open */
  useEffect(() => {
    const locked =
      cartOpen || mobileMenuOpen || storyOpen || Boolean(lightboxPhoto);
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen, mobileMenuOpen, storyOpen, lightboxPhoto]);

  /* Close overlays on Escape */
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCartOpen(false);
        setMobileMenuOpen(false);
        setStoryOpen(false);
        setLightboxPhoto(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  /* Active section highlight on scroll */
  useEffect(() => {
    const ids = ["home", "menu", "about", "gallery", "contact"];
    const onScroll = () => {
      const y = window.scrollY + 180;
      let current = "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && y >= el.offsetTop) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <main className="bakery-canvas relative w-full min-h-screen overflow-x-clip">
      <HeroSection
        activeSection={activeSection}
        cartCount={cartCount}
        cartBump={cartBump}
        onOpenCart={() => {
          setMobileMenuOpen(false);
          setCartOpen(true);
        }}
        onOpenMobileMenu={() => {
          setCartOpen(false);
          setMobileMenuOpen(true);
        }}
      />

      <MenuSection
        activeCategory={activeCategory}
        recentlyAddedId={recentlyAddedId}
        cartQuantities={cartQuantities}
        onCategoryChange={setActiveCategory}
        onAddToCart={handleAddToCart}
        onUpdateQty={handleUpdateQty}
      />

      <StoryGallerySection
        onOpenStory={() => setStoryOpen(true)}
        onSelectPhoto={(photo) => setLightboxPhoto(photo)}
      />

      <FooterSection />

      <Overlays
        cartOpen={cartOpen}
        mobileMenuOpen={mobileMenuOpen}
        storyOpen={storyOpen}
        lightboxPhoto={lightboxPhoto}
        cartItems={cart}
        cartCount={cartCount}
        cartTotal={cartTotal}
        toasts={toasts}
        onCloseDrawers={() => {
          setCartOpen(false);
          setMobileMenuOpen(false);
        }}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onWhatsAppCheckout={handleWhatsAppCheckout}
        onCopyOrder={handleCopyOrder}
        onCloseStory={() => setStoryOpen(false)}
          onCloseLightbox={() => setLightboxPhoto(null)}
        />
        </main>
      </MotionConfig>
    </LazyMotion>
  );
}

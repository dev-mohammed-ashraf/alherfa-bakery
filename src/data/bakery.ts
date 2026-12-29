export type CategoryId = "all" | "bread" | "pastries" | "sweets";

export interface CategoryFilter {
  id: CategoryId;
  label: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Exclude<CategoryId, "all">;
  image: string;
  alt: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "الرئيسية", href: "#home" },
  { id: "menu", label: "المنيو", href: "#menu" },
  { id: "about", label: "من نحن", href: "#about" },
  { id: "gallery", label: "المعرض", href: "#gallery" },
  { id: "contact", label: "تواصل معنا", href: "#contact" },
];

export const CATEGORY_FILTERS: CategoryFilter[] = [
  { id: "all", label: "الكل" },
  { id: "bread", label: "الخبز" },
  { id: "pastries", label: "المخبوزات" },
  { id: "sweets", label: "الحلويات" },
];

export const PRODUCTS: Product[] = [
  {
    id: "croissant",
    name: "كرواسون بالزبدة",
    price: 45,
    category: "pastries",
    image: "/images/product-croissant.jpg?v=3",
    alt: "كرواسون بالزبدة طازج ومقرمش",
  },
  {
    id: "sourdough",
    name: "خبز الساوردو",
    price: 75,
    category: "bread",
    image: "/images/product-sourdough.jpg?v=3",
    alt: "خبز الساوردو الريفي الطبيعي",
  },
  {
    id: "multigrain",
    name: "خبز الحبوب المتعددة",
    price: 55,
    category: "bread",
    image: "/images/product-multigrain.jpg?v=3",
    alt: "خبز الحبوب المتعددة المغطى بالبذور",
  },
  {
    id: "cinnamon",
    name: "رول القرفة",
    price: 65,
    category: "sweets",
    image: "/images/product-cinnamon.jpg?v=3",
    alt: "رول القرفة الطازج بصوص الفانيليا",
  },
  {
    id: "baguette",
    name: "باجيت فرنسي ريفي",
    price: 35,
    category: "bread",
    image: "/images/product-baguette.jpg?v=3",
    alt: "باجيت فرنسي مقرمش مخبوز يومياً",
  },
  {
    id: "brioche",
    name: "بريوش بالزبدة والسمسم",
    price: 50,
    category: "pastries",
    image: "/images/product-brioche.jpg?v=3",
    alt: "بريوش طري بالزبدة الطبيعية والسمسم المحمص",
  },
  {
    id: "berry-danish",
    name: "دانش التوت والكريمة",
    price: 60,
    category: "sweets",
    image: "/images/product-berry-danish.jpg?v=3",
    alt: "فطيرة دانش هشة بالتوت الطازج وكريمة الفانيليا",
  },
  {
    id: "chocolate-brownie",
    name: "براونيز الشوكولاتة الداكنة",
    price: 60,
    category: "sweets",
    image: "/images/product-brownie.jpg?v=3",
    alt: "براونيز غني بالشوكولاتة البلجيكية الداكنة",
  },
];

export const BAKERY_WHATSAPP_NUMBER = "201001234567";

export const BAKERY_WHATSAPP_GREETING_URL = `https://wa.me/${BAKERY_WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "مرحباً مخبز الحرفة، أرغب في الاستفسار عن المخبوزات الطازجة اليومية."
)}`;

export interface OrderLine {
  product: Product;
  qty: number;
}

export interface OrderCustomerDetails {
  name: string;
  fulfillment: "pickup" | "delivery";
  address: string;
  notes: string;
}

export function buildWhatsAppOrderMessage(
  items: OrderLine[],
  total: number,
  customer: OrderCustomerDetails
): string {
  const totalPieces = items.reduce((sum, item) => sum + item.qty, 0);
  const lines = items.map(
    ({ product, qty }) =>
      `• ${product.name} × ${qty} = ${product.price * qty} ج.م`
  );

  const fulfillmentLabel =
    customer.fulfillment === "delivery"
      ? "توصيل للمنزل"
      : "استلام من الفرع (سموحة — شارع فوزي معاذ)";

  const details: string[] = [
    "مرحباً مخبز الحرفة 🥐",
    "أرغب في تأكيد الطلب التالي:",
    "",
    ...lines,
    "",
    "————————————",
    `عدد القطع: ${totalPieces}`,
    `طريقة الاستلام: ${fulfillmentLabel}`,
  ];

  if (customer.name.trim()) {
    details.push(`الاسم: ${customer.name.trim()}`);
  }
  if (customer.fulfillment === "delivery" && customer.address.trim()) {
    details.push(`عنوان التوصيل: ${customer.address.trim()}`);
  }
  if (customer.notes.trim()) {
    details.push(`ملاحظات: ${customer.notes.trim()}`);
  }

  details.push(`الإجمالي: ${total} ج.م`);

  return details.join("\n");
}

export function buildWhatsAppOrderUrl(message: string): string {
  return `https://wa.me/${BAKERY_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const GALLERY_PHOTOS: {
  mainRack: GalleryPhoto;
  berries: GalleryPhoto;
  rolls: GalleryPhoto;
} = {
  mainRack: {
    id: "rack",
    src: "/images/gallery-rack.jpg?v=3",
    alt: "أرغفة خبز الساوردو والكرواسون الطازج على أرفف المخبز",
    caption: "أرغفة خبز الساوردو والكرواسون الطازج لحظة خروجها من الفرن",
  },
  berries: {
    id: "berries",
    src: "/images/gallery-berries.jpg?v=3",
    alt: "كرواسون طازج بالتوت والفراولة والسكر الناعم",
    caption: "كرواسون الزبدة الطازج بالتوت البري والسكر الناعم",
  },
  rolls: {
    id: "rolls",
    src: "/images/gallery-rolls.jpg?v=3",
    alt: "كرات خبز ريفية بالحبوب الكاملة والبذور",
    caption: "خبز الحبوب الكاملة الريفي بالسمسم والبذور المحمصة",
  },
};

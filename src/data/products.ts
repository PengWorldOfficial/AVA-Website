export type ProductCategory = "dried" | "boxed";

export type Product = {
  id: string;
  nameEn: string;
  nameFa: string;
  description: string;
  priceGbp: number;
  image: string;
  category: ProductCategory;
  boxColor?: string;
};

export const PLACEHOLDER_PRICE_GBP = 10;

export const driedProducts: Product[] = [
  {
    id: "green-long-raisins",
    nameEn: "Green Long Raisins",
    nameFa: "Keshmesh Sabz Qalami",
    description:
      "Long, slender green raisins with a bright, lightly tart finish — a classic Iranian table fruit.",
    priceGbp: PLACEHOLDER_PRICE_GBP,
    image: "/products/green-long-raisins.jpg",
    category: "dried",
  },
  {
    id: "golden-long-raisins",
    nameEn: "Golden Long Raisins",
    nameFa: "Keshmesh Talai Qalami",
    description:
      "Sun-golden long raisins with a honeyed sweetness, ideal for bulk wholesale and retail packs.",
    priceGbp: PLACEHOLDER_PRICE_GBP,
    image: "/products/golden-long-raisins.jpg",
    category: "dried",
  },
  {
    id: "shoqan-plums",
    nameEn: "Shoqan Plums",
    nameFa: "Aloo Shoqan",
    description:
      "Dried Shoqan plums with deep colour and a rich, jammy profile for snacking and cooking.",
    priceGbp: PLACEHOLDER_PRICE_GBP,
    image: "/products/shoqan-plums.jpg",
    category: "dried",
  },
  {
    id: "apricot-halves",
    nameEn: "Dried Apricot Halves / Leaves",
    nameFa: "Barge Zardaloo",
    description:
      "Soft apricot halves and leaves — gently dried for colour, aroma, and clean fruit flavour.",
    priceGbp: PLACEHOLDER_PRICE_GBP,
    image: "/products/apricot-halves.jpg",
    category: "dried",
  },
  {
    id: "dried-apricots",
    nameEn: "Dried Apricots / Qaisi",
    nameFa: "Qaisi",
    description:
      "Whole dried apricots (Qaisi) with natural sweetness and a firm, chewy bite.",
    priceGbp: PLACEHOLDER_PRICE_GBP,
    image: "/products/dried-apricots.jpg",
    category: "dried",
  },
  {
    id: "sour-cherries",
    nameEn: "Dried Sour Cherries",
    nameFa: "Albaloo Khoshk",
    description:
      "Tart dried sour cherries that hold their colour and brightness in mixes and bakery use.",
    priceGbp: PLACEHOLDER_PRICE_GBP,
    image: "/products/sour-cherries.jpg",
    category: "dried",
  },
  {
    id: "mixed-dried-fruit",
    nameEn: "Mixed Dried Fruit",
    nameFa: "Miveh Khoshk Makhloot",
    description:
      "A balanced blend of Iranian dried fruits for gift assortments and everyday bulk lines.",
    priceGbp: PLACEHOLDER_PRICE_GBP,
    image: "/products/mixed-dried-fruit.jpg",
    category: "dried",
  },
  {
    id: "barberries",
    nameEn: "Barberries",
    nameFa: "Zereshk",
    description:
      "Ruby barberries with sharp acidity — essential for Persian rice and premium foodservice.",
    priceGbp: PLACEHOLDER_PRICE_GBP,
    image: "/products/barberries.jpg",
    category: "dried",
  },
  {
    id: "dried-figs",
    nameEn: "Dried Figs",
    nameFa: "Anjeer",
    description:
      "Naturally dried figs with soft centres and caramel notes for retail and catering packs.",
    priceGbp: PLACEHOLDER_PRICE_GBP,
    image: "/products/dried-figs.jpg",
    category: "dried",
  },
  {
    id: "rose-buds",
    nameEn: "Darab Damask Rose Buds",
    nameFa: "Ghontcheh Gol Mohammadi Darab",
    description:
      "Fragrant Damask rose buds from Darab — for tea blends, confectionery, and specialty retail.",
    priceGbp: PLACEHOLDER_PRICE_GBP,
    image: "/products/rose-buds.jpg",
    category: "dried",
  },
  {
    id: "zahedi-dates",
    nameEn: "Zahedi Dates",
    nameFa: "Khormay Zahedi",
    description:
      "Firm, golden Zahedi dates with a clean sweetness suited to wholesale and private label.",
    priceGbp: PLACEHOLDER_PRICE_GBP,
    image: "/products/zahedi-dates.jpg",
    category: "dried",
  },
];

export const boxedProducts: Product[] = [
  {
    id: "boxed-heart",
    nameEn: "Heart",
    nameFa: "Ghalbi",
    description:
      "Heart-shaped boxed confectionery presentation — ready for seasonal and gift retail.",
    priceGbp: PLACEHOLDER_PRICE_GBP,
    image: "/products/boxed-heart.jpg",
    category: "boxed",
    boxColor: "Red",
  },
  {
    id: "boxed-croissant",
    nameEn: "Ice Cream Croissant",
    nameFa: "Croissant Bastani",
    description:
      "Boxed ice-cream croissant style sweets for colour-led confectionery ranges.",
    priceGbp: PLACEHOLDER_PRICE_GBP,
    image: "/products/boxed-croissant.jpg",
    category: "boxed",
    boxColor: "Yellow",
  },
  {
    id: "boxed-fruit",
    nameEn: "Fruit",
    nameFa: "Miveh",
    description:
      "Fruit-themed boxed assortment in a turquoise gift box for retail display.",
    priceGbp: PLACEHOLDER_PRICE_GBP,
    image: "/products/boxed-fruit.jpg",
    category: "boxed",
    boxColor: "Turquoise",
  },
  {
    id: "boxed-pastry",
    nameEn: "Pastry / Sweets",
    nameFa: "Shirini",
    description:
      "Pastry and sweets assortment packed in an orange presentation box.",
    priceGbp: PLACEHOLDER_PRICE_GBP,
    image: "/products/boxed-pastry.jpg",
    category: "boxed",
    boxColor: "Orange",
  },
  {
    id: "boxed-macaron",
    nameEn: "Macaron",
    nameFa: "Macaron",
    description:
      "Macaron-style boxed confectionery in a pink gift carton for premium shelves.",
    priceGbp: PLACEHOLDER_PRICE_GBP,
    image: "/products/boxed-macaron.jpg",
    category: "boxed",
    boxColor: "Pink",
  },
];

export const allProducts: Product[] = [...driedProducts, ...boxedProducts];

export function formatPrice(gbp: number): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(gbp);
}

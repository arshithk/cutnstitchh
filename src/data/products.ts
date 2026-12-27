import { getProductImagePath, type ProductImageContext } from "@/lib/productImageMap";

export interface ProductColor {
  name: string;
  hex: string;
  imagePath: string;
}

export interface ProductPricingTier {
  min: number;
  max?: number;
  price: number;
}

export interface ProductFeature {
  title: string;
  description: string;
  icon: string;
}

const GENERAL_KEYWORDS = [
  "Apparel Manufacturer in Bangalore",
  "Clothing Manufacturer in Bangalore",
  "Custom Apparel Manufacturer India",
  "Private Label Clothing Manufacturer India",
  "Low MOQ 100 Pieces",
  "Tirupur Factory Direct Pricing",
  "Screen Printing",
  "High Density Embroidery",
  "Direct to Film DTF Printing",
  "Puff 3D Printing",
  "Heat Transfer Printing",
  "Corporate Uniforms",
  "Custom Merchandise Manufacturer",
  "School Uniforms",
  "College Uniforms",
  "Sportswear",
  "Promotional Apparel",
  "Hospitality Uniforms",
  "Restaurant Uniforms",
  "Industrial Uniforms",
  "Team Wear",
  "Event Merchandise",
  "Bulk Manufacturing",
  "Premium Quality Bio-Washed",
  "Comfortable Fit",
  "Durable Stitching",
  "Breathable Fabric",
  "Custom Woven Neck Labels",
  "Custom Branding",
  "Logo Printing",
  "PAN India Shipping",
];

const STANDARD_PRODUCT_PRICING: ProductPricingTier[] = [
  { min: 100, max: 999, price: 175 },
  { min: 1000, max: 5000, price: 173 },
  { min: 5001, price: 170 },
];

function enrichDescription(text: string, fabric?: string, extraKeywords?: string[]) {
  const base = text.trim();

  // If the description already appears enriched, skip
  if (base.includes("Made in India") || base.includes("DTF Printing")) return base;

  const kws = new Set<string>();

  // Include DTF for broad compatibility
  kws.add("DTF Printing");

  // Fabric-specific keywords
  if (fabric) {
    const f = fabric.toLowerCase();
    if (f.includes("cotton")) kws.add("DTG Printing (Cotton only)");
    if (f.includes("polyester")) kws.add("Sublimation (Polyester only)");
  }

  // Always add these common methods and business keywords
  kws.add("Screen Printing");
  GENERAL_KEYWORDS.forEach((k) => kws.add(k));

  // include any product-specific keywords
  (extraKeywords ?? []).forEach((k) => kws.add(k));

  const keywordsString = Array.from(kws).join(", ");
  return `${base} ${keywordsString}. Made in India.`;
}

// Product-specific keyword lists (industry-accurate)
const KEYWORDS_PREMIUM_COTTON_180 = [
  "100% Premium Cotton",
  "180 GSM",
  "Bio Washed Fabric",
  "Super Combed Cotton",
  "Pre-Shrunk Fabric",
  "Soft Finish",
  "Breathable Fabric",
  "Skin Friendly",
  "Color Fast",
  "Durable Stitching",
  "Premium Quality",
  "Comfortable Fit",
  "DTF Printing",
  "DTG Printing",
  "Screen Printing",
  "Heat Transfer Printing",
  "Embroidery",
  "Custom Logo Printing",
  "Corporate Uniforms",
  "School Uniforms",
  "College Uniforms",
  "Promotional Apparel",
  "Event Merchandise",
  "Team Wear",
  "Brand Merchandise",
  "Startup Merchandise",
  "Employee Uniforms",
  "Bulk Orders",
  "Made in India",
];

const KEYWORDS_POLYCOTTON_180 = [
  "Poly Cotton Blend",
  "180 GSM",
  "Soft Feel",
  "Breathable",
  "Wrinkle Resistant",
  "Durable Fabric",
  "Easy Care",
  "Fade Resistant",
  "Comfortable Fit",
  "DTF Printing",
  "Screen Printing",
  "Heat Transfer Printing",
  "Embroidery",
  "Corporate Uniforms",
  "School Uniforms",
  "Promotional Apparel",
  "Team Wear",
  "Hospitality Uniforms",
  "Industrial Uniforms",
  "Bulk Manufacturing",
  "Made in India",
];

const KEYWORDS_POLY_90 = [
  "100% Polyester",
  "90 GSM",
  "Ultra Lightweight",
  "Moisture Wicking",
  "Quick Dry",
  "Breathable",
  "Sports Performance",
  "Sweat Absorbing",
  "Fade Resistant",
  "Sublimation Printing",
  "DTF Printing",
  "Heat Transfer Printing",
  "Embroidery",
  "Sportswear",
  "Marathon Events",
  "Cricket Jerseys",
  "Football Jerseys",
  "Gym Wear",
  "Running Events",
  "Promotional Events",
  "Team Wear",
  "Bulk Orders",
  "Made in India",
];

const KEYWORDS_POLY_110 = [
  "100% Polyester",
  "110 GSM",
  "Moisture Wicking",
  "Quick Dry",
  "Breathable",
  "Lightweight",
  "Comfortable Fit",
  "Durable Fabric",
  "Fade Resistant",
  "Sublimation Printing",
  "DTF Printing",
  "Heat Transfer Printing",
  "Embroidery",
  "Sports Uniforms",
  "Gym Wear",
  "Promotional Apparel",
  "Team Wear",
  "Corporate Sports Events",
  "Event Merchandise",
  "Bulk Orders",
];

const KEYWORDS_POLY_140 = [
  "Premium Polyester",
  "140 GSM",
  "Heavy Performance Fabric",
  "Quick Dry",
  "Moisture Wicking",
  "Breathable",
  "Durable",
  "Fade Resistant",
  "Sublimation Printing",
  "DTF Printing",
  "Heat Transfer Printing",
  "Embroidery",
  "Premium Sportswear",
  "Team Jerseys",
  "Promotional Apparel",
  "Corporate Sports Uniforms",
  "Bulk Orders",
];

const KEYWORDS_DRI_FIT_180 = [
  "Dri Fit Fabric",
  "180 GSM",
  "Moisture Wicking",
  "Quick Dry",
  "Breathable",
  "Sweat Control",
  "Lightweight",
  "Premium Stitching",
  "DTF Printing",
  "Sublimation Printing",
  "Heat Transfer Printing",
  "Embroidery",
  "Corporate Uniforms",
  "Sports Teams",
  "Event Staff",
  "Promotional Apparel",
  "Team Wear",
  "Bulk Orders",
];

// Additional sets (honeycomb, saleena, polos, hoodies, oversized) — keep concise
const KEYWORDS_HONEYCOMB_160 = ["Polo T-Shirt Manufacturer Bangalore", "Honeycomb Knit Fabric", "160 GSM", "Textured Fabric", "DTF Printing", "Heat Transfer Printing", "Embroidery", "Corporate Uniforms"];
const KEYWORDS_SALEENA_160 = ["Polo T-Shirt Manufacturer Bangalore", "Selena Knit Fabric", "160 GSM", "DTF Printing", "Heat Transfer Printing", "Embroidery", "Corporate Uniforms"];
const KEYWORDS_POLY_Polo_220 = ["Polo T-Shirt Manufacturer Bangalore", "Poly Cotton Blend", "220 GSM", "Corporate Uniforms with Logo", "DTF Printing", "Screen Printing", "Heat Transfer Printing", "Embroidery", "Corporate Uniforms"];
const KEYWORDS_COTTON_POLO = ["Polo T-Shirt Manufacturer Bangalore", "100% Premium Cotton", "Pique Cotton Polo", "Bio Washed", "DTF Printing", "DTG Printing", "Screen Printing", "Heat Transfer Printing", "High Density Embroidery", "Corporate Uniforms", "Premium Brand Merchandise"];
const KEYWORDS_POLY_HOODIES = ["Custom Hoodie Manufacturer India", "Hoodie Manufacturer Bangalore", "Poly Cotton Blend", "Heavy GSM", "Soft Fleece", "340 GSM Heavyweight Hoodie", "Warm Fabric", "DTF Printing", "Screen Printing", "Heat Transfer Printing", "Embroidery"];
const KEYWORDS_COTTON_HOODIES = ["Custom Hoodie Manufacturer India", "Hoodie Manufacturer Bangalore", "100% Cotton", "Bio Washed", "300 GSM Brushed Fleece", "Heavy GSM", "Soft Brushed Interior", "DTG Printing", "DTF Printing", "Screen Printing", "Heat Transfer Printing", "Embroidery"];
const KEYWORDS_OVERSIZED = ["Oversized T-Shirt Manufacturer India", "Streetwear Clothing Manufacturer Bangalore", "240 GSM Oversized T-Shirt", "Heavyweight Streetwear Blanks", "Drop Shoulder T-Shirt", "Oversized Fit", "Relaxed Fit", "Streetwear", "Puff 3D Printing", "DTF Printing", "DTG Printing", "Screen Printing", "Sublimation", "Heat Transfer Printing", "Embroidery"];

function getProductKeywords(variant: CatalogVariant): string[] {
  const name = (variant.name ?? "").toLowerCase();
  const fabric = (variant.fabric ?? "").toLowerCase();
  const gsm = (variant.gsm ?? "").toLowerCase();

  if (fabric.includes("cotton") && gsm.includes("180") && name.includes("round")) return KEYWORDS_PREMIUM_COTTON_180;
  if (fabric.includes("polycotton") && gsm.includes("180")) return KEYWORDS_POLYCOTTON_180;
  if (fabric.includes("polyester") && gsm.includes("90")) return KEYWORDS_POLY_90;
  if (fabric.includes("polyester") && gsm.includes("110")) return KEYWORDS_POLY_110;
  if (fabric.includes("polyester") && gsm.includes("140")) return KEYWORDS_POLY_140;
  if (name.includes("dri fit") || name.includes("dri-fit") || name.includes("dri fit mars")) return KEYWORDS_DRI_FIT_180;
  if (name.includes("honeycomb") || name.includes("dot knit") || gsm.includes("160") && name.includes("polo")) return KEYWORDS_HONEYCOMB_160;
  if (name.includes("saleena") || name.includes("selena")) return KEYWORDS_SALEENA_160;
  if (name.includes("polo") && fabric.includes("polycotton")) return KEYWORDS_POLY_Polo_220;
  if (name.includes("polo") && fabric.includes("cotton")) return KEYWORDS_COTTON_POLO;
  if (name.includes("hoodie") && fabric.includes("polycotton")) return KEYWORDS_POLY_HOODIES;
  if (name.includes("hoodie") && fabric.includes("cotton")) return KEYWORDS_COTTON_HOODIES;
  if (variant.categorySlug === "oversized" || name.includes("oversized")) return KEYWORDS_OVERSIZED;

  // default: return empty (generic enrichment will still apply)
  return [];
}
function normalizePricing(): ProductPricingTier[] {
  return STANDARD_PRODUCT_PRICING;
}

function parseGsmValue(gsmRange?: string): number {
  if (!gsmRange) return Number.MAX_SAFE_INTEGER;
  const match = gsmRange.match(/(\d{2,3})/);
  if (!match) return Number.MAX_SAFE_INTEGER;
  return Number.parseInt(match[1], 10);
}

function getFabricPriority(fabric: string): number {
  const normalized = fabric.toLowerCase();
  if (normalized.includes("polycotton") || normalized.includes("poly cotton") || normalized.includes("poly-cotton")) return 1;
  if (normalized.includes("cotton") || normalized.includes("jersey")) return 0;
  if (normalized.includes("polyester")) return 2;
  if (normalized.includes("dri fit")) return 3;
  if (normalized.includes("blend")) return 4;
  return 5;
}

function sortVariantsByFabricAndGsm<T extends { fabric: string; gsm?: string; gsmRange?: string; name: string }>(variants?: T[]) {
  return variants?.slice().sort((a, b) => {
    const fabricA = getFabricPriority(a.fabric);
    const fabricB = getFabricPriority(b.fabric);
    if (fabricA !== fabricB) return fabricA - fabricB;

    const gsmA = parseGsmValue(a.gsmRange ?? a.gsm);
    const gsmB = parseGsmValue(b.gsmRange ?? b.gsm);
    if (gsmA !== gsmB) return gsmA - gsmB;

    return a.name.localeCompare(b.name);
  });
}

export interface ProductVariant {
  id: string;
  name: string;
  gsmRange: string;
  fabric: string;
  description: string;
  heroImage: string;
  thumbnailImage?: string;
  colors: ProductColor[];
  sizes: string[];
  moq: string;
  pricing?: ProductPricingTier[];
}

export interface ProductDetail {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  moq: string;
  fabric: string;
  gsmRange: string;
  description: string;
  availableForBulk: boolean;
  premiumQuality: boolean;
  deliveryTimeline: string;
  heroImage: string;
  colors: ProductColor[];
  sizes: string[];
  pricing: ProductPricingTier[];
  features: ProductFeature[];
  relatedSlugs: string[];
  inquiryOnly?: boolean;
  variants?: ProductVariant[];
}

export interface CatalogVariant {
  slug: string;
  name: string;
  gsm: string;
  fabric: string;
  fit: string;
  description: string;
  heroImage: string;
  thumbnailImage?: string;
  colors: ProductColor[];
  sizes: string[];
  moq: string;
  printingCompatibility: string;
  embroideryCompatibility?: string;
  productDescription: string;
  categorySlug: string;
  pricing?: ProductPricingTier[];
  pricingSource?: string;
}

export interface CatalogCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  heroImage: string;
  variants: CatalogVariant[];
}

const standardAvailableColorPalette: Omit<ProductColor, "imagePath">[] = [
  { name: "White", hex: "#f7f7f2" },
  { name: "Black", hex: "#111111" },
  { name: "Navy Blue", hex: "#20354d" },
  { name: "Royal Blue", hex: "#1f3b64" },
  { name: "Maroon", hex: "#6d2c2c" },
  { name: "Orange", hex: "#c96a17" },
  { name: "Red", hex: "#a52424" },
  { name: "Brown", hex: "#6f4b2f" },
  { name: "Grey", hex: "#6b7280" },
  { name: "Yellow", hex: "#f2c94c" },
  { name: "Golden Yellow", hex: "#b88c12" },
  { name: "Purple", hex: "#6b3fa0" },
];

const shortsAndJoggersColorPalette: Omit<ProductColor, "imagePath">[] = [
  { name: "Bottle Green", hex: "#3f6b3f" },
  { name: "Black", hex: "#111111" },
  { name: "Air Force Blue", hex: "#5d8aa8" },
  { name: "Navy Blue", hex: "#20354d" },
  { name: "Dark Grey", hex: "#4b5563" },
  { name: "Maroon", hex: "#6d2c2c" },
  { name: "Olive", hex: "#6b6e2d" },
];

function getPaletteForContext(context?: ProductImageContext) {
  const category = (context?.categorySlug ?? context?.productSlug ?? "").toLowerCase();
  if (category.includes("shorts") || category.includes("joggers")) {
    return shortsAndJoggersColorPalette;
  }

  return standardAvailableColorPalette;
}

function buildAvailableColors(colors: ProductColor[], fallbackImagePath: string, context?: ProductImageContext): ProductColor[] {
  const palette = getPaletteForContext(context);
  const paletteNames = new Set(palette.map((c) => c.name));

  // Special case: PolyCotton Fleece 340 GSM Hoodie variants should only show their explicit colors
  const is340GSMHoodie =
    context?.variantSlug === "polycotton-fleece-340gsm-hoodie-with-zip" ||
    context?.variantSlug === "polycotton-fleece-340gsm-hoodie-without-zip" ||
    context?.variantSlug === "kids-polycotton-fleece-340gsm-hoodie-with-zip" ||
    context?.variantSlug === "kids-polycotton-fleece-340gsm-hoodie-without-zip";

  let baseColors: ProductColor[];
  if (is340GSMHoodie && colors && colors.length > 0) {
    const filteredColors = colors.filter((color) => paletteNames.has(color.name));
    baseColors = filteredColors.length > 0 ? filteredColors : (palette as ProductColor[]);
  } else {
    // For all other products, use the full 12-color palette
    baseColors = palette as ProductColor[];
  }

  return baseColors.map((color) => ({
    ...color,
    imagePath:
      color.imagePath ||
      (context
        ? getProductImagePath(context, color.name, fallbackImagePath)
        : fallbackImagePath),
  }));
}

// Helper: generate printing compatibility list based on fabric
function generatePrintingCompatibility(fabric?: string, name?: string) {
  const f = (fabric ?? "").toLowerCase();
  const n = (name ?? "").toLowerCase();

  const join = (arr: string[]) => arr.join(", ");

  // Cotton-based
  if (f.includes("100% cotton") || f.includes("cotton") || f.includes("premium cotton") || f.includes("bio washed")) {
    return join(["Screen Printing", "DTF Printing", "DTG Printing", "Heat Transfer Printing"]);
  }

  // French Terry Cotton
  if (f.includes("french terry") && !f.includes("polycotton")) {
    return join(["Screen Printing", "DTF Printing", "DTG Printing", "Heat Transfer Printing"]);
  }

  // Cotton Fleece
  if (f.includes("fleece") && !f.includes("polycotton")) {
    return join(["Screen Printing", "DTF Printing", "DTG Printing", "Heat Transfer Printing"]);
  }

  // PolyCotton variants
  if (f.includes("polycotton") || f.includes("poly cotton") || f.includes("poly cotton")) {
    return join(["Screen Printing", "DTF Printing", "Heat Transfer Printing"]);
  }

  // PolyCotton French Terry / PolyCotton Fleece
  if (f.includes("polycotton") && (f.includes("french terry") || f.includes("fleece"))) {
    return join(["Screen Printing", "DTF Printing", "Heat Transfer Printing"]);
  }

  // Polyester and performance fabrics
  if (f.includes("polyester") || f.includes("pique") || f.includes("dri fit") || f.includes("dri-fit") || f.includes("mars") || f.includes("dot knit") || f.includes("lycra")) {
    // Sublimation only relevant as "White garments only" — include the note
    return join([
      "Screen Printing",
      "DTF Printing",
      "Heat Transfer Printing",
      "Sublimation Printing (White garments only)",
    ]);
  }

  // Fallback conservative list
  return join(["Screen Printing", "DTF Printing", "Heat Transfer Printing"]);
}

// Helper: embroidery compatibility paragraph
function generateEmbroideryCompatibility(fabric?: string) {
  const f = (fabric ?? "").toLowerCase();

  if (f.includes("polycotton") || f.includes("poly cotton")) {
    return "The polycotton blend offers reliable embroidery performance with sharp logo definition and excellent durability.";
  }

  if (f.includes("polyester") || f.includes("pique") || f.includes("lycra") || f.includes("dri fit") || f.includes("dri-fit") || f.includes("dot knit") || f.includes("mars")) {
    return "Compatible with professional embroidery, providing clean stitching, excellent logo clarity, and durable branding.";
  }

  // Cotton, fleece, french terry
  if (f.includes("french terry") || f.includes("fleece") || f.includes("cotton") || f.includes("premium cotton") || f.includes("100% cotton") || f.includes("bio washed")) {
    return "Premium cotton fabric delivers excellent stitch definition, clean logo detailing, and long-lasting embroidery performance.";
  }

  // Default
  return "Premium cotton fabric delivers excellent stitch definition, clean logo detailing, and long-lasting embroidery performance.";
}

// Helper: generate a unique product description per variant
function generateProductDescription(variant: any, product: any) {
  const fabric = (variant.fabric ?? product.fabric ?? "").toString();
  const gsm = (variant.gsm ?? variant.gsmRange ?? product.gsmRange ?? "").toString();
  const fit = (variant.fit ?? product.fit ?? "").toString();
  const type = product.name ?? product.tagline ?? "Product";
  const features: string[] = [];
  const f = fabric.toLowerCase();

  if (f.includes("cotton")) {
    features.push("premium cotton", "soft hand feel", "breathable", "durable");
  }
  if (f.includes("polycotton")) {
    features.push("soft", "durable", "reduced shrinkage", "shape retention");
  }
  if (f.includes("polyester") && !f.includes("pique")) {
    features.push("lightweight", "moisture wicking", "quick dry", "durable");
  }
  if (f.includes("pique")) {
    features.push("structured knit", "breathable", "polished finish");
  }
  if (f.includes("french terry")) {
    features.push("premium comfort", "soft loop knit interior", "breathable");
  }
  if (f.includes("fleece")) {
    features.push("warm", "soft brushed interior", "comfortable");
  }
  if (f.includes("lycra") || f.includes("stretch")) {
    features.push("stretch", "flexible movement", "athletic performance");
  }
  if (f.includes("dri fit") || f.includes("dri-fit") || f.includes("mars")) {
    features.push("moisture management", "sweat wicking", "quick dry", "performance wear");
  }
  if (f.includes("dot knit")) {
    features.push("enhanced airflow", "breathable", "sports performance");
  }

  // Deduplicate features and craft sentence
  const uniqueFeatures = Array.from(new Set(features));
  const featureSentence = uniqueFeatures.length ? `${uniqueFeatures.slice(0, 4).join(", ")}` : "premium construction";

  // Choose suitable uses based on product category
  const name = (product.name ?? "").toString().toLowerCase();
  const uses: string[] = [];
  if (name.includes("polo") || name.includes("corporate") || name.includes("uniform")) {
    uses.push("corporate uniforms", "hospitality uniforms", "team wear");
  } else if (name.includes("hoodie") || name.includes("sweatshirt") || name.includes("joggers") || name.includes("shorts")) {
    uses.push("team wear", "sportswear", "loungewear");
  } else if (name.includes("t-shirt") || name.includes("tshirts") || name.includes("t shirts") || name.includes("regular") || name.includes("oversized")) {
    uses.push("promotional apparel", "event merchandise", "corporate uniforms");
  } else {
    uses.push("promotional apparel", "team wear");
  }

  const usageSentence = `Ideal for ${uses.slice(0, 3).join(", ")} where consistent quality and finish matter.`;

  const desc = `A ${gsm} ${fabric} ${fit ? `${fit.toLowerCase()} ` : ""}${product.name || "garment"} offering ${featureSentence}. ${usageSentence} Proudly Made in India.`;

  return desc.replace(/\s+/g, " ").trim();
}

const baseCatalogCategories: CatalogCategory[] = [
  {
    id: "regular-fit",
    slug: "regular-fit",
    name: "Regular Fit T-Shirt",
    description: "Soft, everyday essentials crafted for premium brands, uniforms, and corporate merchandising.",
    heroImage: "/images/regular-fit-tshirt-red.jpg",
    variants: [
      {
        slug: "cotton-180gsm",
        name: "Cotton 180 GSM Round Neck T-Shirt",
        gsm: "180 GSM",
        fabric: "S/Jersey",
        fit: "Regular Fit",
        description: "A breathable cotton staple for premium casualwear and repeat branded apparel orders.",
        heroImage: "/images/cotton-regular-fit-tshirt-red.jpeg",
        thumbnailImage: "/images/cotton-regular-fit-tshirt-red.jpeg",
        colors: [
          { name: "White", hex: "#f7f7f2", imagePath: "/images/cotton-regular-fit-tshirt-white.jpeg" },
          { name: "Black", hex: "#111111", imagePath: "/images/cotton-regular-fit-tshirt-black.jpeg" },
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/cotton-regular-fit-tshirt-navy-blue.jpeg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        moq: "100 Pieces",
        printingCompatibility: "Screen printing, embroidery, heat transfer, and direct-to-garment printing.",
        productDescription: "This regular fit cotton tee combines a soft hand feel with a crisp finish, making it ideal for everyday merchandise, staff uniforms, and promotional apparel.",
        pricing: [
          { min: 1, max: 100, price: 130 },
          { min: 100, max: 500, price: 128 },
          { min: 501, price: 125 },
        ],
        categorySlug: "regular-fit",
      },
      
      {
        slug: "polycotton-180gsm",
        name: "PolyCotton 180 GSM Round Neck T-Shirt",
        gsm: "180 GSM",
        fabric: "PolyCotton Blend",
        fit: "Regular Fit",
        description: "A versatile blend tee that offers resilience and comfort for larger production runs.",
        heroImage: "/images/cotton-regular-fit-tshirt-grey.jpeg",
        thumbnailImage: "/images/cotton-regular-fit-tshirt-grey.jpeg",
        colors: [
          { name: "White", hex: "#f7f7f2", imagePath: "/images/cotton-regular-fit-tshirt-white.jpeg" },
          { name: "Grey", hex: "#6b7280", imagePath: "/images/cotton-regular-fit-tshirt-grey.jpeg" },
          { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/cotton-regular-fit-tshirt-maroon.jpeg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        moq: "100 Pieces",
        printingCompatibility: "Screen printing, embroidery, and heat transfer are all well suited to this fabric.",
        productDescription: "The polycotton construction balances softness and durability, supporting consistent branding and repeat orders with a polished finish.",
        pricing: [
          { min: 1, max: 100, price: 98 },
          { min: 100, max: 500, price: 97 },
          { min: 501, price: 95 },
        ],
        categorySlug: "regular-fit",
      },
      {
        slug: "polyester-90gsm",
        name: "Polyester 90 GSM Round Neck T-Shirt",
        gsm: "90 GSM",
        fabric: "100% Polyester",
        fit: "Regular Fit",
        description: "A lightweight option suitable for high-volume custom merchandise and promotional kits.",
        heroImage: "/images/regular-fit-tshirt-red.jpg",
        thumbnailImage: "/images/regular-fit-tshirt-red.jpg",
        colors: [
          { name: "White", hex: "#f7f7f2", imagePath: "/images/regular-fit-tshirt-white.jpg" },
          { name: "Red", hex: "#a52424", imagePath: "/images/regular-fit-tshirt-red.jpg" },
          { name: "Royal Blue", hex: "#1f3b64", imagePath: "/images/regular-fit-tshirt-dark-blue.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        moq: "100 Pieces",
        printingCompatibility: "Ideal for screen printing and heat transfer applications with crisp results.",
        productDescription: "This lightweight polyester tee is a practical choice for large-scale events, giveaways, and uniform programs where cost efficiency matters.",
        pricing: [
          { min: 1, max: 100, price: 55 },
          { min: 100, max: 500, price: 55 },
          { min: 501, price: 50 },
        ],
        categorySlug: "regular-fit",
      },
      {
        slug: "polyester-140gsm",
        name: "Polyester 140 GSM Round Neck T-Shirt",
        gsm: "140 GSM",
        fabric: "100% Polyester",
        fit: "Regular Fit",
        description: "A balanced polyester tee that offers better structure and durability for premium everyday wear.",
        heroImage: "/images/regular-fit-tshirt-navy-blue.jpg",
        thumbnailImage: "/images/regular-fit-tshirt-navy-blue.jpg",
        colors: [
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/regular-fit-tshirt-navy-blue.jpg" },
          { name: "Black", hex: "#111111", imagePath: "/images/regular-fit-tshirt-black.jpg" },
          { name: "Orange", hex: "#c96a17", imagePath: "/images/regular-fit-tshirt-orange.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        moq: "100 Pieces",
        printingCompatibility: "Well suited to sublimation, screen printing, and heat transfer techniques.",
        productDescription: "This mid-weight polyester tee brings dependable structure and a clean finish for custom branding across teamwear and retail merchandise lines.",
        pricing: [
          { min: 1, max: 100, price: 70 },
          { min: 100, max: 500, price: 70 },
          { min: 501, price: 65 },
        ],
        categorySlug: "regular-fit",
      },
      {
        slug: "polyester-110gsm",
        name: "Polyester 110 GSM Round Neck T-Shirt",
        gsm: "110 GSM",
        fabric: "100% Polyester",
        fit: "Regular Fit",
        description: "A slightly heavier polyester tee designed for comfortable, durable everyday wear.",
        heroImage: "/images/regular-fit-tshirt-navy-blue.jpg",
        thumbnailImage: "/images/regular-fit-tshirt-navy-blue.jpg",
        colors: [
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/regular-fit-tshirt-navy-blue.jpg" },
          { name: "Black", hex: "#111111", imagePath: "/images/regular-fit-tshirt-black.jpg" },
          { name: "Orange", hex: "#c96a17", imagePath: "/images/regular-fit-tshirt-orange.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        moq: "100 Pieces",
        printingCompatibility: "Well suited to sublimation, screen printing, and heat transfer techniques.",
        productDescription: "This fabric offers dependable structure with a clean finish, supporting custom branding across teamwear and retail merchandise lines.",
        pricing: [
          { min: 1, max: 100, price: 65 },
          { min: 100, max: 500, price: 65 },
          { min: 501, price: 60 },
        ],
        categorySlug: "regular-fit",
      },
      {
        slug: "dri-fit-mars-200gsm",
        name: "Dri Fit Mars 200 GSM Round Neck T-Shirt",
        gsm: "200 GSM",
        fabric: "Dri Fit Mars Polyester",
        fit: "Regular Fit",
        description: "A performance-led tee with moisture management and an elevated sportswear feel.",
        heroImage: "/images/regular-fit-tshirt-yellow.jpg",
        thumbnailImage: "/images/regular-fit-tshirt-yellow.jpg",
        colors: [
          { name: "Yellow", hex: "#f2c94c", imagePath: "/images/regular-fit-tshirt-yellow.jpg" },
          { name: "Black", hex: "#111111", imagePath: "/images/regular-fit-tshirt-black.jpg" },
          { name: "White", hex: "#f7f7f2", imagePath: "/images/regular-fit-tshirt-white.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        moq: "100 Pieces",
        printingCompatibility: "Excellent for screen printing and heat transfer on performance fabric bases.",
        productDescription: "The Dri Fit Mars construction is designed for activewear and sports merch that needs comfort, breathability, and a modern finish.",
        pricing: [
          { min: 100, max: 999, price: 99 },
          { min: 1000, max: 5000, price: 97 },
          { min: 5001, price: 95 },
        ],
        categorySlug: "regular-fit",
      },
      {
        slug: "dot-knit-160gsm",
        name: "Dot Knit 160 GSM Round Neck T-Shirt",
        gsm: "160 GSM",
        fabric: "Dot Knit Polyester",
        fit: "Regular Fit",
        description: "A soft knit tee with a premium texture suited to fashion and everyday branding pieces.",
        heroImage: "/images/regular-fit-tshirt-purple.jpg",
        thumbnailImage: "/images/regular-fit-tshirt-purple.jpg",
        colors: [
          { name: "Purple", hex: "#6b3fa0", imagePath: "/images/regular-fit-tshirt-purple.jpg" },
          { name: "Grey", hex: "#6b7280", imagePath: "/images/regular-fit-tshirt-grey.jpg" },
          { name: "White", hex: "#f7f7f2", imagePath: "/images/regular-fit-tshirt-white.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        printingCompatibility: "Supports embroidery and screen printing for elevated brand presentation.",
        productDescription: "This premium knit fabric offers subtle texture and a refined drape that lifts any custom merchandise collection.",
        pricing: [
          { min: 100, max: 999, price: 95 },
          { min: 1000, max: 5000, price: 93 },
          { min: 5001, price: 90 },
        ],
        categorySlug: "regular-fit",
      },
    ],
  },
  {
    id: "polo",
    slug: "polo",
    name: "Polo T-Shirt",
    description: "Refined collar styles and premium knits for hospitality, corporate gifting, and retail-ready apparel.",
    heroImage: "/images/polo-tshirt-orange.jpg",
    variants: [
      {
        slug: "cotton-220gsm",
        name: "Cotton 220 GSM Polo Neck T-Shirt",
        gsm: "220 GSM",
        fabric: "100% Cotton-Airtex",
        fit: "Polo Fit",
        description: "A polished cotton polo designed for smart casual and premium branding needs.",
        heroImage: "/images/polo-tshirt-white.jpg",
        thumbnailImage: "/images/polo-tshirt-white.jpg",
        colors: [
          { name: "White", hex: "#f5f5f2", imagePath: "/images/polo-tshirt-white.jpg" },
          { name: "Navy Blue", hex: "#22334d", imagePath: "/images/polo-tshirt-navy-blue.jpg" },
          { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/polo-tshirt-maroon.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 220 },
          { min: 100, max: 500, price: 215 },
          { min: 501, price: 210 },
        ],
        printingCompatibility: "Embroidery, screen printing, and woven label application work beautifully on this knit.",
        productDescription: "The cotton polo combines a structured collar with a comfortable body, making it ideal for premium uniforms and merchandising collections.",
        categorySlug: "polo",
      },
      {
        slug: "cotton-240gsm",
        name: "Cotton 240 GSM Polo Neck T-Shirt",
        gsm: "240 GSM",
        fabric: "100% Cotton-Airtex",
        fit: "Polo Fit",
        description: "A heavyweight polo with a premium hand feel and structured silhouette.",
        heroImage: "/images/polo-tshirt-maroon.jpg",
        thumbnailImage: "/images/polo-tshirt-maroon.jpg",
        colors: [
          { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/polo-tshirt-maroon.jpg" },
          { name: "Navy Blue", hex: "#22334d", imagePath: "/images/polo-tshirt-navy-blue.jpg" },
          { name: "White", hex: "#f5f5f2", imagePath: "/images/polo-tshirt-white.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 270 },
          { min: 100, max: 500, price: 265 },
          { min: 501, price: 260 },
        ],
        printingCompatibility: "Great for embroidery, subtle chest branding, and premium woven labels.",
        productDescription: "The heavier cotton weight offers durability and a refined drape, making it a premium choice for branded apparel lines and staff uniforms.",
        categorySlug: "polo",
      },
      {
        slug: "cotton-240gsm-tipping",
        name: "Cotton 240 GSM Tipping Polo Neck T-Shirt",
        gsm: "240 GSM",
        fabric: "100% Cotton-Airtex",
        fit: "Polo Fit",
        description: "A premium tipping polo with a sharp collar and strong presentation quality.",
        heroImage: "/images/polo-tshirt-red.jpg",
        thumbnailImage: "/images/polo-tshirt-red.jpg",
        colors: [
          { name: "Red", hex: "#a52424", imagePath: "/images/polo-tshirt-red.jpg" },
          { name: "Royal Blue", hex: "#1f3b64", imagePath: "/images/polo-tshirt-dark-blue.jpg" },
          { name: "White", hex: "#f5f5f2", imagePath: "/images/polo-tshirt-white.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 275 },
          { min: 100, max: 500, price: 270 },
          { min: 501, price: 265 },
        ],
        printingCompatibility: "Embroidery and premium chest branding options are ideal for this fabric.",
        productDescription: "Tipping details and a heavier gauge create a polished, professional look suited to fashion-led uniforms and merch drops.",
        categorySlug: "polo",
      },
      {
        slug: "cotton-220gsm-dual-tipping",
        name: "Cotton 220 GSM Dual Tipping Polo Neck T-Shirt",
        gsm: "220 GSM",
        fabric: "100% Cotton-Airtex",
        fit: "Polo Fit",
        description: "A refined dual-tipping polo with a distinctive finish and premium presentation.",
        heroImage: "/images/cotton-dual-tipping-polo-white.jpeg",
        thumbnailImage: "/images/cotton-dual-tipping-polo-white.jpeg",
        colors: [
          { name: "White", hex: "#f5f5f2", imagePath: "/images/cotton-dual-tipping-polo-white.jpeg" },
          { name: "Navy Blue", hex: "#22334d", imagePath: "/images/cotton-dual-tipping-polo-navy-blue.jpeg" },
          { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/cotton-dual-tipping-polo-maroon.jpeg" },
          { name: "Red", hex: "#a52424", imagePath: "/images/cotton-dual-tipping-polo-red.jpeg" },
          { name: "Royal Blue", hex: "#1f3b64", imagePath: "/images/cotton-dual-tipping-polo-royal-blue.jpeg" },
          { name: "Golden Yellow", hex: "#b88c12", imagePath: "/images/cotton-dual-tipping-polo-dark-yellow.jpeg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 225 },
          { min: 100, max: 500, price: 220 },
          { min: 501, price: 215 },
        ],
        printingCompatibility: "Embroidery, screen printing, and premium branding methods work beautifully on this knit.",
        productDescription: "The dual-tipping detail adds a stylish edge to the classic polo silhouette, making it a standout choice for modern uniforms and branded apparel.",
        categorySlug: "polo",
      },
      {
        slug: "premium-cotton-240gsm",
        name: "Premium Cotton 240 GSM Polo Neck T-Shirt",
        gsm: "240 GSM",
        fabric: "Premium Cotton Piqué",
        fit: "Polo Fit",
        description: "A luxury-weight polo created for elevated retail presentation and premium branding.",
        heroImage: "/images/polo-tshirt-brown.jpg",
        thumbnailImage: "/images/polo-tshirt-brown.jpg",
        colors: [
          { name: "Brown", hex: "#6f4b2f", imagePath: "/images/polo-tshirt-brown.jpg" },
          { name: "Navy Blue", hex: "#22334d", imagePath: "/images/polo-tshirt-navy-blue.jpg" },
          { name: "Black", hex: "#111111", imagePath: "/images/polo-tshirt-black.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 340 },
          { min: 100, max: 500, price: 335 },
          { min: 501, price: 330 },
        ],
        printingCompatibility: "Ideal for embroidery, monograms, and premium chest panel branding.",
        productDescription: "Premium cotton construction and a tailored collar create a refined garment for high-end corporate and retail campaigns.",
        categorySlug: "polo",
      },
      {
        slug: "polycotton-220gsm",
        name: "PolyCotton 220 GSM Polo Neck T-Shirt",
        gsm: "220 GSM",
        fabric: "PolyCotton Piqué",
        fit: "Polo Fit",
        description: "A durable polo fabric that combines comfort, structure, and excellent print performance.",
        heroImage: "/images/polo-tshirt-grey.jpg",
        thumbnailImage: "/images/polo-tshirt-grey.jpg",
        colors: [
          { name: "Grey", hex: "#6b7280", imagePath: "/images/polo-tshirt-grey.jpg" },
          { name: "White", hex: "#f5f5f2", imagePath: "/images/polo-tshirt-white.jpg" },
          { name: "Black", hex: "#111111", imagePath: "/images/polo-tshirt-black.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 175 },
          { min: 100, max: 500, price: 170 },
          { min: 501, price: 165 },
        ],
        printingCompatibility: "Supports screen printing and heat transfer with reliable clarity and durability.",
        productDescription: "The polycotton construction offers a balanced blend of softness and resilience, making it a practical premium option for repeat orders.",
        categorySlug: "polo",
      },
      {
        slug: "polo-polyester-110gsm",
        name: "Polyester 110 GSM Polo Neck T-Shirt",
        gsm: "110 GSM",
        fabric: "PP-Polyester",
        fit: "Polo Fit",
        description: "A lightweight polo knit for fast-moving promo programs and sportswear launches.",
        heroImage: "/images/polo-tshirt-orange.jpg",
        thumbnailImage: "/images/polo-tshirt-orange.jpg",
        colors: [
          { name: "Orange", hex: "#c96a17", imagePath: "/images/polo-tshirt-orange.jpg" },
          { name: "White", hex: "#f5f5f2", imagePath: "/images/polo-tshirt-white.jpg" },
          { name: "Navy Blue", hex: "#22334d", imagePath: "/images/polo-tshirt-navy-blue.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 99 },
          { min: 100, max: 500, price: 97 },
          { min: 501, price: 95 },
        ],
        printingCompatibility: "Excellent for sublimation and heat transfer branding on a lightweight knit.",
        productDescription: "This polyester polo brings responsive performance and easy customization to large-scale merchandise orders.",
        categorySlug: "polo",
      },
      {
        slug: "polo-polyester-140gsm",
        name: "Polyester 140 GSM Polo Neck T-Shirt",
        gsm: "140 GSM",
        fabric: "PP-Polyester",
        fit: "Polo Fit",
        description: "A balanced polyester polo that performs well for branded uniforms and event wear.",
        heroImage: "/images/polo-tshirt-yellow.jpg",
        thumbnailImage: "/images/polo-tshirt-yellow.jpg",
        colors: [
          { name: "Yellow", hex: "#f2c94c", imagePath: "/images/polo-tshirt-yellow.jpg" },
          { name: "Black", hex: "#111111", imagePath: "/images/polo-tshirt-black.jpg" },
          { name: "White", hex: "#f5f5f2", imagePath: "/images/polo-tshirt-white.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 110 },
          { min: 100, max: 500, price: 108 },
          { min: 501, price: 105 },
        ],
        printingCompatibility: "Strong compatibility with screen print and heat transfer methods.",
        productDescription: "The heavier polyester weight offers strength and consistency, supporting high-volume programs that need dependable branding results.",
        categorySlug: "polo",
      },
      {
        slug: "polo-dri-fit-mars-180gsm",
        name: "Dri Fit Mars 180 GSM Polo Neck T-Shirt",
        gsm: "180 GSM",
        fabric: "Dri Fit Mars Polyester",
        fit: "Polo Fit",
        description: "A performance polo with a polished finish and moisture-wicking comfort.",
        heroImage: "/images/polo-tshirt-purple.jpg",
        thumbnailImage: "/images/polo-tshirt-purple.jpg",
        colors: [
          { name: "Purple", hex: "#6b3fa0", imagePath: "/images/polo-tshirt-purple.jpg" },
          { name: "White", hex: "#f5f5f2", imagePath: "/images/polo-tshirt-white.jpg" },
          { name: "Navy Blue", hex: "#22334d", imagePath: "/images/polo-tshirt-navy-blue.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 170 },
          { min: 100, max: 500, price: 165 },
          { min: 501, price: 160 },
        ],
        printingCompatibility: "Works well with screen print, heat transfer, and small logo embroidery.",
        productDescription: "This performance polo is ideal for active merchandising, club apparel, and contemporary promotional collections where function matters.",
        categorySlug: "polo",
      },
      {
        slug: "polo-dri-fit-mars-200gsm",
        name: "Dri Fit Mars 200 GSM Polo Neck T-Shirt",
        gsm: "200 GSM",
        fabric: "Dri Fit Mars Polyester",
        fit: "Polo Fit",
        description: "A performance polo with a polished finish and moisture-wicking comfort.",
        heroImage: "/images/polo-tshirt-purple.jpg",
        thumbnailImage: "/images/polo-tshirt-purple.jpg",
        colors: [
          { name: "Purple", hex: "#6b3fa0", imagePath: "/images/polo-tshirt-purple.jpg" },
          { name: "White", hex: "#f5f5f2", imagePath: "/images/polo-tshirt-white.jpg" },
          { name: "Navy Blue", hex: "#22334d", imagePath: "/images/polo-tshirt-navy-blue.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 190 },
          { min: 100, max: 500, price: 185 },
          { min: 501, price: 180 },
        ],
        printingCompatibility: "Works well with screen print, heat transfer, and small logo embroidery.",
        productDescription: "This performance polo is ideal for active merchandising, club apparel, and contemporary promotional collections where function matters.",
        categorySlug: "polo",
      },
      {
        slug: "dot-knit-180gsm",
        name: "Dot Knit 180 GSM Polo Neck T-Shirt",
        gsm: "180 GSM",
        fabric: "Dot Knit Polyester",
        fit: "Polo Fit",
        description: "A premium textured polo with standout visual quality and a soft hand feel.",
        heroImage: "/images/polo-tshirt-dark-blue.jpg",
        thumbnailImage: "/images/polo-tshirt-dark-blue.jpg",
        colors: [
          { name: "Royal Blue", hex: "#1f3b64", imagePath: "/images/polo-tshirt-dark-blue.jpg" },
          { name: "White", hex: "#f5f5f2", imagePath: "/images/polo-tshirt-white.jpg" },
          { name: "Black", hex: "#111111", imagePath: "/images/polo-tshirt-black.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 135 },
          { min: 100, max: 500, price: 133 },
          { min: 501, price: 130 },
        ],
        printingCompatibility: "Embroidery and premium chest branding are especially suited to this textured knit.",
        productDescription: "The dot knit structure gives the polo a refined, elevated look that works for fashion-focused merchandise and premium events.",
        categorySlug: "polo",
      },
      {
        slug: "saleena-polo-160gsm",
        name: "Saleena Polo 160 GSM Polo Neck T-Shirt",
        gsm: "160 GSM",
        fabric: "Saleena Knit Polyester",
        fit: "Polo Fit",
        description: "A lightweight textured polo designed for elevated casualwear and branded uniforms.",
        heroImage: "/images/polo-tshirt-grey.jpg",
        thumbnailImage: "/images/polo-tshirt-grey.jpg",
        colors: [
          { name: "Grey", hex: "#6b7280", imagePath: "/images/polo-tshirt-grey.jpg" },
          { name: "White", hex: "#f5f5f2", imagePath: "/images/polo-tshirt-white.jpg" },
          { name: "Brown", hex: "#6f4b2f", imagePath: "/images/polo-tshirt-brown.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 130 },
          { min: 100, max: 500, price: 127 },
          { min: 501, price: 125 },
        ],
        printingCompatibility: "Great for embroidery and subtle screen print placements.",
        productDescription: "The saleena polo knit gives this polo excellent texture and a premium hand feel for modern corporate and retail merchandise.",
        categorySlug: "polo",
      },
      {
        slug: "honeycomb-160gsm-polo",
        name: "Honeycomb 160 GSM Polo Neck T-Shirt",
        gsm: "160 GSM",
        fabric: "Honeycomb Knit Polyester",
        fit: "Polo Fit",
        description: "A lightweight honeycomb polo with subtle texture and premium branding appeal.",
        heroImage: "/images/polo-tshirt-grey.jpg",
        thumbnailImage: "/images/polo-tshirt-grey.jpg",
        colors: [
          { name: "Grey", hex: "#6b7280", imagePath: "/images/polo-tshirt-grey.jpg" },
          { name: "White", hex: "#f5f5f2", imagePath: "/images/polo-tshirt-white.jpg" },
          { name: "Black", hex: "#111111", imagePath: "/images/polo-tshirt-black.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 130 },
          { min: 100, max: 500, price: 127 },
          { min: 501, price: 125 },
        ],
        printingCompatibility: "Ideal for embroidery, screen printing, and premium collar-branding applications.",
        productDescription: "The honeycomb polo knit gives a textured appearance and premium hand feel, perfect for modern corporate uniforms and promotional programs.",
        categorySlug: "polo",
      },
    ],
  },
  {
    id: "oversized",
    slug: "oversized",
    name: "Oversized T-Shirt",
    description: "Statement silhouettes with premium comfort, structure, and elevated casualwear appeal.",
    heroImage: "/images/oversized-tshirt-dark-blue.jpg",
    variants: [
      {
        slug: "cotton-oversized-220gsm",
        name: "Cotton Oversized Round Neck 220 GSM T-Shirt",
        gsm: "220 GSM",
        fabric: "S/Jersey",
        fit: "Oversized Fit",
        description: "A relaxed oversized tee with strong structure and a modern streetwear finish.",
        heroImage: "/images/oversized-tshirt-white.jpg",
        thumbnailImage: "/images/oversized-tshirt-white.jpg",
        colors: [
          { name: "White", hex: "#f5f5f2", imagePath: "/images/oversized-tshirt-white.jpg" },
          { name: "Black", hex: "#0f1115", imagePath: "/images/oversized-tshirt-black.jpg" },
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/oversized-tshirt-navy-blue.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 249 },
          { min: 1000, max: 5000, price: 247 },
          { min: 5000, price: 245 },
        ],
        printingCompatibility: "Screen printing, embroidery, and heat transfer all work beautifully on this oversized staple.",
        embroideryCompatibility: "Embroidery is a strong fit for chest logos and premium branded detailing.",
        productDescription: "This oversized cotton tee delivers a clean silhouette, soft hand feel, and premium drape that elevates fashion and streetwear collections.",
        categorySlug: "oversized",
      },
      {
        slug: "cotton-180gsm-oversized",
        name: "Cotton 180 GSM Oversized Round Neck T-Shirt",
        gsm: "180 GSM",
        fabric: "S/Jersey",
        fit: "Oversized Fit",
        description: "A lightweight oversized round neck tee for casualwear and premium prints.",
        heroImage: "/images/oversized-tshirt-white.jpg",
        thumbnailImage: "/images/oversized-tshirt-white.jpg",
        colors: [
          { name: "White", hex: "#f5f5f2", imagePath: "/images/oversized-tshirt-white.jpg" },
          { name: "Black", hex: "#0f1115", imagePath: "/images/oversized-tshirt-black.jpg" },
          { name: "Royal Blue", hex: "#1f3b64", imagePath: "/images/oversized-tshirt-dark-blue.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 235 },
          { min: 1000, max: 5000, price: 233 },
          { min: 5000, price: 230 },
        ],
        printingCompatibility: "Screen printing, embroidery, and heat transfer all work beautifully on this oversized staple.",
        embroideryCompatibility: "Embroidery is a strong fit for chest logos and premium branded detailing.",
        productDescription: "This oversized cotton tee delivers a clean silhouette, soft hand feel, and premium drape that elevates fashion and streetwear collections.",
        categorySlug: "oversized",
      },
      {
        slug: "french-terry-240gsm",
        name: "Cotton Oversized 240 GSM French Terry T-Shirt",
        gsm: "240 GSM",
        fabric: "100% Cotton French Terry",
        fit: "Oversized Fit",
        description: "A heavyweight French Terry oversized tee with warmth, texture, and elevated comfort.",
        heroImage: "/images/oversized-tshirt-brown.jpg",
        thumbnailImage: "/images/oversized-tshirt-brown.jpg",
        colors: [
          { name: "Brown", hex: "#6f4b2f", imagePath: "/images/oversized-tshirt-brown.jpg" },
          { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/oversized-tshirt-maroon.jpg" },
          { name: "Grey", hex: "#6b7280", imagePath: "/images/oversized-tshirt-grey.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 260 },
          { min: 1000, max: 5000, price: 258 },
          { min: 5000, price: 255 },
        ],
        printingCompatibility: "Ideal for embroidery and premium print placement with a substantial fabric handfeel.",
        embroideryCompatibility: "This heavier French Terry base is well suited to textured embroidery and bold statement branding.",
        productDescription: "The French Terry construction brings warmth and body to an oversized silhouette, making it ideal for elevated casualdrop collections and premium seasonal merch.",
        categorySlug: "oversized",
      },
    ],
  },
  {
    id: "hoodie",
    slug: "hoodie",
    name: "Hoodie",
    description: "Premium hoodies built for warmth, comfort, and elevated branded apparel collections.",
    heroImage: "/images/hoodie-brown.jpg",
    variants: [
      {
        slug: "cotton-fleece-300gsm-hoodie-with-zip",
        name: "Cotton Fleece 300 GSM Hoodie with full zip",
        gsm: "300 GSM",
        fabric: "100% Cotton Fleece",
        fit: "Regular Fit",
        description: "A premium cotton fleece hoodie with zip detailing for elevated branded outerwear collections.",
        heroImage: "/images/hoodie-white.jpg",
        thumbnailImage: "/images/hoodie-white.jpg",
        colors: [
          { name: "White", hex: "#f5f5f2", imagePath: "/images/hoodie-white.jpg" },
          { name: "Black", hex: "#111111", imagePath: "/images/hoodie-black.jpg" },
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/hoodie-navy-blue.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 485 },
          { min: 100, max: 500, price: 480 },
          { min: 501, price: 475 },
        ],
        printingCompatibility: "Screen printing, embroidery, and heat transfer all work well on this durable fleece base.",
        embroideryCompatibility: "Excellent for chest logos and premium stitched branding.",
        productDescription: "The cotton fleece construction brings warmth, softness, and strong structure to branded hoodie collections and seasonal merch programs.",
        categorySlug: "hoodie",
      },
      {
        slug: "cotton-fleece-300gsm-hoodie-without-zip",
        name: "Cotton Fleece 300 GSM Hoodie without zip",
        gsm: "300 GSM",
        fabric: "100% Cotton Fleece",
        fit: "Regular Fit",
        description: "A premium cotton fleece hoodie without zip for classic everyday branding and casualwear.",
        heroImage: "/images/hoodie-grey.jpg",
        thumbnailImage: "/images/hoodie-grey.jpg",
        colors: [
          { name: "Grey", hex: "#6b7280", imagePath: "/images/hoodie-grey.jpg" },
          { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/hoodie-maroon.jpg" },
          { name: "Royal Blue", hex: "#1f3b64", imagePath: "/images/hoodie-dark-blue.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 445 },
          { min: 100, max: 500, price: 440 },
          { min: 501, price: 435 },
        ],
        printingCompatibility: "A strong option for screen printing and transfer applications with reliable clarity.",
        embroideryCompatibility: "Supports clean embroidered branding with long-lasting durability.",
        productDescription: "The cotton fleece blend offers premium comfort and a polished appearance for repeat branding orders.",
        categorySlug: "hoodie",
      },
      {
        slug: "cotton-fleece-360gsm-hoodie-with-zip",
        name: "Cotton Fleece 360 GSM Hoodie with full zip",
        gsm: "360 GSM",
        fabric: "100% Cotton Fleece",
        fit: "Regular Fit",
        description: "A heavyweight cotton fleece hoodie with zip detailing designed for premium outerwear presentation.",
        heroImage: "/images/hoodie-brown.jpg",
        thumbnailImage: "/images/hoodie-brown.jpg",
        colors: [
          { name: "Brown", hex: "#6f4b2f", imagePath: "/images/hoodie-brown.jpg" },
          { name: "Orange", hex: "#c96a17", imagePath: "/images/hoodie-orange.jpg" },
          { name: "Purple", hex: "#6b3fa0", imagePath: "/images/hoodie-purple.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 695 },
          { min: 100, max: 500, price: 690 },
          { min: 501, price: 685 },
        ],
        printingCompatibility: "Ideal for sublimation, screen printing, and lightweight branded detailing.",
        embroideryCompatibility: "Works beautifully for premium chest and sleeve embroidery.",
        productDescription: "The heavier cotton fleece weight gives this hoodie a luxurious hand feel and strong structure for elevated collections.",
        categorySlug: "hoodie",
      },
      {
        slug: "cotton-fleece-360gsm-hoodie-without-zip",
        name: "Cotton Fleece 360 GSM Hoodie without zip",
        gsm: "360 GSM",
        fabric: "100% Cotton Fleece",
        fit: "Regular Fit",
        description: "A heavyweight cotton fleece hoodie without zip for premium comfort and versatile branding.",
        heroImage: "/images/hoodie-red.jpg",
        thumbnailImage: "/images/hoodie-red.jpg",
        colors: [
          { name: "Red", hex: "#a52424", imagePath: "/images/hoodie-red.jpg" },
          { name: "Yellow", hex: "#f2c94c", imagePath: "/images/hoodie-yellow.jpg" },
          { name: "Golden Yellow", hex: "#c89b17", imagePath: "/images/hoodie-dark-yellow.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 645 },
          { min: 100, max: 500, price: 640 },
          { min: 501, price: 635 },
        ],
        printingCompatibility: "Great for screen printing and transfer work with a premium finish.",
        embroideryCompatibility: "Strong for clean embroidered logos and detailing.",
        productDescription: "This heavyweight hoodie provides premium warmth, structure, and a refined look for branded apparel lines.",
        categorySlug: "hoodie",
      },
      {
        slug: "polycotton-fleece-300gsm-hoodie-with-zip",
        name: "PolyCotton Fleece 300 GSM Hoodie with full zip",
        gsm: "300 GSM",
        fabric: "PolyCotton Fleece",
        fit: "Regular Fit",
        description: "A resilient polycotton fleece hoodie with zip detailing for functional brand merchandise.",
        heroImage: "/images/hoodie-maroon.jpg",
        thumbnailImage: "/images/hoodie-maroon.jpg",
        colors: [
          { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/hoodie-maroon.jpg" },
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/hoodie-navy-blue.jpg" },
          { name: "Grey", hex: "#6b7280", imagePath: "/images/hoodie-grey.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 300 },
          { min: 100, max: 500, price: 295 },
          { min: 501, price: 290 },
        ],
        printingCompatibility: "Works well with screen printing and transfer applications.",
        embroideryCompatibility: "Supports durable stitched branding and logos.",
        productDescription: "The polycotton blend offers excellent durability and shape retention while keeping the hoodie comfortable and polished.",
        categorySlug: "hoodie",
      },
      {
        slug: "polycotton-fleece-300gsm-hoodie-without-zip",
        name: "PolyCotton Fleece 300 GSM Hoodie without zip",
        gsm: "300 GSM",
        fabric: "PolyCotton Fleece",
        fit: "Regular Fit",
        description: "A durable polycotton fleece hoodie without zip for practical, premium custom apparel.",
        heroImage: "/images/hoodie-dark-blue.jpg",
        thumbnailImage: "/images/hoodie-dark-blue.jpg",
        colors: [
          { name: "Royal Blue", hex: "#1f3b64", imagePath: "/images/hoodie-dark-blue.jpg" },
          { name: "Black", hex: "#111111", imagePath: "/images/hoodie-black.jpg" },
          { name: "White", hex: "#f5f5f2", imagePath: "/images/hoodie-white.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 280 },
          { min: 100, max: 500, price: 275 },
          { min: 501, price: 270 },
        ],
        printingCompatibility: "A strong option for screen printing and direct branding applications.",
        embroideryCompatibility: "Supports clean embroidered branding with long-lasting durability.",
        productDescription: "This polycotton hoodie offers shape retention, durability, and all-season comfort for repeat orders.",
        categorySlug: "hoodie",
      },
      {
        slug: "polycotton-fleece-340gsm-hoodie-with-zip",
        name: "PolyCotton Fleece 340 GSM Hoodie with full zip",
        gsm: "340 GSM",
        fabric: "PolyCotton Fleece",
        fit: "Regular Fit",
        description: "A premium polycotton fleece hoodie with zip designed for branded outerwear.",
        heroImage: "/images/hoodie-black.jpg",
        thumbnailImage: "/images/hoodie-black.jpg",
        colors: [
          { name: "Black", hex: "#111111", imagePath: "/images/hoodie-black.jpg" },
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/hoodie-navy-blue.jpg" },
          { name: "Grey", hex: "#6b7280", imagePath: "/images/hoodie-grey.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 395 },
          { min: 100, max: 500, price: 393 },
          { min: 501, price: 390 },
        ],
        printingCompatibility: "Works well with screen printing and transfer applications.",
        embroideryCompatibility: "Supports durable stitched branding and logos.",
        productDescription: "A 340 GSM polycotton hoodie offering premium weight and structure while remaining comfortable for everyday wear.",
        categorySlug: "hoodie",
      },
      {
        slug: "polycotton-fleece-340gsm-hoodie-without-zip",
        name: "PolyCotton Fleece 340 GSM Hoodie without zip",
        gsm: "340 GSM",
        fabric: "PolyCotton Fleece",
        fit: "Regular Fit",
        description: "A premium polycotton fleece hoodie without zip for versatile, premium branded apparel.",
        heroImage: "/images/hoodie-without-zip-black.png",
        thumbnailImage: "/images/hoodie-without-zip-black.png",
        colors: [
          { name: "Black", hex: "#111111", imagePath: "/images/hoodie-without-zip-black.png" },
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/hoodie-without-zip-dark-blue.jpeg" },
          { name: "Grey", hex: "#6b7280", imagePath: "/images/hoodie-without-zip-grey.png" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 345 },
          { min: 100, max: 500, price: 343 },
          { min: 501, price: 340 },
        ],
        printingCompatibility: "A strong option for screen printing and direct branding applications.",
        embroideryCompatibility: "Supports clean embroidered branding with long-lasting durability.",
        productDescription: "This 340 GSM polycotton hoodie balances premium weight with durability, ideal for repeat orders and branded collections.",
        categorySlug: "hoodie",
      },
    ],
  },
  {
    id: "sweatshirt",
    slug: "sweatshirt",
    name: "Sweatshirt",
    description: "Soft, structured sweatshirts crafted for teamwear, lifestyle merch, and premium custom branding.",
    heroImage: "/images/sweatshirt-purple.jpg",
    variants: [
      {
        slug: "cotton-french-terry-240gsm-sweatshirt",
        name: "Cotton French Terry 240 GSM Sweatshirt",
        gsm: "240 GSM",
        fabric: "100% Cotton French Terry",
        fit: "Regular Fit",
        description: "A soft cotton French Terry sweatshirt with premium comfort and everyday versatility.",
        heroImage: "/images/sweatshirt-white.jpg",
        thumbnailImage: "/images/sweatshirt-white.jpg",
        colors: [
          { name: "White", hex: "#f5f5f2", imagePath: "/images/sweatshirt-white.jpg" },
          { name: "Black", hex: "#111111", imagePath: "/images/sweatshirt-black.jpg" },
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/sweatshirt-navy-blue.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 395 },
          { min: 100, max: 500, price: 393 },
          { min: 501, price: 390 },
        ],
        printingCompatibility: "Screen printing and embroidery are ideal for bold brand placement.",
        embroideryCompatibility: "Perfect for chest logos and sleeve detailing.",
        productDescription: "This regular-fit sweatshirt offers warmth, resilience, and a polished finish for premium merch programs.",
        categorySlug: "sweatshirt",
      },
      {
        slug: "cotton-fleece-280gsm-sweatshirt",
        name: "Cotton Fleece 300 GSM Sweatshirt",
        gsm: "300 GSM",
        fabric: "100% Cotton Fleece",
        fit: "Regular Fit",
        description: "A premium cotton fleece sweatshirt with a comfortable hand feel and strong structure.",
        heroImage: "/images/sweatshirt-cotton-fleece-white.png",
        thumbnailImage: "/images/sweatshirt-cotton-fleece-white.png",
        colors: [
          { name: "Grey", hex: "#6b7280", imagePath: "/images/sweatshirt-cotton-fleece-grey.png" },
          { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/sweatshirt-cotton-fleece-maroon.jpeg" },
          { name: "Royal Blue", hex: "#1f3b64", imagePath: "/images/sweatshirt-cotton-fleece-dark-blue.png" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 445 },
          { min: 100, max: 500, price: 443 },
          { min: 501, price: 440 },
        ],
        printingCompatibility: "Supports screen printing and heat transfer with reliable clarity.",
        embroideryCompatibility: "Strong for chest and sleeve embroidered branding.",
        productDescription: "The cotton fleece construction provides lasting shape retention and dependable comfort for repeat orders.",
        categorySlug: "sweatshirt",
      },
      {
        slug: "polycotton-french-terry-240gsm-sweatshirt",
        name: "PolyCotton French Terry 240 GSM Sweatshirt",
        gsm: "240 GSM",
        fabric: "PolyCotton French Terry",
        fit: "Regular Fit",
        description: "A durable polycotton French Terry sweatshirt designed for everyday comfort and repeat merch programs.",
        heroImage: "/images/sweatshirt-white.jpg",
        thumbnailImage: "/images/sweatshirt-white.jpg",
        colors: [
          { name: "White", hex: "#f5f5f2", imagePath: "/images/sweatshirt-white.jpg" },
          { name: "Black", hex: "#111111", imagePath: "/images/sweatshirt-black.jpg" },
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/sweatshirt-navy-blue.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 250 },
          { min: 100, max: 500, price: 247 },
          { min: 501, price: 245 },
        ],
        printingCompatibility: "Great for screen printing and embroidery on a durable everyday base.",
        embroideryCompatibility: "Supports clean logo placement and premium finishing details.",
        productDescription: "The polycotton French Terry blend balances softness, durability, and structure for high-volume apparel programs.",
        categorySlug: "sweatshirt",
      },
      {
        slug: "polycotton-fleece-300gsm-sweatshirt",
        name: "PolyCotton Fleece 300 GSM Sweatshirt",
        gsm: "300 GSM",
        fabric: "PolyCotton Fleece",
        fit: "Regular Fit",
        description: "A resilient fleece sweatshirt offering warmth, durability, and polished presentation for custom branding.",
        heroImage: "/images/sweatshirt-cotton-fleece-white.png",
        thumbnailImage: "/images/sweatshirt-cotton-fleece-white.png",
        colors: [
          { name: "White", hex: "#f5f5f2", imagePath: "/images/sweatshirt-cotton-fleece-white.png" },
          { name: "Black", hex: "#111111", imagePath: "/images/sweatshirt-cotton-fleece-black.png" },
          { name: "Navy Blue", hex: "#22334d", imagePath: "/images/sweatshirt-cotton-fleece-navy-blue.png" },
          { name: "Royal Blue", hex: "#1f3b64", imagePath: "/images/sweatshirt-cotton-fleece-dark-blue.png" },
          { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/sweatshirt-cotton-fleece-maroon.jpeg" },
          { name: "Orange", hex: "#c96a17", imagePath: "/images/sweatshirt-cotton-fleece-orange.jpeg" },
          { name: "Red", hex: "#a52424", imagePath: "/images/sweatshirt-cotton-fleece-red.jpeg" },
          { name: "Brown", hex: "#6f4b2f", imagePath: "/images/sweatshirt-cotton-fleece-brown.png" },
          { name: "Grey", hex: "#6b7280", imagePath: "/images/sweatshirt-cotton-fleece-grey.png" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 1, max: 100, price: 250 },
          { min: 100, max: 500, price: 247 },
          { min: 501, price: 245 },
        ],
        printingCompatibility: "Well suited to screen printing and transfer work on a structured fleece base.",
        embroideryCompatibility: "Strong for bold embroidered branding and sleeve detailing.",
        productDescription: "The polycotton fleece construction delivers premium warmth and repeat-wear durability for premium staff and merch collections.",
        categorySlug: "sweatshirt",
      },
    ],
  },
  {
    id: "shorts",
    slug: "shorts",
    name: "Shorts",
    description: "Performance-led shorts crafted for comfort, movement, and premium custom branding.",
    heroImage: "/images/shorts-navy-blue.jpeg",
    variants: [
      {
        slug: "cotton-french-terry-240gsm-shorts",
        name: "Cotton French Terry 240 GSM Shorts",
        gsm: "240 GSM",
        fabric: "100% Cotton French Terry",
        fit: "Relaxed Fit",
        description: "A soft cotton French Terry short with premium comfort and everyday versatility.",
        heroImage: "/images/shorts-white.jpeg",
        thumbnailImage: "/images/shorts-white.jpeg",
        colors: [
          { name: "White", hex: "#f5f5f2", imagePath: "/images/shorts-white.jpeg" },
          { name: "Black", hex: "#111111", imagePath: "/images/shorts-black.jpeg" },
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/shorts-navy-blue.jpeg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        printingCompatibility: "Screen printing and heat transfer are ideal for bold branding on this fabric base.",
        embroideryCompatibility: "Good for clean embroidery on the waistband or side panels.",
        pricing: [
          { min: 100, max: 999, price: 235 },
          { min: 1000, max: 5000, price: 233 },
          { min: 5001, price: 230 },
        ],
        productDescription: "The cotton French Terry construction gives these shorts a soft feel, strong structure, and modern casual appeal.",
        categorySlug: "shorts",
      },
      {
        slug: "polycotton-french-terry-240gsm-shorts",
        name: "PolyCotton French Terry 240 GSM Shorts",
        gsm: "240 GSM",
        fabric: "PolyCotton French Terry",
        fit: "Relaxed Fit",
        description: "A durable polycotton short with comfort and easy care for repeat merchandising programs.",
        heroImage: "/images/shorts-dark-grey.jpeg",
        thumbnailImage: "/images/shorts-dark-grey.jpeg",
        colors: [
          { name: "Dark Grey", hex: "#4b5563", imagePath: "/images/shorts-dark-grey.jpeg" },
          { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/shorts-maroon.jpeg" },
          { name: "Olive", hex: "#6b6e2d", imagePath: "/images/shorts-olive.jpeg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        printingCompatibility: "Well suited to screen printing and transfer work for larger orders.",
        embroideryCompatibility: "Supports clean embroidered branding with reliable durability.",
        pricing: [
          { min: 100, max: 999, price: 180 },
          { min: 1000, max: 5000, price: 178 },
          { min: 5001, price: 175 },
        ],
        productDescription: "The polycotton blend adds durability and shape retention while keeping the shorts comfortable and stylish.",
        categorySlug: "shorts",
      },
      {
        slug: "two-way-lycra-polyester-190gsm-shorts",
        name: "2-Way Lycra Polyester 190 GSM Shorts",
        gsm: "190 GSM",
        fabric: "Polyester with 2-Way Stretch Lycra",
        fit: "Athletic Fit",
        description: "A high-mobility short with stretch and performance-driven comfort for activewear branding.",
        heroImage: "/images/lycra-shorts-navy-blue.jpeg",
        thumbnailImage: "/images/lycra-shorts-navy-blue.jpeg",
        colors: [
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/lycra-shorts-navy-blue.jpeg" },
          { name: "Black", hex: "#111111", imagePath: "/images/lycra-shorts-black.jpeg" },
          { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/lycra-shorts-maroon.jpeg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        printingCompatibility: "Excellent for sublimation and high-definition graphic placement.",
        embroideryCompatibility: "Suitable for lightweight embroidered detailing and logos.",
        pricing: [
          { min: 100, max: 999, price: 115 },
          { min: 1000, max: 5000, price: 113 },
          { min: 5001, price: 110 },
        ],
        productDescription: "The stretch polyester construction makes these shorts ideal for sportswear, active merch, and performance-driven branding campaigns.",
        categorySlug: "shorts",
      },
      {
        slug: "four-way-lycra-polyester-220gsm-shorts",
        name: "4-Way Lycra Polyester 220 GSM Shorts",
        gsm: "220 GSM",
        fabric: "Polyester with 4-Way Stretch Lycra",
        fit: "Athletic Fit",
        description: "A premium stretch short designed for movement, shape retention, and modern performance wear.",
        heroImage: "/images/lycra-shorts-bottle-green.jpeg",
        thumbnailImage: "/images/lycra-shorts-bottle-green.jpeg",
        colors: [
          { name: "Bottle Green", hex: "#3f6b3f", imagePath: "/images/lycra-shorts-bottle-green.jpeg" },
          { name: "Air Force Blue", hex: "#5d8aa8", imagePath: "/images/lycra-shorts-air-force-blue.jpeg" },
          { name: "Olive", hex: "#6b6e2d", imagePath: "/images/lycra-shorts-olive.jpeg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        printingCompatibility: "Perfect for sublimation and bold graphics on performance fabrics.",
        embroideryCompatibility: "Supports premium logo detailing with stretch-friendly structure.",
        pricing: [
          { min: 100, max: 999, price: 149 },
          { min: 1000, max: 5000, price: 147 },
          { min: 5001, price: 145 },
        ],
        productDescription: "This 4-way stretch short offers flexibility and a premium finish that elevates sports and lifestyle merchandise programs.",
        categorySlug: "shorts",
      },

    ],
  },
  {
    id: "joggers",
    slug: "joggers",
    name: "Joggers",
    description: "Premium joggers with polished comfort, sporty structure, and strong merchandising appeal.",
    heroImage: "/images/joggers-olive.png",
    variants: [
      {
        slug: "cotton-french-terry-240gsm-joggers",
        name: "Cotton French Terry 240 GSM Joggers",
        gsm: "240 GSM",
        fabric: "100% Cotton French Terry",
        fit: "Relaxed Fit",
        description: "A soft cotton jogger with premium comfort and an easygoing everyday silhouette.",
        heroImage: "/images/joggers-white.jpeg",
        thumbnailImage: "/images/joggers-white.jpeg",
        colors: [
          { name: "White", hex: "#f5f5f2", imagePath: "/images/joggers-white.jpeg" },
          { name: "Black", hex: "#111111", imagePath: "/images/joggers-black.png" },
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/joggers-navy-blue.png" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        printingCompatibility: "Screen printing and transfer methods work well on this soft French Terry base.",
        embroideryCompatibility: "Great for logo embroidery on the leg or pocket area.",
        pricing: [
          { min: 100, max: 999, price: 350 },
          { min: 1000, max: 5000, price: 348 },
          { min: 5001, price: 345 },
        ],
        productDescription: "These cotton joggers give a premium look and feel for branded casualwear, events, and loungewear merch.",
        categorySlug: "joggers",
      },
      {
        slug: "polycotton-french-terry-240gsm-joggers",
        name: "PolyCotton French Terry 240 GSM Joggers",
        gsm: "240 GSM",
        fabric: "PolyCotton French Terry",
        fit: "Relaxed Fit",
        description: "A durable polycotton jogger tailored for premium comfort and repeat wear.",
        heroImage: "/images/joggers-dark-grey.jpeg",
        thumbnailImage: "/images/joggers-dark-grey.jpeg",
        colors: [
          { name: "Dark Grey", hex: "#4b5563", imagePath: "/images/joggers-dark-grey.jpeg" },
          { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/joggers-maroon.png" },
          { name: "Olive", hex: "#6b6e2d", imagePath: "/images/joggers-olive.png" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        printingCompatibility: "Reliable for screen printing and transfer branding on a sturdy base.",
        embroideryCompatibility: "Supports crisp embroidery with a polished presentation.",
        pricing: [
          { min: 100, max: 999, price: 250 },
          { min: 1000, max: 5000, price: 248 },
          { min: 5001, price: 245 },
        ],
        productDescription: "The polycotton blend balances softness and durability, making these joggers a practical choice for larger orders.",
        categorySlug: "joggers",
      },
      {
        slug: "two-way-lycra-polyester-190gsm-joggers",
        name: "2-Way Lycra Polyester 190 GSM Joggers",
        gsm: "190 GSM",
        fabric: "Polyester with 2-Way Stretch Lycra",
        fit: "Athletic Fit",
        description: "A flexible performance jogger with stretch and a sporty, streamlined silhouette.",
        heroImage: "/images/lycra-joggers-navy-blue.jpeg",
        thumbnailImage: "/images/lycra-joggers-navy-blue.jpeg",
        colors: [
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/lycra-joggers-navy-blue.jpeg" },
          { name: "Black", hex: "#111111", imagePath: "/images/lycra-joggers-black.jpeg" },
          { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/lycra-joggers-maroon.jpeg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        printingCompatibility: "Excellent for sublimation and performance-oriented graphic branding.",
        embroideryCompatibility: "Suitable for lightweight embroidered details and branding.",
        pricing: [
          { min: 100, max: 999, price: 160 },
          { min: 1000, max: 5000, price: 158 },
          { min: 5001, price: 155 },
        ],
        productDescription: "These performance joggers are ideal for sportswear and active merch that need flexibility, comfort, and a modern finish.",
        categorySlug: "joggers",
      },
      {
        slug: "four-way-lycra-polyester-220gsm-joggers",
        name: "4-Way Lycra Polyester 220 GSM Joggers",
        gsm: "220 GSM",
        fabric: "Polyester with 4-Way Stretch Lycra",
        fit: "Athletic Fit",
        description: "A premium stretch jogger with structure, comfort, and a polished performance finish.",
        heroImage: "/images/lycra-joggers-bottle-green.jpeg",
        thumbnailImage: "/images/lycra-joggers-bottle-green.jpeg",
        colors: [
          { name: "Bottle Green", hex: "#3f6b3f", imagePath: "/images/lycra-joggers-bottle-green.jpeg" },
          { name: "Air Force Blue", hex: "#5d8aa8", imagePath: "/images/lycra-joggers-air-force-blue.jpeg" },
          { name: "Olive", hex: "#6b6e2d", imagePath: "/images/lycra-joggers-olive.jpeg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        printingCompatibility: "Perfect for sublimation and bold graphics on performance fabrics.",
        embroideryCompatibility: "Supports premium logo detailing with stretch-friendly structure.",
        pricing: [
          { min: 100, max: 999, price: 199 },
          { min: 1000, max: 5000, price: 198 },
          { min: 5001, price: 195 },
        ],
        productDescription: "The 4-way stretch composition delivers a stronger shape and a premium finish for modern activewear merchandising.",
        categorySlug: "joggers",
      }
    ],
  },
{
    id: "kids-regular-fit",
    slug: "kids-regular-fit",
    name: "Kids Regular Fit T-Shirt",
    description: "Soft, everyday essentials crafted for kids wear, schools, sports academies, and youth brands.",
    heroImage: "/images/kids-regular-fit-tshirt-red.jpg",
    variants: [
      {
        slug: "kids-cotton-180gsm",
        name: "Kids Cotton 180 GSM Round Neck T-Shirt",
        gsm: "180 GSM",
        fabric: "S/Jersey",
        fit: "Regular Fit",
        description: "A breathable cotton staple for premium casualwear and repeat branded apparel orders.",
        heroImage: "/images/kids-regular-fit-tshirt-red.jpg",
        thumbnailImage: "/images/kids-regular-fit-tshirt-red.jpg",
        colors: [
          { name: "Kids White", hex: "#f7f7f2", imagePath: "/images/kids-regular-fit-tshirt-white.jpg" },
          { name: "Kids Black", hex: "#111111", imagePath: "/images/kids-regular-fit-tshirt-black.jpg" },
          { name: "Kids Navy Blue", hex: "#20354d", imagePath: "/images/kids-regular-fit-tshirt-navy-blue.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        printingCompatibility: "Screen printing, embroidery, heat transfer, and direct-to-garment printing.",
        productDescription: "This regular fit cotton tee combines a soft hand feel with a crisp finish, making it ideal for everyday merchandise, staff uniforms, and promotional apparel.",
        pricing: [
          { min: 100, max: 999, price: 175 },
          { min: 1000, max: 4999, price: 173 },
          { min: 5000, price: 170 },
        ],
        categorySlug: "kids-regular-fit",
      },
      
      {
        slug: "kids-polycotton-180gsm",
        name: "Kids PolyCotton 180 GSM Round Neck T-Shirt",
        gsm: "180 GSM",
        fabric: "PolyCotton Blend",
        fit: "Regular Fit",
        description: "A versatile blend tee that offers resilience and comfort for larger production runs.",
        heroImage: "/images/kids-regular-fit-tshirt-red.jpg",
        thumbnailImage: "/images/kids-regular-fit-tshirt-red.jpg",
        colors: [
          { name: "Kids White", hex: "#f7f7f2", imagePath: "/images/kids-regular-fit-tshirt-white.jpg" },
          { name: "Kids Grey", hex: "#6b7280", imagePath: "/images/kids-regular-fit-tshirt-grey.jpg" },
          { name: "Kids Maroon", hex: "#6d2c2c", imagePath: "/images/kids-regular-fit-tshirt-maroon.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        printingCompatibility: "Screen printing, embroidery, and heat transfer are all well suited to this fabric.",
        productDescription: "The polycotton construction balances softness and durability, supporting consistent branding and repeat orders with a polished finish.",
        pricing: [
          { min: 100, max: 999, price: 99 },
          { min: 1000, max: 4999, price: 97 },
          { min: 5000, price: 95 },
        ],
        categorySlug: "kids-regular-fit",
      },
      {
        slug: "kids-polyester-90gsm",
        name: "Kids Polyester 90 GSM Round Neck T-Shirt",
        gsm: "90 GSM",
        fabric: "100% Polyester",
        fit: "Regular Fit",
        description: "A lightweight option suitable for high-volume custom merchandise and promotional kits.",
        heroImage: "/images/kids-regular-fit-tshirt-red.jpg",
        thumbnailImage: "/images/kids-regular-fit-tshirt-red.jpg",
        colors: [
          { name: "Kids White", hex: "#f7f7f2", imagePath: "/images/kids-regular-fit-tshirt-white.jpg" },
          { name: "Kids Red", hex: "#a52424", imagePath: "/images/kids-regular-fit-tshirt-red.jpg" },
          { name: "Kids Royal Blue", hex: "#1f3b64", imagePath: "/images/kids-regular-fit-tshirt-white.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        printingCompatibility: "Ideal for screen printing and heat transfer applications with crisp results.",
        productDescription: "This lightweight polyester tee is a practical choice for large-scale events, giveaways, and uniform programs where cost efficiency matters.",
        pricing: [
          { min: 100, max: 999, price: 49 },
          { min: 1000, max: 5000, price: 48 },
          { min: 5001, price: 47 },
        ],
        categorySlug: "kids-regular-fit",
      },
      {
        slug: "kids-polyester-140gsm",
        name: "Kids Polyester 140 GSM Round Neck T-Shirt",
        gsm: "140 GSM",
        fabric: "100% Polyester",
        fit: "Regular Fit",
        description: "A balanced polyester tee that offers better structure and durability for premium everyday wear.",
        heroImage: "/images/kids-regular-fit-tshirt-red.jpg",
        thumbnailImage: "/images/kids-regular-fit-tshirt-red.jpg",
        colors: [
          { name: "Kids Navy Blue", hex: "#20354d", imagePath: "/images/kids-regular-fit-tshirt-navy-blue.jpg" },
          { name: "Kids Black", hex: "#111111", imagePath: "/images/kids-regular-fit-tshirt-black.jpg" },
          { name: "Kids Orange", hex: "#c96a17", imagePath: "/images/kids-regular-fit-tshirt-orange.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        printingCompatibility: "Well suited to sublimation, screen printing, and heat transfer techniques.",
        productDescription: "This mid-weight polyester tee brings dependable structure and a clean finish for custom branding across teamwear and retail merchandise lines.",
        pricing: [
          { min: 100, max: 999, price: 65 },
          { min: 1000, max: 5000, price: 64 },
          { min: 5001, price: 63 },
        ],
        categorySlug: "kids-regular-fit",
      },
      {
        slug: "kids-polyester-110gsm",
        name: "Kids Polyester 110 GSM Round Neck T-Shirt",
        gsm: "110 GSM",
        fabric: "100% Polyester",
        fit: "Regular Fit",
        description: "A slightly heavier polyester tee designed for comfortable, durable everyday wear.",
        heroImage: "/images/kids-regular-fit-tshirt-red.jpg",
        thumbnailImage: "/images/kids-regular-fit-tshirt-red.jpg",
        colors: [
          { name: "Kids Navy Blue", hex: "#20354d", imagePath: "/images/kids-regular-fit-tshirt-navy-blue.jpg" },
          { name: "Kids Black", hex: "#111111", imagePath: "/images/kids-regular-fit-tshirt-black.jpg" },
          { name: "Kids Orange", hex: "#c96a17", imagePath: "/images/kids-regular-fit-tshirt-orange.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        printingCompatibility: "Well suited to sublimation, screen printing, and heat transfer techniques.",
        productDescription: "This fabric offers dependable structure with a clean finish, supporting custom branding across teamwear and retail merchandise lines.",
        pricing: [
          { min: 100, max: 999, price: 60 },
          { min: 1000, max: 5000, price: 59 },
          { min: 5001, price: 58 },
        ],
        categorySlug: "kids-regular-fit",
      },
      {
        slug: "kids-dri-fit-mars-200gsm",
        name: "Kids Dri Fit Mars 200 GSM Round Neck T-Shirt",
        gsm: "200 GSM",
        fabric: "Dri Fit Mars Polyester",
        fit: "Regular Fit",
        description: "A performance-led tee with moisture management and an elevated sportswear feel.",
        heroImage: "/images/kids-regular-fit-tshirt-red.jpg",
        thumbnailImage: "/images/kids-regular-fit-tshirt-red.jpg",
        colors: [
          { name: "Kids Yellow", hex: "#f2c94c", imagePath: "/images/kids-regular-fit-tshirt-yellow.jpg" },
          { name: "Kids Black", hex: "#111111", imagePath: "/images/kids-regular-fit-tshirt-black.jpg" },
          { name: "Kids White", hex: "#f7f7f2", imagePath: "/images/kids-regular-fit-tshirt-white.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        printingCompatibility: "Excellent for screen printing and heat transfer on performance fabric bases.",
        productDescription: "The Dri Fit Mars construction is designed for activewear and sports merch that needs comfort, breathability, and a modern finish.",
        pricing: [
          { min: 100, max: 999, price: 99 },
          { min: 1000, max: 5000, price: 97 },
          { min: 5001, price: 95 },
        ],
        categorySlug: "kids-regular-fit",
      },
      {
        slug: "kids-dot-knit-160gsm",
        name: "Kids Dot Knit 160 GSM Round Neck T-Shirt",
        gsm: "160 GSM",
        fabric: "Dot Knit Polyester",
        fit: "Regular Fit",
        description: "A soft knit tee with a premium texture suited to fashion and everyday branding pieces.",
        heroImage: "/images/kids-regular-fit-tshirt-red.jpg",
        thumbnailImage: "/images/kids-regular-fit-tshirt-red.jpg",
        colors: [
          { name: "Kids Purple", hex: "#6b3fa0", imagePath: "/images/kids-regular-fit-tshirt-purple.jpg" },
          { name: "Kids Grey", hex: "#6b7280", imagePath: "/images/kids-regular-fit-tshirt-grey.jpg" },
          { name: "Kids White", hex: "#f7f7f2", imagePath: "/images/kids-regular-fit-tshirt-white.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        printingCompatibility: "Supports embroidery and screen printing for elevated brand presentation.",
        productDescription: "This premium knit fabric offers subtle texture and a refined drape that lifts any custom merchandise collection.",
        pricing: [
          { min: 100, max: 999, price: 95 },
          { min: 1000, max: 5000, price: 93 },
          { min: 5001, price: 90 },
        ],
        categorySlug: "kids-regular-fit",
      },
    ],
  },
{
    id: "kids-polo",
    slug: "kids-polo",
    name: "Kids Polo T-Shirt",
    description: "Structured, comfortable polo t-shirts crafted for school uniforms, youth sports, junior clubs, and events.",
    heroImage: "/images/kids-polo-tshirt-red.jpg",
    variants: [
      {
        slug: "kids-cotton-220gsm",
        name: "Kids Cotton 220 GSM Polo Neck T-Shirt",
        gsm: "220 GSM",
        fabric: "100% Cotton-Airtex",
        fit: "Polo Fit",
        description: "A polished cotton polo designed for smart casual and premium branding needs.",
        heroImage: "/images/kids-polo-tshirt-red.jpg",
        thumbnailImage: "/images/kids-polo-tshirt-red.jpg",
        colors: [
          { name: "Kids White", hex: "#f5f5f2", imagePath: "/images/kids-polo-tshirt-white.jpg" },
          { name: "Kids Navy Blue", hex: "#22334d", imagePath: "/images/kids-polo-tshirt-navy-blue.jpg" },
          { name: "Kids Maroon", hex: "#6d2c2c", imagePath: "/images/kids-polo-tshirt-maroon.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 1000, price: 230 },
          { min: 1001, max: 5000, price: 227 },
          { min: 5001, price: 225 },
        ],
        printingCompatibility: "Embroidery, screen printing, and woven label application work beautifully on this knit.",
        productDescription: "The cotton polo combines a structured collar with a comfortable body, making it ideal for premium uniforms and merchandising collections.",
        categorySlug: "kids-polo",
      },
      {
        slug: "kids-cotton-240gsm",
        name: "Kids Cotton 240 GSM Polo Neck T-Shirt",
        gsm: "240 GSM",
        fabric: "100% Cotton-Airtex",
        fit: "Polo Fit",
        description: "A heavyweight polo with a premium hand feel and structured silhouette.",
        heroImage: "/images/kids-polo-tshirt-red.jpg",
        thumbnailImage: "/images/kids-polo-tshirt-red.jpg",
        colors: [
          { name: "Kids Maroon", hex: "#6d2c2c", imagePath: "/images/kids-polo-tshirt-maroon.jpg" },
          { name: "Kids Navy Blue", hex: "#22334d", imagePath: "/images/kids-polo-tshirt-navy-blue.jpg" },
          { name: "Kids White", hex: "#f5f5f2", imagePath: "/images/kids-polo-tshirt-white.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 1000, price: 290 },
          { min: 1001, max: 5000, price: 287 },
          { min: 5001, price: 285 },
        ],
        printingCompatibility: "Great for embroidery, subtle chest branding, and premium woven labels.",
        productDescription: "The heavier cotton weight offers durability and a refined drape, making it a premium choice for branded apparel lines and staff uniforms.",
        categorySlug: "kids-polo",
      },
      {
        slug: "kids-cotton-240gsm-tipping",
        name: "Kids Cotton 240 GSM Tipping Polo Neck T-Shirt",
        gsm: "240 GSM",
        fabric: "100% Cotton-Airtex",
        fit: "Polo Fit",
        description: "A premium tipping polo with a sharp collar and strong presentation quality.",
        heroImage: "/images/kids-polo-tshirt-red.jpg",
        thumbnailImage: "/images/kids-polo-tshirt-red.jpg",
        colors: [
          { name: "Kids Red", hex: "#a52424", imagePath: "/images/kids-polo-tshirt-red.jpg" },
          { name: "Kids Royal Blue", hex: "#1f3b64", imagePath: "/images/kids-polo-tshirt-white.jpg" },
          { name: "Kids White", hex: "#f5f5f2", imagePath: "/images/kids-polo-tshirt-white.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 1000, price: 295 },
          { min: 1001, max: 5000, price: 293 },
          { min: 5001, price: 290 },
        ],
        printingCompatibility: "Embroidery and premium chest branding options are ideal for this fabric.",
        productDescription: "Tipping details and a heavier gauge create a polished, professional look suited to fashion-led uniforms and merch drops.",
        categorySlug: "kids-polo",
      },
      {
        slug: "kids-cotton-220gsm-dual-tipping",
        name: "Kids Cotton 220 GSM Dual Tipping Polo Neck T-Shirt",
        gsm: "220 GSM",
        fabric: "100% Cotton-Airtex",
        fit: "Polo Fit",
        description: "A refined dual-tipping polo with a distinctive finish and premium presentation.",
        heroImage: "/images/kids-polo-tshirt-red.jpg",
        thumbnailImage: "/images/kids-polo-tshirt-red.jpg",
        colors: [
          { name: "Kids White", hex: "#f5f5f2", imagePath: "/images/kids-polo-tshirt-white.jpg" },
          { name: "Kids Navy Blue", hex: "#22334d", imagePath: "/images/kids-polo-tshirt-navy-blue.jpg" },
          { name: "Kids Maroon", hex: "#6d2c2c", imagePath: "/images/kids-polo-tshirt-maroon.jpg" },
          { name: "Kids Red", hex: "#a52424", imagePath: "/images/kids-polo-tshirt-red.jpg" },
          { name: "Kids Royal Blue", hex: "#1f3b64", imagePath: "/images/kids-polo-tshirt-royal-blue.jpg" },
          { name: "Kids Golden Yellow", hex: "#b88c12", imagePath: "/images/kids-polo-tshirt-yellow.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 1000, price: 235 },
          { min: 1001, max: 5000, price: 233 },
          { min: 5001, price: 230 },
        ],
        printingCompatibility: "Embroidery, screen printing, and premium branding methods work beautifully on this knit.",
        productDescription: "The dual-tipping detail adds a stylish edge to the classic polo silhouette, making it a standout choice for modern uniforms and branded apparel.",
        categorySlug: "kids-polo",
      },
      {
        slug: "kids-premium-cotton-240gsm",
        name: "Kids Premium Cotton 240 GSM Polo Neck T-Shirt",
        gsm: "240 GSM",
        fabric: "Premium Cotton Piqué",
        fit: "Polo Fit",
        description: "A luxury-weight polo created for elevated retail presentation and premium branding.",
        heroImage: "/images/kids-polo-tshirt-red.jpg",
        thumbnailImage: "/images/kids-polo-tshirt-red.jpg",
        colors: [
          { name: "Kids Brown", hex: "#6f4b2f", imagePath: "/images/kids-polo-tshirt-brown.jpg" },
          { name: "Kids Navy Blue", hex: "#22334d", imagePath: "/images/kids-polo-tshirt-navy-blue.jpg" },
          { name: "Kids Black", hex: "#111111", imagePath: "/images/kids-polo-tshirt-black.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 1000, price: 340 },
          { min: 1001, max: 5000, price: 337 },
          { min: 5001, price: 335 },
        ],
        printingCompatibility: "Ideal for embroidery, monograms, and premium chest panel branding.",
        productDescription: "Premium cotton construction and a tailored collar create a refined garment for high-end corporate and retail campaigns.",
        categorySlug: "kids-polo",
      },
      {
        slug: "kids-polycotton-220gsm",
        name: "Kids PolyCotton 220 GSM Polo Neck T-Shirt",
        gsm: "220 GSM",
        fabric: "PolyCotton Piqué",
        fit: "Polo Fit",
        description: "A durable polo fabric that combines comfort, structure, and excellent print performance.",
        heroImage: "/images/kids-polo-tshirt-red.jpg",
        thumbnailImage: "/images/kids-polo-tshirt-red.jpg",
        colors: [
          { name: "Kids Grey", hex: "#6b7280", imagePath: "/images/kids-polo-tshirt-grey.jpg" },
          { name: "Kids White", hex: "#f5f5f2", imagePath: "/images/kids-polo-tshirt-white.jpg" },
          { name: "Kids Black", hex: "#111111", imagePath: "/images/kids-polo-tshirt-black.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 1000, price: 199 },
          { min: 1001, max: 5000, price: 197 },
          { min: 5001, price: 195 },
        ],
        printingCompatibility: "Supports screen printing and heat transfer with reliable clarity and durability.",
        productDescription: "The polycotton construction offers a balanced blend of softness and resilience, making it a practical premium option for repeat orders.",
        categorySlug: "kids-polo",
      },
      {
        slug: "kids-polo-polyester-110gsm",
        name: "Kids Polyester 110 GSM Polo Neck T-Shirt",
        gsm: "110 GSM",
        fabric: "PP-Polyester",
        fit: "Polo Fit",
        description: "A lightweight polo knit for fast-moving promo programs and sportswear launches.",
        heroImage: "/images/kids-polo-tshirt-red.jpg",
        thumbnailImage: "/images/kids-polo-tshirt-red.jpg",
        colors: [
          { name: "Kids Orange", hex: "#c96a17", imagePath: "/images/kids-polo-tshirt-orange.jpg" },
          { name: "Kids White", hex: "#f5f5f2", imagePath: "/images/kids-polo-tshirt-white.jpg" },
          { name: "Kids Navy Blue", hex: "#22334d", imagePath: "/images/kids-polo-tshirt-navy-blue.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 1000, price: 89 },
          { min: 1001, max: 5000, price: 88 },
          { min: 5001, price: 87 },
        ],
        printingCompatibility: "Excellent for sublimation and heat transfer branding on a lightweight knit.",
        productDescription: "This polyester polo brings responsive performance and easy customization to large-scale merchandise orders.",
        categorySlug: "kids-polo",
      },
      {
        slug: "kids-polo-polyester-140gsm",
        name: "Kids Polyester 140 GSM Polo Neck T-Shirt",
        gsm: "140 GSM",
        fabric: "PP-Polyester",
        fit: "Polo Fit",
        description: "A balanced polyester polo that performs well for branded uniforms and event wear.",
        heroImage: "/images/kids-polo-tshirt-red.jpg",
        thumbnailImage: "/images/kids-polo-tshirt-red.jpg",
        colors: [
          { name: "Kids Yellow", hex: "#f2c94c", imagePath: "/images/kids-polo-tshirt-yellow.jpg" },
          { name: "Kids Black", hex: "#111111", imagePath: "/images/kids-polo-tshirt-black.jpg" },
          { name: "Kids White", hex: "#f5f5f2", imagePath: "/images/kids-polo-tshirt-white.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 1000, price: 99 },
          { min: 1001, max: 5000, price: 98 },
          { min: 5001, price: 97 },
        ],
        printingCompatibility: "Strong compatibility with screen print and heat transfer methods.",
        productDescription: "The heavier polyester weight offers strength and consistency, supporting high-volume programs that need dependable branding results.",
        categorySlug: "kids-polo",
      },
      {
        slug: "kids-polo-dri-fit-mars-200gsm",
        name: "Kids Dri Fit Mars 200 GSM Polo Neck T-Shirt",
        gsm: "200 GSM",
        fabric: "Dri Fit Mars Polyester",
        fit: "Polo Fit",
        description: "A performance polo with a polished finish and moisture-wicking comfort.",
        heroImage: "/images/kids-polo-tshirt-red.jpg",
        thumbnailImage: "/images/kids-polo-tshirt-red.jpg",
        colors: [
          { name: "Kids Purple", hex: "#6b3fa0", imagePath: "/images/kids-polo-tshirt-purple.jpg" },
          { name: "Kids White", hex: "#f5f5f2", imagePath: "/images/kids-polo-tshirt-white.jpg" },
          { name: "Kids Navy Blue", hex: "#22334d", imagePath: "/images/kids-polo-tshirt-navy-blue.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 1000, price: 199 },
          { min: 1001, max: 5000, price: 197 },
          { min: 5001, price: 195 },
        ],
        printingCompatibility: "Works well with screen print, heat transfer, and small logo embroidery.",
        productDescription: "This performance polo is ideal for active merchandising, club apparel, and contemporary promotional collections where function matters.",
        categorySlug: "kids-polo",
      },
      {
        slug: "kids-dot-knit-180gsm",
        name: "Kids Dot Knit 180 GSM Polo Neck T-Shirt",
        gsm: "180 GSM",
        fabric: "Dot Knit Polyester",
        fit: "Polo Fit",
        description: "A premium textured polo with standout visual quality and a soft hand feel.",
        heroImage: "/images/kids-polo-tshirt-red.jpg",
        thumbnailImage: "/images/kids-polo-tshirt-red.jpg",
        colors: [
          { name: "Kids Royal Blue", hex: "#1f3b64", imagePath: "/images/kids-polo-tshirt-white.jpg" },
          { name: "Kids White", hex: "#f5f5f2", imagePath: "/images/kids-polo-tshirt-white.jpg" },
          { name: "Kids Black", hex: "#111111", imagePath: "/images/kids-polo-tshirt-black.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 1000, price: 149 },
          { min: 1001, max: 5000, price: 147 },
          { min: 5001, price: 145 },
        ],
        printingCompatibility: "Embroidery and premium chest branding are especially suited to this textured knit.",
        productDescription: "The dot knit structure gives the polo a refined, elevated look that works for fashion-focused merchandise and premium events.",
        categorySlug: "kids-polo",
      },
      {
        slug: "kids-saleena-polo-160gsm",
        name: "Kids Saleena Polo 160 GSM Polo Neck T-Shirt",
        gsm: "160 GSM",
        fabric: "Saleena Knit Polyester",
        fit: "Polo Fit",
        description: "A lightweight textured polo designed for elevated casualwear and branded uniforms.",
        heroImage: "/images/kids-polo-tshirt-red.jpg",
        thumbnailImage: "/images/kids-polo-tshirt-red.jpg",
        colors: [
          { name: "Kids Grey", hex: "#6b7280", imagePath: "/images/kids-polo-tshirt-grey.jpg" },
          { name: "Kids White", hex: "#f5f5f2", imagePath: "/images/kids-polo-tshirt-white.jpg" },
          { name: "Kids Brown", hex: "#6f4b2f", imagePath: "/images/kids-polo-tshirt-brown.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 1000, price: 125 },
          { min: 1001, max: 5000, price: 123 },
          { min: 5001, price: 122 },
        ],
        printingCompatibility: "Great for embroidery and subtle screen print placements.",
        productDescription: "The saleena polo knit gives this polo excellent texture and a premium hand feel for modern corporate and retail merchandise.",
        categorySlug: "kids-polo",
      },
      {
        slug: "kids-honeycomb-160gsm-polo",
        name: "Kids Honeycomb 160 GSM Polo Neck T-Shirt",
        gsm: "160 GSM",
        fabric: "Honeycomb Knit Polyester",
        fit: "Polo Fit",
        description: "A lightweight honeycomb polo with subtle texture and premium branding appeal.",
        heroImage: "/images/kids-polo-tshirt-red.jpg",
        thumbnailImage: "/images/kids-polo-tshirt-red.jpg",
        colors: [
          { name: "Kids Grey", hex: "#6b7280", imagePath: "/images/kids-polo-tshirt-grey.jpg" },
          { name: "Kids White", hex: "#f5f5f2", imagePath: "/images/kids-polo-tshirt-white.jpg" },
          { name: "Kids Black", hex: "#111111", imagePath: "/images/kids-polo-tshirt-black.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 1000, price: 115 },
          { min: 1001, max: 5000, price: 114 },
          { min: 5001, price: 113 },
        ],
        printingCompatibility: "Ideal for embroidery, screen printing, and premium collar-branding applications.",
        productDescription: "The honeycomb polo knit gives a textured appearance and premium hand feel, perfect for modern corporate uniforms and promotional programs.",
        categorySlug: "kids-polo",
      },
    ],
  },
{
    id: "kids-hoodie",
    slug: "kids-hoodie",
    name: "Kids Hoodie",
    description: "Warm, soft and cozy fleece hoodies designed for kids winterwear, school clubs, sports teams, and junior streetwear.",
    heroImage: "/images/kids-hoodie-red.jpg",
    variants: [
      {
        slug: "kids-cotton-fleece-300gsm-hoodie-with-zip",
        name: "Kids Cotton Fleece 300 GSM Hoodie with full zip",
        gsm: "300 GSM",
        fabric: "100% Cotton Fleece",
        fit: "Regular Fit",
        description: "A premium cotton fleece hoodie with zip detailing for elevated branded outerwear collections.",
        heroImage: "/images/kids-hoodie-red.jpg",
        thumbnailImage: "/images/kids-hoodie-red.jpg",
        colors: [
          { name: "Kids White", hex: "#f5f5f2", imagePath: "/images/kids-hoodie-white.jpg" },
          { name: "Kids Black", hex: "#111111", imagePath: "/images/kids-hoodie-black.jpg" },
          { name: "Kids Navy Blue", hex: "#20354d", imagePath: "/images/kids-hoodie-navy-blue.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 1000, price: 549 },
          { min: 1001, max: 5000, price: 547 },
          { min: 5001, price: 545 },
        ],
        printingCompatibility: "Screen printing, embroidery, and heat transfer all work well on this durable fleece base.",
        embroideryCompatibility: "Excellent for chest logos and premium stitched branding.",
        productDescription: "The cotton fleece construction brings warmth, softness, and strong structure to branded hoodie collections and seasonal merch programs.",
        categorySlug: "kids-hoodie",
      },
      {
        slug: "kids-cotton-fleece-300gsm-hoodie-without-zip",
        name: "Kids Cotton Fleece 300 GSM Hoodie without zip",
        gsm: "300 GSM",
        fabric: "100% Cotton Fleece",
        fit: "Regular Fit",
        description: "A premium cotton fleece hoodie without zip for classic everyday branding and casualwear.",
        heroImage: "/images/kids-hoodie-red.jpg",
        thumbnailImage: "/images/kids-hoodie-red.jpg",
        colors: [
          { name: "Kids Grey", hex: "#6b7280", imagePath: "/images/kids-hoodie-grey.jpg" },
          { name: "Kids Maroon", hex: "#6d2c2c", imagePath: "/images/kids-hoodie-maroon.jpg" },
          { name: "Kids Royal Blue", hex: "#1f3b64", imagePath: "/images/kids-hoodie-white.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 1000, price: 499 },
          { min: 1001, max: 5000, price: 497 },
          { min: 5001, price: 496 },
        ],
        printingCompatibility: "A strong option for screen printing and transfer applications with reliable clarity.",
        embroideryCompatibility: "Supports clean embroidered branding with long-lasting durability.",
        productDescription: "The cotton fleece blend offers premium comfort and a polished appearance for repeat branding orders.",
        categorySlug: "kids-hoodie",
      },
      {
        slug: "kids-cotton-fleece-360gsm-hoodie-with-zip",
        name: "Kids Cotton Fleece 360 GSM Hoodie with full zip",
        gsm: "360 GSM",
        fabric: "100% Cotton Fleece",
        fit: "Regular Fit",
        description: "A heavyweight cotton fleece hoodie with zip detailing designed for premium outerwear presentation.",
        heroImage: "/images/kids-hoodie-red.jpg",
        thumbnailImage: "/images/kids-hoodie-red.jpg",
        colors: [
          { name: "Kids Brown", hex: "#6f4b2f", imagePath: "/images/kids-hoodie-brown.jpg" },
          { name: "Kids Orange", hex: "#c96a17", imagePath: "/images/kids-hoodie-orange.jpg" },
          { name: "Kids Purple", hex: "#6b3fa0", imagePath: "/images/kids-hoodie-purple.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        printingCompatibility: "Ideal for sublimation, screen printing, and lightweight branded detailing.",
        embroideryCompatibility: "Works beautifully for premium chest and sleeve embroidery.",
        productDescription: "The heavier cotton fleece weight gives this hoodie a luxurious hand feel and strong structure for elevated collections.",
        categorySlug: "kids-hoodie",
      },
      {
        slug: "kids-cotton-fleece-360gsm-hoodie-without-zip",
        name: "Kids Cotton Fleece 360 GSM Hoodie without zip",
        gsm: "360 GSM",
        fabric: "100% Cotton Fleece",
        fit: "Regular Fit",
        description: "A heavyweight cotton fleece hoodie without zip for premium comfort and versatile branding.",
        heroImage: "/images/kids-hoodie-red.jpg",
        thumbnailImage: "/images/kids-hoodie-red.jpg",
        colors: [
          { name: "Kids Red", hex: "#a52424", imagePath: "/images/kids-hoodie-red.jpg" },
          { name: "Kids Yellow", hex: "#f2c94c", imagePath: "/images/kids-hoodie-yellow.jpg" },
          { name: "Kids Golden Yellow", hex: "#c89b17", imagePath: "/images/kids-hoodie-yellow.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        printingCompatibility: "Great for screen printing and transfer work with a premium finish.",
        embroideryCompatibility: "Strong for clean embroidered logos and detailing.",
        productDescription: "This heavyweight hoodie provides premium warmth, structure, and a refined look for branded apparel lines.",
        categorySlug: "kids-hoodie",
      },
      {
        slug: "kids-polycotton-fleece-300gsm-hoodie-with-zip",
        name: "Kids PolyCotton Fleece 300 GSM Hoodie with full zip",
        gsm: "300 GSM",
        fabric: "PolyCotton Fleece",
        fit: "Regular Fit",
        description: "A resilient polycotton fleece hoodie with zip detailing for functional brand merchandise.",
        heroImage: "/images/kids-hoodie-red.jpg",
        thumbnailImage: "/images/kids-hoodie-red.jpg",
        colors: [
          { name: "Kids Maroon", hex: "#6d2c2c", imagePath: "/images/kids-hoodie-maroon.jpg" },
          { name: "Kids Navy Blue", hex: "#20354d", imagePath: "/images/kids-hoodie-navy-blue.jpg" },
          { name: "Kids Grey", hex: "#6b7280", imagePath: "/images/kids-hoodie-grey.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 1000, price: 399 },
          { min: 1001, max: 5000, price: 397 },
          { min: 5001, price: 395 },
        ],
        printingCompatibility: "Works well with screen printing and transfer applications.",
        embroideryCompatibility: "Supports durable stitched branding and logos.",
        productDescription: "The polycotton blend offers excellent durability and shape retention while keeping the hoodie comfortable and polished.",
        categorySlug: "kids-hoodie",
      },
      {
        slug: "kids-polycotton-fleece-300gsm-hoodie-without-zip",
        name: "Kids PolyCotton Fleece 300 GSM Hoodie without zip",
        gsm: "300 GSM",
        fabric: "PolyCotton Fleece",
        fit: "Regular Fit",
        description: "A durable polycotton fleece hoodie without zip for practical, premium custom apparel.",
        heroImage: "/images/kids-hoodie-red.jpg",
        thumbnailImage: "/images/kids-hoodie-red.jpg",
        colors: [
          { name: "Kids Royal Blue", hex: "#1f3b64", imagePath: "/images/kids-hoodie-white.jpg" },
          { name: "Kids Black", hex: "#111111", imagePath: "/images/kids-hoodie-black.jpg" },
          { name: "Kids White", hex: "#f5f5f2", imagePath: "/images/kids-hoodie-white.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 1000, price: 349 },
          { min: 1001, max: 5000, price: 347 },
          { min: 5001, price: 345 },
        ],
        printingCompatibility: "A strong option for screen printing and direct branding applications.",
        embroideryCompatibility: "Supports clean embroidered branding with long-lasting durability.",
        productDescription: "This polycotton hoodie offers shape retention, durability, and all-season comfort for repeat orders.",
        categorySlug: "kids-hoodie",
      },
      {
        slug: "kids-polycotton-fleece-340gsm-hoodie-with-zip",
        name: "Kids PolyCotton Fleece 340 GSM Hoodie with full zip",
        gsm: "340 GSM",
        fabric: "PolyCotton Fleece",
        fit: "Regular Fit",
        description: "A premium polycotton fleece hoodie with zip designed for branded outerwear.",
        heroImage: "/images/kids-hoodie-red.jpg",
        thumbnailImage: "/images/kids-hoodie-red.jpg",
        colors: [
          { name: "Kids Black", hex: "#111111", imagePath: "/images/kids-hoodie-black.jpg" },
          { name: "Kids Navy Blue", hex: "#20354d", imagePath: "/images/kids-hoodie-navy-blue.jpg" },
          { name: "Kids Grey", hex: "#6b7280", imagePath: "/images/kids-hoodie-grey.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 435 },
          { min: 1000, max: 5000, price: 433 },
          { min: 5001, price: 430 },
        ],
        printingCompatibility: "Works well with screen printing and transfer applications.",
        embroideryCompatibility: "Supports durable stitched branding and logos.",
        productDescription: "A 340 GSM polycotton hoodie offering premium weight and structure while remaining comfortable for everyday wear.",
        categorySlug: "kids-hoodie",
      },
      {
        slug: "kids-polycotton-fleece-340gsm-hoodie-without-zip",
        name: "Kids PolyCotton Fleece 340 GSM Hoodie without zip",
        gsm: "340 GSM",
        fabric: "PolyCotton Fleece",
        fit: "Regular Fit",
        description: "A premium polycotton fleece hoodie without zip for versatile, premium branded apparel.",
        heroImage: "/images/kids-hoodie-red.jpg",
        thumbnailImage: "/images/kids-hoodie-red.jpg",
        colors: [
          { name: "Kids Black", hex: "#111111", imagePath: "/images/kids-hoodie-black.jpg" },
          { name: "Kids Navy Blue", hex: "#20354d", imagePath: "/images/kids-hoodie-white.jpg" },
          { name: "Kids Grey", hex: "#6b7280", imagePath: "/images/kids-hoodie-grey.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 1000, price: 399 },
          { min: 1001, max: 5000, price: 397 },
          { min: 5001, price: 395 },
        ],
        printingCompatibility: "A strong option for screen printing and direct branding applications.",
        embroideryCompatibility: "Supports clean embroidered branding with long-lasting durability.",
        productDescription: "This 340 GSM polycotton hoodie balances premium weight with durability, ideal for repeat orders and branded collections.",
        categorySlug: "kids-hoodie",
      },
    ],
  },
{
    id: "kids-sweatshirt",
    slug: "kids-sweatshirt",
    name: "Kids Sweatshirt",
    description: "Classic crewneck fleece sweatshirts offering warmth, soft comfort, and durability for active kids and school uniforms.",
    heroImage: "/images/kids-sweatshirt-red.jpg",
    variants: [
      {
        slug: "kids-cotton-french-terry-240gsm-sweatshirt",
        name: "Kids Cotton French Terry 240 GSM Sweatshirt",
        gsm: "240 GSM",
        fabric: "100% Cotton French Terry",
        fit: "Regular Fit",
        description: "A soft cotton French Terry sweatshirt with premium comfort and everyday versatility.",
        heroImage: "/images/kids-sweatshirt-red.jpg",
        thumbnailImage: "/images/kids-sweatshirt-red.jpg",
        colors: [
          { name: "Kids White", hex: "#f5f5f2", imagePath: "/images/kids-sweatshirt-white.jpg" },
          { name: "Kids Black", hex: "#111111", imagePath: "/images/kids-sweatshirt-black.jpg" },
          { name: "Kids Navy Blue", hex: "#20354d", imagePath: "/images/kids-sweatshirt-navy-blue.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 430 },
          { min: 1000, max: 5000, price: 427 },
          { min: 5000, price: 425 },
        ],
        printingCompatibility: "Screen printing and embroidery are ideal for bold brand placement.",
        embroideryCompatibility: "Perfect for chest logos and sleeve detailing.",
        productDescription: "This regular-fit sweatshirt offers warmth, resilience, and a polished finish for premium merch programs.",
        categorySlug: "kids-sweatshirt",
      },
      {
        slug: "kids-cotton-fleece-280gsm-sweatshirt",
        name: "Kids Cotton Fleece 300 GSM Sweatshirt",
        gsm: "300 GSM",
        fabric: "100% Cotton Fleece",
        fit: "Regular Fit",
        description: "A premium cotton fleece sweatshirt with a comfortable hand feel and strong structure.",
        heroImage: "/images/kids-sweatshirt-red.jpg",
        thumbnailImage: "/images/kids-sweatshirt-red.jpg",
        colors: [
          { name: "Kids Grey", hex: "#6b7280", imagePath: "/images/kids-sweatshirt-grey.jpg" },
          { name: "Kids Maroon", hex: "#6d2c2c", imagePath: "/images/kids-sweatshirt-maroon.jpg" },
          { name: "Kids Royal Blue", hex: "#1f3b64", imagePath: "/images/kids-sweatshirt-white.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 449 },
          { min: 1000, max: 5000, price: 447 },
          { min: 5000, price: 445 },
        ],
        printingCompatibility: "Supports screen printing and heat transfer with reliable clarity.",
        embroideryCompatibility: "Strong for chest and sleeve embroidered branding.",
        productDescription: "The cotton fleece construction provides lasting shape retention and dependable comfort for repeat orders.",
        categorySlug: "kids-sweatshirt",
      },
      {
        slug: "kids-polycotton-french-terry-240gsm-sweatshirt",
        name: "Kids PolyCotton French Terry 240 GSM Sweatshirt",
        gsm: "240 GSM",
        fabric: "PolyCotton French Terry",
        fit: "Regular Fit",
        description: "A durable polycotton French Terry sweatshirt designed for everyday comfort and repeat merch programs.",
        heroImage: "/images/kids-sweatshirt-red.jpg",
        thumbnailImage: "/images/kids-sweatshirt-red.jpg",
        colors: [
          { name: "Kids White", hex: "#f5f5f2", imagePath: "/images/kids-sweatshirt-white.jpg" },
          { name: "Kids Black", hex: "#111111", imagePath: "/images/kids-sweatshirt-black.jpg" },
          { name: "Kids Navy Blue", hex: "#20354d", imagePath: "/images/kids-sweatshirt-navy-blue.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 249 },
          { min: 1000, max: 5000, price: 247 },
          { min: 5000, price: 245 },
        ],
        printingCompatibility: "Great for screen printing and embroidery on a durable everyday base.",
        embroideryCompatibility: "Supports clean logo placement and premium finishing details.",
        productDescription: "The polycotton French Terry blend balances softness, durability, and structure for high-volume apparel programs.",
        categorySlug: "kids-sweatshirt",
      },
      {
        slug: "kids-polycotton-fleece-300gsm-sweatshirt",
        name: "Kids PolyCotton Fleece 300 GSM Sweatshirt",
        gsm: "300 GSM",
        fabric: "PolyCotton Fleece",
        fit: "Regular Fit",
        description: "A resilient fleece sweatshirt offering warmth, durability, and polished presentation for custom branding.",
        heroImage: "/images/kids-sweatshirt-red.jpg",
        thumbnailImage: "/images/kids-sweatshirt-red.jpg",
        colors: [
          { name: "Kids White", hex: "#f5f5f2", imagePath: "/images/kids-sweatshirt-white.jpg" },
          { name: "Kids Black", hex: "#111111", imagePath: "/images/kids-sweatshirt-black.jpg" },
          { name: "Kids Navy Blue", hex: "#22334d", imagePath: "/images/kids-sweatshirt-navy-blue.jpg" },
          { name: "Kids Royal Blue", hex: "#1f3b64", imagePath: "/images/kids-sweatshirt-white.jpg" },
          { name: "Kids Maroon", hex: "#6d2c2c", imagePath: "/images/kids-sweatshirt-maroon.jpg" },
          { name: "Kids Orange", hex: "#c96a17", imagePath: "/images/kids-sweatshirt-orange.jpg" },
          { name: "Kids Red", hex: "#a52424", imagePath: "/images/kids-sweatshirt-red.jpg" },
          { name: "Kids Brown", hex: "#6f4b2f", imagePath: "/images/kids-sweatshirt-brown.jpg" },
          { name: "Kids Grey", hex: "#6b7280", imagePath: "/images/kids-sweatshirt-grey.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 299 },
          { min: 1000, max: 5000, price: 297 },
          { min: 5000, price: 295 },
        ],
        printingCompatibility: "Well suited to screen printing and transfer work on a structured fleece base.",
        embroideryCompatibility: "Strong for bold embroidered branding and sleeve detailing.",
        productDescription: "The polycotton fleece construction delivers premium warmth and repeat-wear durability for premium staff and merch collections.",
        categorySlug: "kids-sweatshirt",
      },
    ],
  }
];

export const catalogCategories: CatalogCategory[] = baseCatalogCategories.map((category) => ({
  ...category,
  description: enrichDescription(category.description),
  variants: (sortVariantsByFabricAndGsm(category.variants) ?? []).map((variant) => {
    const shouldKeep = category.slug === "joggers" || category.slug === "shorts" || category.slug.startsWith("kids-");
    const sizes = shouldKeep
      ? variant.sizes
      : variant.sizes.includes("3XL")
      ? variant.sizes
      : [...variant.sizes, "3XL"];

    return {
      ...variant,
      sizes,
      productDescription: generateProductDescription(variant, { name: category.name, fabric: variant.fabric, gsmRange: variant.gsm }),
      printingCompatibility: generatePrintingCompatibility(variant.fabric, variant.name),
      embroideryCompatibility: generateEmbroideryCompatibility(variant.fabric),
      colors: buildAvailableColors(variant.colors, variant.heroImage, {
        categorySlug: category.slug,
        productSlug: category.slug,
        productName: category.name,
        fabric: variant.fabric,
        gsmRange: variant.gsm,
        variantName: variant.name,
        variantSlug: variant.slug,
      }),
    };
  }),
}));

export function getCatalogCategoryBySlug(slug: string) {
  return catalogCategories.find((category) => category.slug === slug);
}

export function getCatalogCategorySlugByLegacyProductSlug(slug: string) {
  const mapping: Record<string, string> = {
    "regular-fit-t-shirts": "regular-fit",
    "polo-t-shirts": "polo",
    "oversized-t-shirts": "oversized",
    "kids-regular-fit-t-shirts": "kids-regular-fit",
    "kids-polo-t-shirts": "kids-polo",
    "kids-sweatshirts": "kids-sweatshirt",
    "kids-hoodies": "kids-hoodie",
  };

  return mapping[slug];
}

export function getCatalogVariantBySlug(categorySlug: string, variantSlug: string) {
  const category = getCatalogCategoryBySlug(categorySlug);
  const variant = category?.variants.find(
    (variant) =>
      variant.slug === variantSlug ||
      variant.slug === `kids-${variantSlug}` ||
      variant.slug === `polo-${variantSlug}` ||
      variant.slug === `kids-polo-${variantSlug}` ||
      variant.slug.replace(/^(kids-polo-|kids-|polo-)/, "") === variantSlug,
  );
  if (!variant) return variant;

  // Resolve pricing for catalog variants using authoritative product data
  // 1) prefer a matching product variant's pricing
  // 2) fall back to the product's pricing
  // 3) fall back to user-provided overrides (mapping below)
  try {
    const product = getProductByCategorySlug(categorySlug);
    let pricing: ProductPricingTier[] | undefined;
    let pricingSource: string | undefined;

    if (variant.pricing?.length) {
      pricing = variant.pricing;
    } else if (product?.variants) {
      const matched = product.variants.find((pv) => {
        const pvName = (pv.name ?? "").toLowerCase();
        const vName = (variant.name ?? "").toLowerCase();
        const pvGsm = (pv.gsmRange ?? "").toLowerCase();
        const vGsm = (variant.gsm ?? "").toLowerCase();

        if (pvName && vName && pvName.includes(vName.split(" ")[0])) return true;
        if (pvGsm && vGsm && pvGsm.includes(vGsm)) return true;
        if (pv.fabric && variant.fabric && pv.fabric.toLowerCase() === variant.fabric.toLowerCase()) return true;

        return false;
      });

      pricing = matched?.pricing;
    }

    if (!pricing && product) {
      pricing = product.pricing;
      pricingSource = "product pricing";
    }

    if (!pricing) {
      pricing = matchUserPricingForVariant(variant);
      pricingSource = "user override pricing";
    }

    return { ...variant, pricing, pricingSource };
  } catch {
    return variant;
  }
}

function matchUserPricingForVariant(variant: CatalogVariant): ProductPricingTier[] | undefined {
  const name = (variant.name ?? "").toLowerCase();
  const fabric = (variant.fabric ?? "").toLowerCase();
  const gsm = (variant.gsm ?? "").toLowerCase();

  // Helper to build tiers
  const t = (a: number, b: number | undefined, p: number) => (b ? { min: a, max: b, price: p } : { min: a, price: p });

  // Round Neck T-Shirts
  if (fabric.includes("premium") && gsm.includes("180")) {
    return [t(100, 999, 175), t(1000, 5000, 173), t(5001, undefined, 170)];
  }
  if (fabric.includes("polycotton") && gsm.includes("180")) {
    return [t(100, 999, 99), t(1000, 5000, 97), t(5001, undefined, 95)];
  }
  if (fabric.includes("polyester") && gsm.includes("90")) {
    return [t(100, 999, 49), t(1000, 5000, 48), t(5001, undefined, 47)];
  }
  if (fabric.includes("polyester") && gsm.includes("110")) {
    return [t(100, 999, 60), t(1000, 5000, 59), t(5001, undefined, 58)];
  }
  if (fabric.includes("polyester") && gsm.includes("140")) {
    return [t(100, 999, 65), t(1000, 5000, 64), t(5001, undefined, 63)];
  }

  // Polo T-Shirts
  if (name.includes("dri fit") && gsm.includes("180")) {
    return [t(100, 1000, 149), t(1001, 5000, 147), t(5001, undefined, 145)];
  }
  if (name.includes("honeycomb") || name.includes("honey")) {
    return [t(100, 1000, 115), t(1001, 5000, 114), t(5001, undefined, 113)];
  }
  if (name.includes("selena") || name.includes("saleena") || name.includes("selena")) {
    return [t(100, 1000, 125), t(1001, 5000, 123), t(5001, undefined, 122)];
  }
  if (fabric.includes("polycotton") && name.includes("polo")) {
    return [t(100, 1000, 199), t(1001, 5000, 197), t(5001, undefined, 195)];
  }
  if (fabric.includes("polyester") && name.includes("polo")) {
    return [t(100, 1000, 99), t(1001, 5000, 98), t(5001, undefined, 97)];
  }
  if (name.includes("dri fit mars") || name.includes("mars")) {
    return [t(100, 1000, 199), t(1001, 5000, 197), t(5001, undefined, 195)];
  }
  if (name.includes("cotton") && gsm.includes("220") && name.includes("dual")) {
    return [t(100, 1000, 235), t(1001, 5000, 233), t(5001, undefined, 230)];
  }
  if (name.includes("cotton") && gsm.includes("220") && name.includes("tipping") ) {
    return [t(100, 1000, 235), t(1001, 5000, 233), t(5001, undefined, 230)];
  }
  if (name.includes("cotton") && gsm.includes("220") && !name.includes("tipping") && !name.includes("dual")) {
    return [t(100, 1000, 230), t(1001, 5000, 227), t(5001, undefined, 225)];
  }
  if (name.includes("cotton") && gsm.includes("240") && name.includes("tipping")) {
    return [t(100, 1000, 295), t(1001, 5000, 293), t(5001, undefined, 290)];
  }
  if (name.includes("cotton") && gsm.includes("240") && name.includes("dual")) {
    return [t(100, 1000, 235), t(1001, 5000, 233), t(5001, undefined, 230)];
  }
  if (name.includes("premium cotton") && gsm.includes("240")) {
    return [t(100, 1000, 340), t(1001, 5000, 337), t(5001, undefined, 335)];
  }

  // Hoodies
  if (fabric.includes("polycotton") && name.includes("hoodie") && gsm.includes("300") && name.includes("without")) {
    return [t(100, 1000, 349), t(1001, 5000, 347), t(5001, undefined, 345)];
  }
  if (fabric.includes("polycotton") && name.includes("hoodie") && gsm.includes("300") && name.includes("with")) {
    return [t(100, 1000, 399), t(1001, 5000, 397), t(5001, undefined, 395)];
  }
  if (fabric.includes("cotton") && name.includes("hoodie") && gsm.includes("300") && name.includes("without")) {
    return [t(100, 1000, 499), t(1001, 5000, 497), t(5001, undefined, 496)];
  }
  if (fabric.includes("cotton") && name.includes("hoodie") && gsm.includes("300") && name.includes("with")) {
    return [t(100, 1000, 549), t(1001, 5000, 547), t(5001, undefined, 545)];
  }
  if (fabric.includes("polycotton") && name.includes("hoodie") && gsm.includes("340") && name.includes("without")) {
    return [t(100, 1000, 399), t(1001, 5000, 397), t(5001, undefined, 395)];
  }
  if (fabric.includes("polycotton") && name.includes("hoodie") && gsm.includes("340") && name.includes("with")) {
    return [t(100, 1000, 435), t(1001, 5000, 433), t(5001, undefined, 430)];
  }
  if (fabric.includes("cotton") && name.includes("hoodie") && gsm.includes("360") && name.includes("without")) {
    return [t(100, 1000, 690), t(1001, 5000, 688), t(5001, undefined, 685)];
  }
  if (fabric.includes("cotton") && name.includes("hoodie") && gsm.includes("360") && name.includes("with")) {
    return [t(100, 1000, 750), t(1001, 5000, 748), t(5001, undefined, 745)];
  }

  // Oversized
  if (name.includes("oversized") && gsm.includes("180")) {
    return [t(100, 999, 235), t(1000, 5000, 233), t(5001, undefined, 230)];
  }
  if (name.includes("oversized") && gsm.includes("220")) {
    return [t(100, 999, 235), t(1000, 5000, 233), t(5001, undefined, 230)];
  }
  if (name.includes("french terry") && name.includes("oversized")) {
    return [t(100, 999, 260), t(1000, 5000, 258), t(5001, undefined, 255)];
  }

  return undefined;
}

/**
 * Maps catalog category slugs to their corresponding product detail slug.
 * Catalog slugs (e.g. "regular-fit") differ from product slugs (e.g. "regular-fit-t-shirts").
 */
const CATALOG_TO_PRODUCT_SLUG: Record<string, string> = {
  "regular-fit": "regular-fit-t-shirts",
  "polo": "polo-t-shirts",
  "oversized": "oversized-t-shirts",
  "shorts": "shorts",
  "joggers": "joggers",
  "kids-regular-fit": "kids-regular-fit-t-shirts",
  "kids-polo": "kids-polo-t-shirts",
  "kids-sweatshirt": "kids-sweatshirts",
  "kids-hoodie": "kids-hoodies",
};

export function getProductByCategorySlug(categorySlug: string) {
  const productSlug = CATALOG_TO_PRODUCT_SLUG[categorySlug] ?? categorySlug;
  return productsBySlug.get(productSlug) ?? null;
}

/**
 * Returns the pricing tiers for the product that corresponds to a catalog category slug.
 */
export function getProductPricingByCategorySlug(categorySlug: string): ProductPricingTier[] {
  const productSlug = CATALOG_TO_PRODUCT_SLUG[categorySlug] ?? categorySlug;
  const pricing = productsBySlug.get(productSlug)?.pricing ?? [];
  if (pricing.length > 0) return pricing;

  return STANDARD_PRODUCT_PRICING;
}

const baseProducts: ProductDetail[] = [
  {
    slug: "oversized-t-shirts",
    name: "Oversized T-Shirts",
    category: "T-Shirts",
    tagline: "Statement silhouettes with premium comfort",
    moq: "100 Pieces",
    fabric: "BIO WASHED 100% Cotton",
    gsmRange: "220-280 GSM",
    description:
      "Crafted for modern streetwear and premium retail capsules, these oversized tees balance softness, durability, and effortless structure.",
    availableForBulk: true,
    premiumQuality: true,
    deliveryTimeline: "7-10 working days",
    heroImage: "/images/oversized-tshirt-orange.jpg",
    colors: [
      { name: "White", hex: "#f5f5f2", imagePath: "/images/oversized tshirt.jpg" },
      { name: "Black", hex: "#0f1115", imagePath: "/images/oversized tshirt.jpg" },
      { name: "Navy Blue", hex: "#20354d", imagePath: "/images/oversized tshirt.jpg" },
      { name: "Royal Blue", hex: "#1f3b64", imagePath: "/images/oversized tshirt.jpg" },
      { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/oversized tshirt.jpg" },
      { name: "Orange", hex: "#c96a17", imagePath: "/images/oversized tshirt.jpg" },
      { name: "Red", hex: "#a52424", imagePath: "/images/oversized tshirt.jpg" },
      { name: "Brown", hex: "#6f4b2f", imagePath: "/images/oversized tshirt.jpg" },
      { name: "Grey", hex: "#6b7280", imagePath: "/images/oversized tshirt.jpg" },
      { name: "Yellow", hex: "#f2c94c", imagePath: "/images/oversized tshirt.jpg" },
      { name: "Golden Yellow", hex: "#b88c12", imagePath: "/images/oversized tshirt.jpg" },
      { name: "Purple", hex: "#6b3fa0", imagePath: "/images/oversized tshirt.jpg" },
    ],
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    pricing: [
      { min: 100, max: 999, price: 105 },
      { min: 1000, max: 4999, price: 103 },
      { min: 5000, price: 100 },
    ],
    variants: [
      {
        id: "oversized-180-cotton",
        name: "180 GSM Cotton",
        gsmRange: "180 GSM",
        fabric: "S/Jersey",
        description: "A lightweight oversized tee for premium everyday wear and flexible bulk production.",
        heroImage: "/images/oversized-tshirt-white.jpg",
        thumbnailImage: "/images/oversized-tshirt-white.jpg",
        colors: [
          { name: "White", hex: "#f5f5f2", imagePath: "/images/oversized-tshirt-white.jpg" },
          { name: "Black", hex: "#0f1115", imagePath: "/images/oversized-tshirt-black.jpg" },
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/oversized-tshirt-navy-blue.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 102 },
          { min: 1000, max: 4999, price: 99 },
          { min: 5000, price: 96 },
        ],
      },
      {
        id: "cotton-180gsm-oversized",
        name: "180 GSM Cotton (Oversized)",
        gsmRange: "180 GSM",
        fabric: "S/Jersey",
        description: "A lightweight oversized round neck tee for casualwear and premium prints.",
        heroImage: "/images/oversized-tshirt-white.jpg",
        thumbnailImage: "/images/oversized-tshirt-white.jpg",
        colors: [
          { name: "White", hex: "#f5f5f2", imagePath: "/images/oversized-tshirt-white.jpg" },
          { name: "Black", hex: "#0f1115", imagePath: "/images/oversized-tshirt-black.jpg" },
          { name: "Royal Blue", hex: "#1f3b64", imagePath: "/images/oversized-tshirt-dark-blue.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 102 },
          { min: 1000, max: 4999, price: 99 },
          { min: 5000, price: 96 },
        ],
      },
      {
        id: "oversized-220-cotton",
        name: "220 GSM Cotton",
        gsmRange: "220 GSM",
        fabric: "S/Jersey",
        description: "A structured oversized fit designed for premium retail and modern streetwear capsules.",
        heroImage: "/images/oversized-tshirt-white.jpg",
        thumbnailImage: "/images/oversized-tshirt-white.jpg",
        colors: [
          { name: "White", hex: "#f5f5f2", imagePath: "/images/oversized-tshirt-white.jpg" },
          { name: "Black", hex: "#0f1115", imagePath: "/images/oversized-tshirt-black.jpg" },
          { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/oversized-tshirt-maroon.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 105 },
          { min: 1000, max: 4999, price: 103 },
          { min: 5000, price: 100 },
        ],
      },
      {
        id: "oversized-240-premium-cotton",
        name: "240 GSM Premium Cotton",
        gsmRange: "240 GSM",
        fabric: "Premium Cotton",
        description: "A heavyweight oversized option with enhanced drape, durability, and elevated finish quality.",
        heroImage: "/images/oversized-tshirt-white.jpg",
        thumbnailImage: "/images/oversized-tshirt-white.jpg",
        colors: [
          { name: "White", hex: "#f5f5f2", imagePath: "/images/oversized-tshirt-white.jpg" },
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/oversized-tshirt-navy-blue.jpg" },
          { name: "Brown", hex: "#6f4b2f", imagePath: "/images/oversized-tshirt-brown.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 112 },
          { min: 1000, max: 4999, price: 109 },
          { min: 5000, price: 106 },
        ],
      },
    ],
    features: [
      { title: "100% Cotton", description: "Soft, breathable and ideal for premium wear", icon: "Sprout" },
      { title: "Export Quality", description: "Finished to international apparel standards", icon: "ShieldCheck" },
      { title: "Bulk Manufacturing", description: "Reliable scale with consistent finishing", icon: "Factory" },
      { title: "Fast Dispatch", description: "Quick turnaround for urgent bulk orders", icon: "Truck" },
      { title: "Custom Branding", description: "Screen-printing, embroidery and labels available", icon: "BadgeCheck" },
      { title: "PAN India Delivery", description: "Efficient dispatch from our production hub", icon: "MapPinned" },
    ],
    relatedSlugs: ["regular-fit-t-shirts", "polo-t-shirts", "shorts", "joggers"],
  },
  {
    slug: "regular-fit-t-shirts",
    name: "Regular Fit T-Shirts",
    category: "T-Shirts",
    tagline: "Everyday essentials with a refined finish",
    moq: "100 Pieces",
    fabric: "BIO WASHED 100% Cotton",
    gsmRange: "180-200 GSM",
    description:
      "A polished base layer for uniforms, promotional apparel, and daily wear, with crisp construction and soft hand feel.",
    availableForBulk: true,
    premiumQuality: true,
    deliveryTimeline: "6-8 working days",
    heroImage: "/images/regular-fit-tshirt-red.jpg",
    colors: [
      { name: "White", hex: "#f7f7f2", imagePath: "/images/regular fit tshirt.jpg" },
      { name: "Black", hex: "#111111", imagePath: "/images/regular fit tshirt.jpg" },
      { name: "Navy Blue", hex: "#20354d", imagePath: "/images/regular fit tshirt.jpg" },
      { name: "Royal Blue", hex: "#1f3b64", imagePath: "/images/regular fit tshirt.jpg" },
      { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/regular fit tshirt.jpg" },
      { name: "Orange", hex: "#c96a17", imagePath: "/images/regular fit tshirt.jpg" },
      { name: "Red", hex: "#a52424", imagePath: "/images/regular fit tshirt.jpg" },
      { name: "Brown", hex: "#6f4b2f", imagePath: "/images/regular fit tshirt.jpg" },
      { name: "Grey", hex: "#6b7280", imagePath: "/images/regular fit tshirt.jpg" },
      { name: "Yellow", hex: "#f2c94c", imagePath: "/images/regular fit tshirt.jpg" },
      { name: "Golden Yellow", hex: "#b88c12", imagePath: "/images/regular fit tshirt.jpg" },
      { name: "Purple", hex: "#6b3fa0", imagePath: "/images/regular fit tshirt.jpg" },
    ],
    sizes: ["S", "M", "L", "XL", "2XL"],
    pricing: [
      { min: 100, max: 999, price: 98 },
      { min: 1000, max: 4999, price: 95 },
      { min: 5000, price: 92 },
    ],
    variants: [
      {
        id: "regular-180-cotton",
        name: "180 GSM Cotton",
        gsmRange: "180 GSM",
        fabric: "100% Cotton",
        description: "A soft everyday regular fit tee made for premium casualwear and repeat corporate orders.",
        heroImage: "/images/regular-fit-tshirt-white.jpg",
        thumbnailImage: "/images/regular-fit-tshirt-white.jpg",
        colors: [
          { name: "White", hex: "#f7f7f2", imagePath: "/images/regular-fit-tshirt-white.jpg" },
          { name: "Black", hex: "#111111", imagePath: "/images/regular-fit-tshirt-black.jpg" },
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/regular-fit-tshirt-navy-blue.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 92 },
          { min: 1000, max: 4999, price: 89 },
          { min: 5000, price: 86 },
        ],
      },
      {
        id: "regular-220-cotton",
        name: "220 GSM Cotton",
        gsmRange: "220 GSM",
        fabric: "100% Cotton",
        description: "A more substantial regular fit tee with premium structure and a clean retail finish.",
        heroImage: "/images/regular-fit-tshirt-white.jpg",
        thumbnailImage: "/images/regular-fit-tshirt-white.jpg",
        colors: [
          { name: "White", hex: "#f7f7f2", imagePath: "/images/regular-fit-tshirt-white.jpg" },
          { name: "Black", hex: "#111111", imagePath: "/images/regular-fit-tshirt-black.jpg" },
          { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/regular-fit-tshirt-maroon.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 98 },
          { min: 1000, max: 4999, price: 95 },
          { min: 5000, price: 92 },
        ],
      },
      {
        id: "regular-240-premium-cotton",
        name: "240 GSM Premium Cotton",
        gsmRange: "240 GSM",
        fabric: "Premium Cotton",
        description: "A premium heavyweight regular fit tee tailored for elevated merchandising and fashion collections.",
        heroImage: "/images/regular-fit-tshirt-white.jpg",
        thumbnailImage: "/images/regular-fit-tshirt-white.jpg",
        colors: [
          { name: "White", hex: "#f7f7f2", imagePath: "/images/regular-fit-tshirt-white.jpg" },
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/regular-fit-tshirt-navy-blue.jpg" },
          { name: "Brown", hex: "#6f4b2f", imagePath: "/images/regular-fit-tshirt-brown.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 106 },
          { min: 1000, max: 4999, price: 103 },
          { min: 5000, price: 100 },
        ],
      },
    ],
    features: [
      { title: "100% Cotton", description: "Comfort-first staple for daily use", icon: "Sprout" },
      { title: "Export Quality", description: "Clean seams and durable finishing", icon: "ShieldCheck" },
      { title: "Bulk Manufacturing", description: "Scaled production with consistency", icon: "Factory" },
      { title: "Fast Dispatch", description: "Rapid dispatch for repeat orders", icon: "Truck" },
      { title: "Custom Branding", description: "Screen-printing and embroidery options", icon: "BadgeCheck" },
      { title: "PAN India Delivery", description: "Nationwide shipping support", icon: "MapPinned" },
    ],
    relatedSlugs: ["oversized-t-shirts", "polo-t-shirts", "shorts", "joggers"],
  },
  {
    slug: "polo-t-shirts",
    name: "Polo T-Shirts",
    category: "Polos",
    tagline: "Elevated basics for premium uniforms and merchandising",
    moq: "100 Pieces",
    fabric: "Pique Cotton",
    gsmRange: "220-240 GSM",
    description:
      "A structured collar and refined knit make this polo ideal for hospitality, corporate gifting, and premium apparel lines.",
    availableForBulk: true,
    premiumQuality: true,
    deliveryTimeline: "8-12 working days",
    heroImage: "/images/polo-tshirt-maroon.jpg",
    colors: [
      { name: "White", hex: "#f5f5f2", imagePath: "/images/polo-tshirt-white.jpg" },
      { name: "Black", hex: "#111111", imagePath: "/images/polo-tshirt-black.jpg" },
      { name: "Navy Blue", hex: "#22334d", imagePath: "/images/polo-tshirt-navy-blue.jpg" },
      { name: "Royal Blue", hex: "#1f3b64", imagePath: "/images/polo-tshirt-dark-blue.jpg" },
      { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/polo-tshirt-maroon.jpg" },
      { name: "Orange", hex: "#c96a17", imagePath: "/images/polo-tshirt-orange.jpg" },
      { name: "Red", hex: "#a52424", imagePath: "/images/polo-tshirt-red.jpg" },
      { name: "Brown", hex: "#6f4b2f", imagePath: "/images/polo-tshirt-brown.jpg" },
      { name: "Grey", hex: "#6b7280", imagePath: "/images/polo-tshirt-grey.jpg" },
      { name: "Yellow", hex: "#f2c94c", imagePath: "/images/polo-tshirt-yellow.jpg" },
      { name: "Golden Yellow", hex: "#b88c12", imagePath: "/images/polo-tshirt-dark-yellow.jpg" },
      { name: "Purple", hex: "#6b3fa0", imagePath: "/images/polo-tshirt-purple.jpg" },
    ],
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    pricing: [
      { min: 100, max: 999, price: 112 },
      { min: 1000, max: 4999, price: 109 },
      { min: 5000, price: 106 },
    ],
    variants: [
      {
        id: "polo-140-cotton",
        name: "140 GSM Cotton",
        gsmRange: "140 GSM",
        fabric: "Cotton",
        description: "A lightweight polo crafted for premium casualwear and soft everyday branding.",
        heroImage: "/images/polo-tshirt-white.jpg",
        thumbnailImage: "/images/polo-tshirt-white.jpg",
        colors: [
          { name: "White", hex: "#f5f5f2", imagePath: "/images/polo-tshirt-white.jpg" },
          { name: "Black", hex: "#111111", imagePath: "/images/polo-tshirt-black.jpg" },
          { name: "Navy Blue", hex: "#22334d", imagePath: "/images/polo-tshirt-navy-blue.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
      },
      {
        id: "polo-220-pique-cotton",
        name: "220 GSM Pique Cotton",
        gsmRange: "220 GSM",
        fabric: "Pique Cotton",
        description: "A polished pique polo ideal for hospitality uniforms, corporate gifting, and premium merchandising.",
        heroImage: "/images/polo-tshirt-white.jpg",
        thumbnailImage: "/images/polo-tshirt-white.jpg",
        colors: [
          { name: "White", hex: "#f5f5f2", imagePath: "/images/polo-tshirt-white.jpg" },
          { name: "Royal Blue", hex: "#1f3b64", imagePath: "/images/polo-tshirt-dark-blue.jpg" },
          { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/polo-tshirt-maroon.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 112 },
          { min: 1000, max: 4999, price: 109 },
          { min: 5000, price: 106 },
        ],
      },
      {
        id: "polo-220-dual-tipping",
        name: "220 GSM Dual Tipping Polo",
        gsmRange: "220 GSM",
        fabric: "Cotton Dual Tipping",
        description: "A refined dual tipping polo with contrast collar and sleeve detail for premium teamwear and apparel branding.",
        heroImage: "/images/polo-tshirt-white.jpg",
        thumbnailImage: "/images/polo-tshirt-white.jpg",
        colors: [
          { name: "White", hex: "#f5f5f2", imagePath: "/images/polo-tshirt-white.jpg" },
          { name: "Black", hex: "#111111", imagePath: "/images/polo-tshirt-black.jpg" },
          { name: "Navy Blue", hex: "#22334d", imagePath: "/images/polo-tshirt-navy-blue.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 116 },
          { min: 1000, max: 4999, price: 113 },
          { min: 5000, price: 110 },
        ],
      },
      {
        id: "polo-240-pique-cotton",
        name: "240 GSM Pique Cotton",
        gsmRange: "240 GSM",
        fabric: "Pique Cotton",
        description: "A premium heavyweight pique polo with refined texture and elevated branding presentation.",
        heroImage: "/images/polo-tshirt-white.jpg",
        thumbnailImage: "/images/polo-tshirt-white.jpg",
        colors: [
          { name: "White", hex: "#f5f5f2", imagePath: "/images/polo-tshirt-white.jpg" },
          { name: "Navy Blue", hex: "#22334d", imagePath: "/images/polo-tshirt-navy-blue.jpg" },
          { name: "Black", hex: "#111111", imagePath: "/images/polo-tshirt-black.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 118 },
          { min: 1000, max: 4999, price: 115 },
          { min: 5000, price: 112 },
        ],
      },
      {
        id: "polo-240-tipping",
        name: "240 GSM Tipping Polo",
        gsmRange: "240 GSM",
        fabric: "Cotton Tipping",
        description: "A premium tipping polo boasting a crisp collar, refined knit, and polished silhouette.",
        heroImage: "/images/polo-tshirt-white.jpg",
        thumbnailImage: "/images/polo-tshirt-white.jpg",
        colors: [
          { name: "White", hex: "#f5f5f2", imagePath: "/images/polo-tshirt-white.jpg" },
          { name: "Royal Blue", hex: "#1f3b64", imagePath: "/images/polo-tshirt-dark-blue.jpg" },
          { name: "Red", hex: "#a52424", imagePath: "/images/polo-tshirt-red.jpg" },
        ],
        sizes: ["S", "M", "L", "XL", "2XL"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 126 },
          { min: 1000, max: 4999, price: 122 },
          { min: 5000, price: 118 },
        ],
      },
    ],
    features: [
      { title: "Pique Cotton", description: "Structured, breathable and luxurious", icon: "Sprout" },
      { title: "Export Quality", description: "Premium stitching and presentation", icon: "ShieldCheck" },
      { title: "Bulk Manufacturing", description: "Ideal for large reorders and seasons", icon: "Factory" },
      { title: "Fast Dispatch", description: "Reliable lead times for B2B clients", icon: "Truck" },
      { title: "Custom Branding", description: "Embroidery and monogram options", icon: "BadgeCheck" },
      { title: "PAN India Delivery", description: "Pan-India fulfilment support", icon: "MapPinned" },
    ],
    relatedSlugs: ["regular-fit-t-shirts", "shorts", "joggers", "polo-t-shirts"],
  },
  {
    slug: "shorts",
    name: "Shorts",
    category: "Activewear",
    tagline: "Lightweight comfort designed for warm-weather production",
    moq: "100 Pieces",
    fabric: "Cotton / Jersey",
    gsmRange: "180-220 GSM",
    description:
      "Versatile shorts with a premium finish for sportswear, uniforms, and promotional apparel collections.",
    availableForBulk: true,
    premiumQuality: true,
    deliveryTimeline: "6-8 working days",
    heroImage: "/images/shorts-navy-blue.jpeg",
    colors: [
      { name: "Bottle Green", hex: "#3f6b3f", imagePath: "/images/shorts-bottle-green.jpeg" },
      { name: "Black", hex: "#111111", imagePath: "/images/shorts-black.jpeg" },
      { name: "Air Force Blue", hex: "#5d8aa8", imagePath: "/images/shorts-air-force-blue.jpeg" },
      { name: "Navy Blue", hex: "#22334d", imagePath: "/images/shorts-navy-blue.jpeg" },
      { name: "Dark Grey", hex: "#4b5563", imagePath: "/images/shorts-dark-grey.jpeg" },
      { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/shorts-maroon.jpeg" },
      { name: "Olive", hex: "#6b6e2d", imagePath: "/images/shorts-olive.jpeg" },
    ],
    sizes: ["S", "M", "L", "XL", "2XL"],
    pricing: [
      { min: 100, max: 999, price: 86 },
      { min: 1000, max: 4999, price: 82 },
      { min: 5000, price: 78 },
    ],
    features: [
      { title: "Breathable Fabric", description: "Comfortable for daily wear and active use", icon: "Sprout" },
      { title: "Bulk Production", description: "Scalable manufacturing for seasonal campaigns", icon: "Factory" },
      { title: "Premium Finish", description: "Structured look with clean detailing", icon: "ShieldCheck" },
    ],
    relatedSlugs: ["joggers", "shorts", "regular-fit-t-shirts", "polo-t-shirts"],
  },
  {
    slug: "joggers",
    name: "Joggers",
    category: "Activewear",
    tagline: "Performance-ready comfort with a luxury finish",
    moq: "100 Pieces",
    fabric: "Cotton / Polyester",
    gsmRange: "240-280 GSM",
    description:
      "Tailored for sportswear, lounge apparel, and premium athleisure, these joggers combine softness with a polished silhouette.",
    availableForBulk: true,
    premiumQuality: true,
    deliveryTimeline: "8-10 working days",
    heroImage: "/images/joggers-white.jpeg",
    colors: [
      { name: "Bottle Green", hex: "#3f6b3f", imagePath: "/images/joggers-bottle-green.png" },
      { name: "Black", hex: "#111111", imagePath: "/images/joggers-black.png" },
      { name: "Air Force Blue", hex: "#5d8aa8", imagePath: "/images/joggers-air-force-blue.png" },
      { name: "Navy Blue", hex: "#22334d", imagePath: "/images/joggers-navy-blue.png" },
      { name: "Dark Grey", hex: "#4b5563", imagePath: "/images/joggers-dark-grey.jpeg" },
      { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/joggers-maroon.png" },
      { name: "Olive", hex: "#6b6e2d", imagePath: "/images/joggers-olive.png" },
    ],
    sizes: ["S", "M", "L", "XL", "2XL"],
    pricing: [
      { min: 100, max: 999, price: 102 },
      { min: 1000, max: 4999, price: 98 },
      { min: 5000, price: 95 },
    ],
    features: [
      { title: "Comfort Fit", description: "An easy, premium silhouette for all-day wear", icon: "Sprout" },
      { title: "Athleisure Ready", description: "Built for movement and style", icon: "Sparkles" },
      { title: "Bulk Friendly", description: "Reliable production for repeat orders", icon: "Factory" },
    ],
    relatedSlugs: ["shorts", "regular-fit-t-shirts", "polo-t-shirts", "corporate-wear"],
  },
  {
    slug: "corporate-wear",
    name: "Corporate Wear",
    category: "Corporate",
    tagline: "Professional apparel with a refined B2B finish",
    moq: "100 Pieces",
    fabric: "Cotton / Poly Blends",
    gsmRange: "180-220 GSM",
    description:
      "Elegant and durable apparel for staff uniforms, branded corporate programs, and premium office wear.",
    availableForBulk: true,
    premiumQuality: true,
    deliveryTimeline: "10-14 working days",
    heroImage: "/images/co-orporate-wear.jpg",
    colors: [],
    sizes: [],
    pricing: [],
    features: [
      { title: "Branding Ready", description: "Embroidery, screen print and logo placement", icon: "BadgeCheck" },
      { title: "Professional Finish", description: "Structured, polished and durable", icon: "ShieldCheck" },
      { title: "Bulk Support", description: "Ideal for corporate launches and staff programs", icon: "Factory" },
    ],
    relatedSlugs: ["uniforms", "custom-merchandise"],
    inquiryOnly: true,
  },
  {
    slug: "uniforms",
    name: "Uniforms",
    category: "Uniforms",
    tagline: "Reliable uniforms tailored for teams and operations",
    moq: "150 Pieces",
    fabric: "Cotton / Twill",
    gsmRange: "220-260 GSM",
    description:
      "Durable, clean and scalable uniforms for hospitality, retail, logistics and team-based operations.",
    availableForBulk: true,
    premiumQuality: true,
    deliveryTimeline: "10-14 working days",
    heroImage: "/images/uniformss.jpg",
    colors: [],
    sizes: [],
    pricing: [],
    features: [
      { title: "Operational Ready", description: "Built for repeat use and consistent presentation", icon: "Factory" },
      { title: "Custom Branding", description: "Logo placement and embroidered details", icon: "BadgeCheck" },
      { title: "Premium Durability", description: "Long-lasting construction for daily operations", icon: "ShieldCheck" },
    ],
    relatedSlugs: ["corporate-wear", "custom-merchandise"],
    inquiryOnly: true,
  },
  {
    slug: "custom-merchandise",
    name: "Custom Merchandise",
    category: "Merchandise",
    tagline: "Branded apparel made for campaigns and gifting",
    moq: "100 Pieces",
    fabric: "Custom Fabric Options",
    gsmRange: "Varies by Product",
    description:
      "Flexible custom merchandise solutions for launches, giveaways, employee gifting, and premium event wear.",
    availableForBulk: true,
    premiumQuality: true,
    deliveryTimeline: "12-16 working days",
    heroImage: "/images/custom merchandise.jpg",
    colors: [],
    sizes: [],
    pricing: [],
    features: [
      { title: "Fully Custom", description: "Tailored to your campaign, brand and audience", icon: "BadgeCheck" },
      { title: "Premium Finish", description: "Polished presentation for gifting and events", icon: "Sparkles" },
      { title: "Flexible MOQ", description: "Support for smaller launches and large campaigns", icon: "Factory" },
    ],
    relatedSlugs: ["corporate-wear", "uniforms"],
    inquiryOnly: true,
  },
  {
    slug: "kids-regular-fit-t-shirts",
    name: "Kids Regular Fit T-Shirts",
    category: "Kids T-Shirts",
    tagline: "Comfortable, durable everyday essentials for kids",
    moq: "100 Pieces",
    fabric: "100% Cotton / Poly Blends",
    gsmRange: "180-240 GSM",
    description:
      "Crafted specifically for active kids, schoolwear, and junior brand merchandising with soft bio-washed comfort and durable stitching.",
    availableForBulk: true,
    premiumQuality: true,
    deliveryTimeline: "7-10 working days",
    heroImage: "/images/kids-regular-fit-tshirt-red.jpg",
    colors: [
      { name: "White", hex: "#f7f7f2", imagePath: "/images/kids-regular-fit-tshirt-white.jpg" },
      { name: "Black", hex: "#111111", imagePath: "/images/kids-regular-fit-tshirt-black.jpg" },
      { name: "Navy Blue", hex: "#20354d", imagePath: "/images/kids-regular-fit-tshirt-navy-blue.jpg" },
      { name: "Royal Blue", hex: "#1f3b64", imagePath: "/images/kids-regular-fit-tshirt-royal-blue.jpg" },
      { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/kids-regular-fit-tshirt-maroon.jpg" },
      { name: "Orange", hex: "#c96a17", imagePath: "/images/kids-regular-fit-tshirt-orange.jpg" },
      { name: "Red", hex: "#a52424", imagePath: "/images/kids-regular-fit-tshirt-red.jpg" },
      { name: "Brown", hex: "#6f4b2f", imagePath: "/images/kids-regular-fit-tshirt-brown.jpg" },
      { name: "Grey", hex: "#6b7280", imagePath: "/images/kids-regular-fit-tshirt-grey.jpg" },
      { name: "Yellow", hex: "#f2c94c", imagePath: "/images/kids-regular-fit-tshirt-yellow.jpg" },
      { name: "Golden Yellow", hex: "#b88c12", imagePath: "/images/kids-regular-fit-tshirt-dark-yellow.jpg" },
      { name: "Purple", hex: "#6b3fa0", imagePath: "/images/kids-regular-fit-tshirt-purple.jpg" },
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
    pricing: [
      { min: 100, max: 999, price: 92 },
      { min: 1000, max: 4999, price: 89 },
      { min: 5000, price: 86 },
    ],
    variants: [
      {
        id: "kids-regular-180-cotton",
        name: "Kids 180 GSM Cotton Round Neck",
        gsmRange: "180 GSM",
        fabric: "100% Cotton",
        description: "Soft bio-washed single jersey tee designed for daily comfort and vibrant kids graphics.",
        heroImage: "/images/kids-regular-fit-tshirt-red.jpg",
        thumbnailImage: "/images/kids-regular-fit-tshirt-red.jpg",
        colors: [
          { name: "White", hex: "#f7f7f2", imagePath: "/images/kids-regular-fit-tshirt-white.jpg" },
          { name: "Black", hex: "#111111", imagePath: "/images/kids-regular-fit-tshirt-black.jpg" },
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/kids-regular-fit-tshirt-navy-blue.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 92 },
          { min: 1000, max: 4999, price: 89 },
          { min: 5000, price: 86 },
        ],
      },
    ],
    features: [
      { title: "Kid-Friendly Cotton", description: "Ultra-soft bio-washed fabric for sensitive skin", icon: "Sprout" },
      { title: "Durable Seams", description: "Reinforced double-needle stitching for active play", icon: "ShieldCheck" },
      { title: "Bulk Manufacturing", description: "Factory direct supply with high quality control", icon: "Factory" },
      { title: "Custom Branding", description: "Non-toxic screen printing and DTF options", icon: "BadgeCheck" },
    ],
    relatedSlugs: ["kids-polo-t-shirts", "kids-sweatshirts", "kids-hoodies"],
  },
  {
    slug: "kids-polo-t-shirts",
    name: "Kids Polo T-Shirts",
    category: "Kids Polos",
    tagline: "Smart casual polos tailored for school uniforms and youth academies",
    moq: "100 Pieces",
    fabric: "Pique Cotton / PolyCotton",
    gsmRange: "220-240 GSM",
    description:
      "Structured collar and gentle breathable knit tailored for junior school uniforms, sports academies, and events.",
    availableForBulk: true,
    premiumQuality: true,
    deliveryTimeline: "8-12 working days",
    heroImage: "/images/kids-polo-tshirt-red.jpg",
    colors: [
      { name: "White", hex: "#f7f7f2", imagePath: "/images/kids-polo-tshirt-white.jpg" },
      { name: "Black", hex: "#111111", imagePath: "/images/kids-polo-tshirt-black.jpg" },
      { name: "Navy Blue", hex: "#20354d", imagePath: "/images/kids-polo-tshirt-navy-blue.jpg" },
      { name: "Royal Blue", hex: "#1f3b64", imagePath: "/images/kids-polo-tshirt-royal-blue.jpg" },
      { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/kids-polo-tshirt-maroon.jpg" },
      { name: "Orange", hex: "#c96a17", imagePath: "/images/kids-polo-tshirt-orange.jpg" },
      { name: "Red", hex: "#a52424", imagePath: "/images/kids-polo-tshirt-red.jpg" },
      { name: "Brown", hex: "#6f4b2f", imagePath: "/images/kids-polo-tshirt-brown.jpg" },
      { name: "Grey", hex: "#6b7280", imagePath: "/images/kids-polo-tshirt-grey.jpg" },
      { name: "Yellow", hex: "#f2c94c", imagePath: "/images/kids-polo-tshirt-yellow.jpg" },
      { name: "Golden Yellow", hex: "#b88c12", imagePath: "/images/kids-polo-tshirt-dark-yellow.jpg" },
      { name: "Purple", hex: "#6b3fa0", imagePath: "/images/kids-polo-tshirt-purple.jpg" },
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
    pricing: [
      { min: 100, max: 999, price: 112 },
      { min: 1000, max: 4999, price: 109 },
      { min: 5000, price: 106 },
    ],
    variants: [
      {
        id: "kids-polo-220-cotton",
        name: "Kids 220 GSM Cotton Polo",
        gsmRange: "220 GSM",
        fabric: "100% Cotton Pique",
        description: "Classic honeycomb pique knit with durable flat-knit collar and cuffs for junior uniforms.",
        heroImage: "/images/kids-polo-tshirt-red.jpg",
        thumbnailImage: "/images/kids-polo-tshirt-red.jpg",
        colors: [
          { name: "White", hex: "#f7f7f2", imagePath: "/images/kids-polo-tshirt-white.jpg" },
          { name: "Black", hex: "#111111", imagePath: "/images/kids-polo-tshirt-black.jpg" },
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/kids-polo-tshirt-navy-blue.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 112 },
          { min: 1000, max: 4999, price: 109 },
          { min: 5000, price: 106 },
        ],
      },
    ],
    features: [
      { title: "Structured Collar", description: "Anti-curl flat knit collar for smart uniform presentation", icon: "ShieldCheck" },
      { title: "Breathable Pique", description: "Airflow knit keeping kids cool throughout the day", icon: "Sprout" },
      { title: "Colorfast Dyeing", description: "Withstands repeated machine washing and sunlight", icon: "BadgeCheck" },
    ],
    relatedSlugs: ["kids-regular-fit-t-shirts", "kids-sweatshirts", "kids-hoodies"],
  },
  {
    slug: "kids-sweatshirts",
    name: "Kids Sweatshirts",
    category: "Kids Sweatshirts",
    tagline: "Cozy crewnecks built for youth comfort and winter warmth",
    moq: "100 Pieces",
    fabric: "100% Cotton French Terry / Fleece",
    gsmRange: "240-300 GSM",
    description:
      "Snug, breathable winterwear essentials for school clubs, junior teams, and everyday youth lifestyle.",
    availableForBulk: true,
    premiumQuality: true,
    deliveryTimeline: "8-12 working days",
    heroImage: "/images/kids-sweatshirt-red.jpg",
    colors: [
      { name: "White", hex: "#f7f7f2", imagePath: "/images/kids-sweatshirt-white.jpg" },
      { name: "Black", hex: "#111111", imagePath: "/images/kids-sweatshirt-black.jpg" },
      { name: "Navy Blue", hex: "#20354d", imagePath: "/images/kids-sweatshirt-navy-blue.jpg" },
      { name: "Royal Blue", hex: "#1f3b64", imagePath: "/images/kids-sweatshirt-royal-blue.jpg" },
      { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/kids-sweatshirt-maroon.jpg" },
      { name: "Orange", hex: "#c96a17", imagePath: "/images/kids-sweatshirt-orange.jpg" },
      { name: "Red", hex: "#a52424", imagePath: "/images/kids-sweatshirt-red.jpg" },
      { name: "Brown", hex: "#6f4b2f", imagePath: "/images/kids-sweatshirt-brown.jpg" },
      { name: "Grey", hex: "#6b7280", imagePath: "/images/kids-sweatshirt-grey.jpg" },
      { name: "Yellow", hex: "#f2c94c", imagePath: "/images/kids-sweatshirt-yellow.jpg" },
      { name: "Golden Yellow", hex: "#b88c12", imagePath: "/images/kids-sweatshirt-dark-yellow.jpg" },
      { name: "Purple", hex: "#6b3fa0", imagePath: "/images/kids-sweatshirt-purple.jpg" },
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
    pricing: [
      { min: 100, max: 999, price: 195 },
      { min: 1000, max: 4999, price: 190 },
      { min: 5000, price: 185 },
    ],
    variants: [
      {
        id: "kids-sweatshirt-240-french-terry",
        name: "Kids 240 GSM Cotton French Terry Sweatshirt",
        gsmRange: "240 GSM",
        fabric: "100% Cotton French Terry",
        description: "Soft unbrushed loop knit providing gentle thermal warmth for active kids.",
        heroImage: "/images/kids-sweatshirt-red.jpg",
        thumbnailImage: "/images/kids-sweatshirt-red.jpg",
        colors: [
          { name: "White", hex: "#f7f7f2", imagePath: "/images/kids-sweatshirt-white.jpg" },
          { name: "Black", hex: "#111111", imagePath: "/images/kids-sweatshirt-black.jpg" },
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/kids-sweatshirt-navy-blue.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 195 },
          { min: 1000, max: 4999, price: 190 },
          { min: 5000, price: 185 },
        ],
      },
    ],
    features: [
      { title: "Soft Interior", description: "Gentle loop back knit that won't irritate children's skin", icon: "Sprout" },
      { title: "Shape Retention", description: "Spandex-ribbed cuffs and waistband that bounce back", icon: "ShieldCheck" },
      { title: "Embroidered Details", description: "Ideal surface for school and club crest embroidery", icon: "BadgeCheck" },
    ],
    relatedSlugs: ["kids-regular-fit-t-shirts", "kids-polo-t-shirts", "kids-hoodies"],
  },
  {
    slug: "kids-hoodies",
    name: "Kids Hoodies",
    category: "Kids Hoodies",
    tagline: "Premium fleece hoodies tailored for junior style and comfort",
    moq: "100 Pieces",
    fabric: "100% Cotton Fleece / PolyCotton",
    gsmRange: "300-360 GSM",
    description:
      "Soft brushed fleece hoodies with double-layered hoods and durable ribbed hems, engineered for kids warmth and comfort.",
    availableForBulk: true,
    premiumQuality: true,
    deliveryTimeline: "8-12 working days",
    heroImage: "/images/kids-hoodie-red.jpg",
    colors: [
      { name: "White", hex: "#f7f7f2", imagePath: "/images/kids-hoodie-white.jpg" },
      { name: "Black", hex: "#111111", imagePath: "/images/kids-hoodie-black.jpg" },
      { name: "Navy Blue", hex: "#20354d", imagePath: "/images/kids-hoodie-navy-blue.jpg" },
      { name: "Royal Blue", hex: "#1f3b64", imagePath: "/images/kids-hoodie-royal-blue.jpg" },
      { name: "Maroon", hex: "#6d2c2c", imagePath: "/images/kids-hoodie-maroon.jpg" },
      { name: "Orange", hex: "#c96a17", imagePath: "/images/kids-hoodie-orange.jpg" },
      { name: "Red", hex: "#a52424", imagePath: "/images/kids-hoodie-red.jpg" },
      { name: "Brown", hex: "#6f4b2f", imagePath: "/images/kids-hoodie-brown.jpg" },
      { name: "Grey", hex: "#6b7280", imagePath: "/images/kids-hoodie-grey.jpg" },
      { name: "Yellow", hex: "#f2c94c", imagePath: "/images/kids-hoodie-yellow.jpg" },
      { name: "Golden Yellow", hex: "#b88c12", imagePath: "/images/kids-hoodie-dark-yellow.jpg" },
      { name: "Purple", hex: "#6b3fa0", imagePath: "/images/kids-hoodie-purple.jpg" },
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
    pricing: [
      { min: 100, max: 999, price: 235 },
      { min: 1000, max: 4999, price: 230 },
      { min: 5000, price: 225 },
    ],
    variants: [
      {
        id: "kids-hoodie-300-cotton-fleece",
        name: "Kids 300 GSM Cotton Fleece Hoodie",
        gsmRange: "300 GSM",
        fabric: "100% Cotton Fleece",
        description: "Heavyweight brushed fleece hoodie with double lined hood and kangaroo pocket.",
        heroImage: "/images/kids-hoodie-red.jpg",
        thumbnailImage: "/images/kids-hoodie-red.jpg",
        colors: [
          { name: "White", hex: "#f7f7f2", imagePath: "/images/kids-hoodie-white.jpg" },
          { name: "Black", hex: "#111111", imagePath: "/images/kids-hoodie-black.jpg" },
          { name: "Navy Blue", hex: "#20354d", imagePath: "/images/kids-hoodie-navy-blue.jpg" },
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y", "14-15Y"],
        moq: "100 Pieces",
        pricing: [
          { min: 100, max: 999, price: 235 },
          { min: 1000, max: 4999, price: 230 },
          { min: 5000, price: 225 },
        ],
      },
    ],
    features: [
      { title: "Child-Safe Hood", description: "Cordless design for safe everyday play and activity", icon: "ShieldCheck" },
      { title: "Warm Brushed Fleece", description: "Plush interior provides superior insulation in cool weather", icon: "Sprout" },
      { title: "Roomy Pouch Pocket", description: "Double-stitched kangaroo pocket for warm hands", icon: "Sparkles" },
    ],
    relatedSlugs: ["kids-regular-fit-t-shirts", "kids-polo-t-shirts", "kids-sweatshirts"],
  },

];

export const products: ProductDetail[] = baseProducts.map((product) => {
  const enrichedProduct = {
    ...product,
    description: enrichDescription(product.description),
    variants: product.variants?.map((variant) => ({
      ...variant,
      description: enrichDescription(variant.description),
      printingCompatibility: generatePrintingCompatibility(variant.fabric, variant.name),
      embroideryCompatibility: generateEmbroideryCompatibility(variant.fabric),
      productDescription: generateProductDescription(variant, product),
    })),
  };

  const sortedVariants = sortVariantsByFabricAndGsm(enrichedProduct.variants);

  if (!product.colors.length) {
    return {
      ...enrichedProduct,
      variants: sortedVariants,
    };
  }

  return {
    ...enrichedProduct,
    colors: buildAvailableColors(product.colors, product.colors[0]?.imagePath ?? product.heroImage, {
      categorySlug: product.slug,
      productSlug: product.slug,
      productName: product.name,
      fabric: product.fabric,
      gsmRange: product.gsmRange,
    }),
    variants: sortedVariants?.map((variant) => ({
      ...variant,
      colors: buildAvailableColors(variant.colors ?? [], variant.heroImage ?? product.heroImage, {
        categorySlug: product.slug,
        productSlug: product.slug,
        productName: product.name,
        fabric: variant.fabric,
        gsmRange: variant.gsmRange,
        variantName: variant.name,
        variantSlug: variant.id,
      }),
    })),
  };
});

export const productsBySlug = new Map(products.map((product) => [product.slug, product]));

export function getProductBySlug(slug: string) {
  return productsBySlug.get(slug) ?? null;
}

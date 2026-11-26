import { catalogueCategories, shopContent, type CatalogueCategory } from "@/data/catalogue";

export const SITE_URL = "https://www.irramdurgtexttiles.com";

export const SEO_DEFAULTS = {
  siteName: "IR RAMDURG ",
  businessName: "IR RAMDURG TEXTTILES",
  location: "Mudhol, Karnataka, India",
  phone: "+91-9480534642",
  email: "",
  instagram: "https://www.instagram.com/irramdurg/",
  facebook: "",
  address: {
    streetAddress: "M G Road",
    addressLocality: "Mudhol",
    addressRegion: "Karnataka",
    postalCode: "587313",
    addressCountry: "IN",
  },
  geo: {
    latitude: 16.3335068,
    longitude: 75.2806827,
  },
  openingHours: "Mo-Su 09:30-21:30",
  priceRange: "₹₹",
};

export function getCategorySEO(category: CatalogueCategory) {
  const categorySlug = category.id;
  const categoryName = category.name;
  const collections = category.collections?.map(c => c.name).join(", ") || "";

  const titles: Record<string, string> = {
    "sarees": "Sarees in Mudhol | IR RAMDURG ",
    "mens-wear": "Men's Wear in Mudhol | IR RAMDURG ",
    "womens-wear": "Women's Wear in Mudhol | IR RAMDURG ",
    "kids-wear": "Kids Wear in Mudhol | IR RAMDURG ",
    "shirting-suiting": "Shirting & Suiting in Mudhol | IR RAMDURG ",
  };

  const descriptions: Record<string, string> = {
    "sarees": "Explore premium saree collections at IR RAMDURG , Mudhol. Discover traditional silk, cotton, and designer sarees for weddings and occasions.",
    "mens-wear": "Shop men's traditional and casual wear at IR RAMDURG , Mudhol. Kurtas, sherwanis, shirts, trousers and ethnic wear for every occasion.",
    "womens-wear": "Women's ethnic and contemporary wear at IR RAMDURG , Mudhol. Salwar suits, anarkalis, palazzo sets, lehengas and kurtis.",
    "kids-wear": "Kids traditional and party wear at IR RAMDURG , Mudhol. Boys' and girls' ethnic collections including kurtas, frocks, sherwanis and lehengas.",
    "shirting-suiting": "Premium shirting and suiting fabrics at IR RAMDURG , Mudhol. Cotton, linen, wool blends and formal suit materials for tailoring.",
  };

  const h1Headings: Record<string, string> = {
    "sarees": "Sarees Collection",
    "mens-wear": "Men's Wear Collection",
    "womens-wear": "Women's Wear Collection",
    "kids-wear": "Kids Wear Collection",
    "shirting-suiting": "Shirting & Suiting Collection",
  };

  const introTexts: Record<string, string> = {
    "sarees": `IR RAMDURG  presents an exquisite range of sarees in Mudhol, Karnataka. Our collection includes ${collections} sourced from traditional weaving centers across India. Whether you're looking for a bridal Kanchipuram silk, a festive Banarasi, or an elegant cotton silk for daily wear, our 50+ years of expertise ensures you find the perfect drape.`,
    "mens-wear": `Discover premium men's wear at IR RAMDURG , Mudhol. Our collection features ${collections} crafted from quality fabrics. From traditional kurtas and sherwanis for weddings to formal shirts and trousers for professional wear, we offer styles that blend tradition with contemporary comfort.`,
    "womens-wear": `Explore women's ethnic and contemporary fashion at IR RAMDURG , Mudhol. Our curated selection includes ${collections} in rich fabrics and designs. Whether for festive celebrations, office wear, or casual outings, find outfits that reflect your style with the assurance of 50+ years of trust.`,
    "kids-wear": `Dress your little ones in style with IR RAMDURG 's kids wear collection in Mudhol. We offer ${collections} for boys and girls, from traditional silk kurtas and sherwanis to playful frocks and lehengas. Quality fabrics and comfortable fits for every celebration.`,
    "shirting-suiting": `IR RAMDURG  is your destination for premium shirting and suiting fabrics in Mudhol. Our range includes ${collections} in cotton, linen, wool blends, and specialty weaves. Perfect for custom tailoring of formal shirts, business suits, and ceremonial attire.`,
  };

  const keywords: Record<string, string[]> = {
    "sarees": ["sarees Mudhol", "silk sarees Karnataka", "bridal sarees", "Kanchipuram sarees", "Banarasi sarees"],
    "mens-wear": ["mens wear Mudhol", "kurta sherwani Karnataka", "traditional mens clothing", "formal shirts Mudhol"],
    "womens-wear": ["womens wear Mudhol", "salwar suit Karnataka", "lehenga palazzo", "ethnic wear women"],
    "kids-wear": ["kids wear Mudhol", "children ethnic wear Karnataka", "boys kurta", "girls lehenga"],
    "shirting-suiting": ["shirting fabric Mudhol", "suiting material Karnataka", "cotton shirting", "wool suiting"],
  };

  return {
    title: titles[categorySlug] || `${categoryName} | IR RAMDURG `,
    description: descriptions[categorySlug] || `Explore ${categoryName.toLowerCase()} at IR RAMDURG , Mudhol, Karnataka.`,
    h1: h1Headings[categorySlug] || categoryName,
    intro: introTexts[categorySlug] || `Browse our ${categoryName.toLowerCase()} collection at IR RAMDURG , Mudhol.`,
    keywords: keywords[categorySlug] || [categoryName.toLowerCase(), "Mudhol", "Karnataka"],
    canonicalUrl: `${SITE_URL}/category/${categorySlug}`,
    ogImage: category.thumbnail ? `${SITE_URL}${category.thumbnail}` : `${SITE_URL}/images/storefront.png`,
  };
}

export function getHomepageSEO() {
  return {
    title: "IR RAMDURG  | Sarees, Men's Wear & Traditional Clothing in Mudhol",
    description: "Discover sarees, men's wear, women's wear, kids wear and shirting & suiting at IR RAMDURG , Mudhol, Karnataka. Over 50 years of trusted clothing and textile shopping.",
    keywords: [
      "IR RAMDURG ",
      "IR Ramadurg Textiles",
      "saree shop in Mudhol",
      "best saree shop in Mudhol",
      "clothing store in Mudhol",
      "men's wear in Mudhol",
      "women's wear in Mudhol",
      "kids wear in Mudhol",
      "shirting and suiting in Mudhol",
      "traditional wear in Karnataka",
      "textile shop in Mudhol",
      "wedding sarees in Mudhol",
    ],
    canonicalUrl: SITE_URL,
    ogImage: `${SITE_URL}/images/storefront.png`,
  };
}

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": SEO_DEFAULTS.businessName,
    "alternateName": "IR RAMDURG ",
    "url": SITE_URL,
    "logo": `${SITE_URL}/favicon.ico`,
    "sameAs": [
      SEO_DEFAULTS.instagram,
    ].filter(Boolean),
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": SEO_DEFAULTS.phone,
      "contactType": "customer service",
      "availableLanguage": ["English", "Hindi", "Kannada"],
    },
  };
}

export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": SEO_DEFAULTS.siteName,
    "url": SITE_URL,
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${SITE_URL}/category/{search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    "name": SEO_DEFAULTS.businessName,
    "alternateName": "IR RAMDURG ",
    "description": "Traditional clothing and textiles in Mudhol, Karnataka. Five decades of trust, quality, and generations served.",
    "url": SITE_URL,
    "telephone": SEO_DEFAULTS.phone,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": SEO_DEFAULTS.address.streetAddress,
      "addressLocality": SEO_DEFAULTS.address.addressLocality,
      "addressRegion": SEO_DEFAULTS.address.addressRegion,
      "postalCode": SEO_DEFAULTS.address.postalCode,
      "addressCountry": SEO_DEFAULTS.address.addressCountry,
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": SEO_DEFAULTS.geo.latitude,
      "longitude": SEO_DEFAULTS.geo.longitude,
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "09:30",
        "closes": "21:30",
      },
    ],
    "priceRange": SEO_DEFAULTS.priceRange,
    "image": `${SITE_URL}/images/storefront.png`,
    "sameAs": [SEO_DEFAULTS.instagram].filter(Boolean),
  };
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url,
    })),
  };
}

export function generateProductSchema(product: {
  name: string;
  image: string;
  brand?: string;
  description?: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "image": product.image.startsWith("http") ? product.image : `${SITE_URL}${product.image}`,
    "brand": {
      "@type": "Brand",
      "name": product.brand || SEO_DEFAULTS.businessName,
    },
    "description": product.description || `Premium ${product.name} from ${SEO_DEFAULTS.businessName}`,
    "url": product.url,
    "offers": {
      "@type": "Offer",
      "availability": "https://schema.org/InStock",
      "priceCurrency": "INR",
      "seller": {
        "@type": "Organization",
        "name": SEO_DEFAULTS.businessName,
      },
    },
  };
}

export function getAllCategorySlugs() {
  return catalogueCategories.map(c => c.id);
}
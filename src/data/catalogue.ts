export type CatalogueProduct = {
  name: string;
  image: string;
  brand?: string;
  description?: string;
};

export type Collection = {
  id: string;
  name: string;
  image?: string;
  description?: string;
  group?: "boys" | "girls";
  editable?: boolean;
};

export type CatalogueCategory = {
  id: string;
  name: string;
  thumbnail: string;
  imageFolder: string;
  products: CatalogueProduct[];
  collections: Collection[];
};

export const heroSlides = [
  {
    image: "/images/ircloth.png",
    alt: "IR Ramaduraga clothing collection",
    label: "Collection photograph 1",
  },
  {
    image: "/images/ircloth4.jpg",
    alt: "IR Ramaduraga clothing collection",
    label: "Collection photograph 2",
  },
  {
    image: "/images/irclothh3.jpeg",
    alt: "IR Ramaduraga clothing collection",
    label: "Collection photograph 3",
  },
  {
    image: "/images/ircloth3.jpg",
    alt: "IR Ramaduraga clothing collection",
    label: "Collection photograph 4",
  },
  {
    image: "/images/shirt2.jpg",
    alt: "IR Ramaduraga shirting collection",
    label: "Collection photograph 5",
  },
];

export const catalogueCategories: CatalogueCategory[] = [
  {
    id: "sarees",
    name: "Sarees",
    thumbnail: "/images/ircloth.png",
    imageFolder: "/images/sarees/",
    products: [
      { name: "Kanchipuram Silk Saree", image: "/public/images/ircloth.png", brand: "IR RAMADURAGA" },
      { name: "Banarasi Brocade Saree", image: "/public/images/ircloth4.jpg", brand: "IR RAMADURAGA" },
      { name: "Mysore Silk Saree", image: "/public/images/irclothh3.jpeg", brand: "IR RAMADURAGA" },
      { name: "Cotton Silk Blend Saree", image: "/public/images/ircloth3.jpg", brand: "IR RAMADURAGA" },
      { name: "Designer Party Saree", image: "/public/images/shirt2.jpg", brand: "IR RAMADURAGA" },
      { name: "Traditional Pattu Saree", image: "/public/images/ircloth.png", brand: "IR RAMADURAGA" },
      { name: "Georgette Printed Saree", image: "/public/images/ircloth4.jpg", brand: "IR RAMADURAGA" },
      { name: "Bridal Silk Saree", image: "/public/images/irclothh3.jpeg", brand: "IR RAMADURAGA" },
    ],
    collections: [
      { id: "silk-sarees", name: "Silk Sarees", image: "/public/images/Cotton Silk Blend Saree.jpg", description: "" },
      { id: "dharmavaram-sarees", name: "Dharmavaram Sarees", image: "/public/images/dharmavarm saree.jpg", description: "" },
      { id: "kanchipuram-sarees", name: "Kanchipuram Sarees", image: "/public/images/Kanchipuram Silk Saree.jpg", description: "" },
      { id: "bangalore-silk-sarees", name: "Bangalore Silk Sarees", image: "/public/images/Mysore Silk Saree.jpg", description: "" },
      { id: "banarasi-sarees", name: "Banarasi Sarees", image: "/public/images/Banarasi Brocade Saree.jpg", description: "" },
      {
        id: "ilkal-south-cotton-silk",
        name: "Ilkal & South Cotton Silk Sarees",
        image: "/public/images/Traditional Pattu Saree.jpg",
        description: "",
      },
    ],
  },
  {
    id: "mens-wear",
    name: "Mens Wear",
    thumbnail: "/images/ircloth4.jpg",
    imageFolder: "/public/images/mens-wear/",
    products: [
      { name: "Premium Cotton Kurta", image: "/public/images/ircloth4.jpg", brand: "IR RAMADURAGA" },
      { name: "Silk Blend Sherwani", image: "/public/images/irclothh3.jpeg", brand: "IR RAMADURAGA" },
      { name: "Formal Trousers", image: "/public/images/ircloth3.jpg", brand: "IR RAMADURAGA" },
      { name: "Designer Nehru Jacket", image: "/public/images/ircloth.png", brand: "IR RAMADURAGA" },
      { name: "Cotton Linen Shirt", image: "/public/images/shirt2.jpg", brand: "IR RAMADURAGA" },
      { name: "Wedding Kurta Set", image: "/public/images/ircloth4.jpg", brand: "IR RAMADURAGA" },
      { name: "Premium Dhoti Set", image: "/public/images/irclothh3.jpeg", brand: "IR RAMADURAGA" },
      { name: "Casual Kurta Pyjama", image: "/public/images/ircloth3.jpg", brand: "IR RAMADURAGA" },
    ],
    collections: [
      { id: "casual-shirts", name: "Casual Shirts", image: "/public/images/casual shirts.jpg", description: "" },
      { id: "formal-shirts", name: "Formal Shirts", image: "/public/images/formal shirt.jpg", description: "" },
      { id: "mens-tshirts", name: "Men's T-Shirts", image: "/public/images/Men's T-Shirts.jpg", description: "" },
      { id: "jeans-trousers", name: "Jeans & Trousers", image: "/public/images/Jeans & Trousers.jpg", description: "" },
      { id: "traditional-wear", name: "Traditional Wear", image: "/public/images/Traditional Wear.jpg", description: "" },
      { id: "mens-readymade", name: "Men's Readymade", image: "/public/images/Men's Readymade.jpg", description: "" },
    ],
  },
  {
    id: "womens-wear",
    name: "Woman Wear",
    thumbnail: "/public/images/irclothh3.jpeg",
    imageFolder: "/public/images/womens-wear/",
    products: [
      { name: "Designer Salwar Suit", image: "/public/images/irclothh3.jpeg", brand: "IR RAMADURAGA" },
      { name: "Anarkali Gown", image: "/public/images/ircloth3.jpg", brand: "IR RAMADURAGA" },
      { name: "Cotton Kurta Set", image: "/public/images/ircloth.png", brand: "IR RAMADURAGA" },
      { name: "Silk Palazzo Suit", image: "/public/images/ircloth4.jpg", brand: "IR RAMADURAGA" },
      { name: "Embroidered Lehenga", image: "/public/images/shirt2.jpg", brand: "IR RAMADURAGA" },
      { name: "Party Wear Kurti", image: "/public/images/irclothh3.jpeg", brand: "IR RAMADURAGA" },
      { name: "Traditional Patiala Suit", image: "/public/images/ircloth3.jpg", brand: "IR RAMADURAGA" },
      { name: "Festive Dupatta Set", image: "/public/images/ircloth.png", brand: "IR RAMADURAGA" },
    ],
    collections: [
      { id: "palazzo-sets", name: "Palazzo Sets", image: "/public/images/Palazzo Sets.jpg", description: "" },
      { id: "lachha-lehenga-sets", name: "Lachha / Lehenga Sets", image: "/public/images/Lachha  Lehenga Sets.jpg", description: "" },
      { id: "st-sets", name: "S.T. Sets", image: "/public/images/st sets.jpg", description: "" },
      { id: "night-dresses", name: "Night Dresses", image: "/public/images/Night Dresses.jpg", description: "" },
      { id: "dress-materials", name: "Dress Materials", image: "/public/images/Dress Materials.jpg", description: "" },
      { id: "kurtis-ethnic-wear", name: "Kurtis & Ethnic Wear", image: "/public/images/Kurtis & Ethnic Wear.jpg", description: "" },
    ],
  },
  {
    id: "kids-wear",
    name: "Kids Wear",
    thumbnail: "/public/images/ircloth3.jpg",
    imageFolder: "/public/images/kids-wear/",
    products: [
      { name: "Boys Silk Kurta", image: "/public/images/ircloth3.jpg", brand: "IR RAMADURAGA" },
      { name: "Girls Lehenga Choli", image: "/public/images/ircloth.png", brand: "IR RAMADURAGA" },
      { name: "Kids Cotton Shirt", image: "/public/images/ircloth4.jpg", brand: "IR RAMADURAGA" },
      { name: "Boys Sherwani Set", image: "/public/images/irclothh3.jpeg", brand: "IR RAMADURAGA" },
      { name: "Girls Party Frock", image: "/public/images/shirt2.jpg", brand: "IR RAMADURAGA" },
      { name: "Kids Ethnic Wear Set", image: "/public/images/ircloth3.jpg", brand: "IR RAMADURAGA" },
      { name: "Boys Dhoti Kurta", image: "/public/images/ircloth.png", brand: "IR RAMADURAGA" },
      { name: "Girls Silk Pavadai", image: "/public/images/ircloth4.jpg", brand: "IR RAMADURAGA" },
    ],
    collections: [
      { id: "boys-suits", name: "Boys Suits", image: "/public/images/Boys Suits.jpg", description: "", group: "boys" },
      { id: "boys-pants", name: "Boys Pants", image: "/public/images/Boys Pants.jpg", description: "", group: "boys" },
      { id: "boys-shirts", name: "Boys Shirts", image: "/public/images/Boys Shirts.jpg", description: "", group: "boys" },
      { id: "boys-tshirts", name: "Boys T-Shirts", image: "/public/images/Boys T-Shirts.jpg", description: "", group: "boys" },
      { id: "girls-frocks", name: "Girls Frocks", image: "/public/images/Girls Frocks.jpg", description: "", group: "girls" },
      {
        id: "girls-fancy-party",
        name: "Girls Fancy & Party Wear",
        image: "/public/images/Girls Fancy & Party Wear.jpg",
        description: "",
        group: "girls",
      },
    ],
  },
  {
    id: "shirting-suiting",
    name: "Shirting & Suiting",
    thumbnail: "/public/images/shirt2.jpg",
    imageFolder: "/public/images/shirting-suiting/",
    products: [
      { name: "Premium Cotton Shirting", image: "/public/images/shirt2.jpg", brand: "IR RAMADURAGA" },
      { name: "Wool Blend Suiting", image: "/public/images/ircloth.png", brand: "IR RAMADURAGA" },
      { name: "Linen Cotton Shirting", image: "/public/images/ircloth4.jpg", brand: "IR RAMADURAGA" },
      { name: "Formal Suit Fabric", image: "/public/images/irclothh3.jpeg", brand: "IR RAMADURAGA" },
      { name: "Premium Poplin Shirting", image: "/public/images/ircloth3.jpg", brand: "IR RAMADURAGA" },
      { name: "Tropical Wool Suiting", image: "/public/images/shirt2.jpg", brand: "IR RAMADURAGA" },
      { name: "Dobby Texture Shirting", image: "/public/images/ircloth.png", brand: "IR RAMADURAGA" },
      { name: "Executive Suit Fabric", image: "/public/images/ircloth4.jpg", brand: "IR RAMADURAGA" },
    ],
    collections: [
      { id: "cotton-shirting", name: "Cotton Shirting", image: "/public/images/Cotton Shirting.jpg", description: "" },
      { id: "premium-shirting", name: "Premium Shirting", image: "/public/images/Premium S.jpg", description: "" },
      { id: "formal-shirting", name: "Formal Shirting", image: "/public/images/Formal Shirting.jpg", description: "" },
      { id: "suiting-fabrics", name: "Suiting Fabrics", image: "/public/images/Suiting Fabrics.jpg", description: "" },
      { id: "premium-suiting", name: "Premium Suiting", image: "/public/images/Premium Shirting.jpg", description: "" },
      { id: "blazer-coat-fabrics", name: "Blazer & Coat Fabrics", image: "/public/images/Blazer & Coat Fabrics.jpg", description: "" },
    ],
  },
];

export function getCategoryProducts<T extends { image: string }>(category: {
  imageFolder: string;
  products: T[];
}) {
  return category.products.filter((product) => product.image.startsWith(category.imageFolder));
}

export const shopContent = {
  location: "Mudhol, Karnataka, India",
  showroomName: "IR RAMADURAGA TEXTILES",
  showroomAddress: "M G Road, Mudhol, Karnataka - 587313, India",
  trustLine: "50+ Years of Trust",
  storyImage: "/images/storefront.png",
  storyText:
    "Established over five decades ago in the heart of Mudhol, IR RAMADURAGA has been the trusted destination for families seeking authentic traditional clothing. What began as a modest textile shop has grown into a landmark showroom, woven into the fabric of generations. Every saree, every suit, every fabric that leaves our showroom carries the promise of quality that has defined us since day one.",
  owner: { name: "BADSHA RAMDURG", description: "", image: "/images/owner irr.jpeg" },
  storeVideo: "/images/videos/Store-tour.mp4",
  footerDescription:
    "Traditional clothing and textiles in Mudhol, Karnataka. Five decades of trust, quality, and generations served.",
  departmentContacts: [
    {
      department: "Sarees",
      phone: "9480534642",
      whatsappMessage: "Hello IR RAMADURAGA, I have an enquiry about sarees.",
    },
    {
      department: "Shirting & Suiting",
      phone: "9448791960",
      whatsappMessage: "Hello IR RAMADURAGA, I have an enquiry about shirting and suiting.",
    },
    {
      department: "Wholesale Sarees",
      phone: "8050101085",
      whatsappMessage: "Hello IR RAMADURAGA, I have a wholesale sarees enquiry.",
    },
    {
      department: "Readymade",
      phone: "9740242028",
      whatsappMessage: "Hello IR RAMADURAGA, I have an enquiry about readymade clothing.",
    },
  ],
  mapsDestination:
    "https://www.google.com/maps/dir//I.R.RAMDURG+TEXTILES,+M+G+Rd,+Mudhol,+Karnataka+587313/@16.354843,75.3062321,15z/data=!3m1!1b1!4m8!4m7!1m0!1m5!1m1!1s0x3bc7411b045a17d7:0xf2e75227e93e50e0!2m2!1d75.2806827!2d16.3335068",
  mapsEmbed: "https://www.google.com/maps?q=16.3335068,75.2806827&z=15&output=embed",
  socialMedia: { instagram: "https://www.instagram.com/irramdurg/", facebook: "" },
};

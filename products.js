// Wall Art Store — starter catalogue (steel CNC wall art, PKR)
// Base price is for the Medium size. Size multipliers are applied in app.js.
// Edit this file to add / change your own products later.
window.PRODUCTS = [
  {
    id: "bismillah",
    name: "Bismillah Calligraphy",
    category: "Islamic Calligraphy",
    basePrice: 14500,
    material: "2 mm mild steel, CNC cut",
    thickness: "2 mm",
    mounting: "Wall-mounted with hidden standoffs, screws included",
    description: "Elegant Bismillah calligraphy, cut from a single steel sheet. A calm centrepiece for a living room or entrance.",
    art: "bismillah",
    artText: "بسم الله الرحمن الرحيم",
    badge: "Bestseller"
  },
  {
    id: "ayatul-kursi",
    name: "Ayatul Kursi Panel",
    category: "Islamic Calligraphy",
    basePrice: 18500,
    material: "2 mm mild steel, CNC cut",
    thickness: "2 mm",
    mounting: "Wall-mounted with hidden standoffs, screws included",
    description: "Ayatul Kursi in flowing calligraphy, with a fine border. Made to order in your choice of finish.",
    art: "calligraphy",
    artText: "آية الكرسي",
    badge: "Made to order"
  },
  {
    id: "mashallah",
    name: "Mashallah Calligraphy",
    category: "Islamic Calligraphy",
    basePrice: 12500,
    material: "1.5 mm mild steel, CNC cut",
    thickness: "1.5 mm",
    mounting: "Wall-mounted with hidden standoffs, screws included",
    description: "Mashallah in bold, modern calligraphy — a popular gift for a new home.",
    art: "calligraphy",
    artText: "ما شاء الله",
    badge: ""
  },
  {
    id: "allah-calligraphy",
    name: "Allah Calligraphy",
    category: "Islamic Calligraphy",
    basePrice: 16500,
    material: "2 mm mild steel, CNC cut",
    thickness: "2 mm",
    mounting: "Wall-mounted with hidden standoffs, screws included",
    description: "A single-word Allah design in classic calligraphy, clean lines and a strong silhouette.",
    art: "calligraphy",
    artText: "الله",
    badge: ""
  },
  {
    id: "geometric-hex",
    name: "Geometric Hexagon",
    category: "Abstract & Modern",
    basePrice: 9800,
    material: "1.5 mm mild steel, CNC cut",
    thickness: "1.5 mm",
    mounting: "Wall-mounted with hidden standoffs, screws included",
    description: "Interlocking hexagons in a precise geometric pattern. Works well above a sofa or desk.",
    art: "hex",
    artText: "",
    badge: ""
  },
  {
    id: "flowing-waves",
    name: "Flowing Waves",
    category: "Abstract & Modern",
    basePrice: 11200,
    material: "1.5 mm mild steel, CNC cut",
    thickness: "1.5 mm",
    mounting: "Wall-mounted with hidden standoffs, screws included",
    description: "Layered flowing waves — light, movement and shadow on a plain wall.",
    art: "waves",
    artText: "",
    badge: "New"
  },
  {
    id: "minimalist-arch",
    name: "Minimalist Arch",
    category: "Abstract & Modern",
    basePrice: 8900,
    material: "1.5 mm mild steel, CNC cut",
    thickness: "1.5 mm",
    mounting: "Wall-mounted with hidden standoffs, screws included",
    description: "A simple arch and sun design in one clean steel outline. Minimal, modern, easy to place.",
    art: "arch",
    artText: "",
    badge: ""
  },
  {
    id: "mountain-range",
    name: "Mountain Range",
    category: "Nature & Landscape",
    basePrice: 13400,
    material: "2 mm mild steel, CNC cut",
    thickness: "2 mm",
    mounting: "Wall-mounted with hidden standoffs, screws included",
    description: "Layered mountain peaks with a rising sun — a wide, calm landscape in steel.",
    art: "mountains",
    artText: "",
    badge: ""
  },
  {
    id: "tree-of-life",
    name: "Tree of Life",
    category: "Nature & Landscape",
    basePrice: 15800,
    material: "2 mm mild steel, CNC cut",
    thickness: "2 mm",
    mounting: "Wall-mounted with hidden standoffs, screws included",
    description: "A detailed Tree of Life with spreading branches and roots, cut in one piece.",
    art: "tree",
    artText: "",
    badge: "Bestseller"
  },
  {
    id: "birds-sunset",
    name: "Birds at Sunset",
    category: "Nature & Landscape",
    basePrice: 11900,
    material: "1.5 mm mild steel, CNC cut",
    thickness: "1.5 mm",
    mounting: "Wall-mounted with hidden standoffs, screws included",
    description: "Birds in flight over a low sun and horizon lines. Warm and simple for a bedroom or hallway.",
    art: "birds",
    artText: "",
    badge: ""
  },
  {
    id: "custom-family-name",
    name: "Custom Family Name",
    category: "Personalised",
    basePrice: 14900,
    material: "2 mm mild steel, CNC cut",
    thickness: "2 mm",
    mounting: "Wall-mounted with hidden standoffs, screws included",
    description: "Your family name cut in steel, in the style shown. Use the name builder below to preview it, then add it to your cart.",
    art: "name",
    artText: "Family",
    badge: "Personalised"
  }
];

window.FINISHES = [
  { id: "black",   name: "Powder-coated Black", color: "#1c1c1e", swatch: "#1c1c1e" },
  { id: "gold",    name: "Brushed Gold",        color: "#c9a227", swatch: "#c9a227" },
  { id: "copper",  name: "Copper",              color: "#b87333", swatch: "#b87333" },
  { id: "steel",   name: "Stainless Steel",     color: "#9aa0a6", swatch: "#c0c0c0" },
  { id: "white",   name: "Matte White",         color: "#e8e8e6", swatch: "#f5f5f5" }
];

window.SIZES = [
  { id: "small",  label: "Small — 18 × 12 in",  multiplier: 0.7 },
  { id: "medium", label: "Medium — 24 × 16 in", multiplier: 1.0 },
  { id: "large",  label: "Large — 36 × 24 in",  multiplier: 1.45 },
  { id: "xl",     label: "XL — 48 × 32 in",     multiplier: 1.9 }
];

window.DELIVERY_FEE = 500;
window.FREE_DELIVERY_OVER = 30000;

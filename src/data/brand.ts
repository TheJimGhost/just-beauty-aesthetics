import type { ImageMetadata } from "astro";

import logoImg from "../assets/brand/logo.jpg";
import peonyCover from "../assets/brand/peony-cover.jpg";
import vanillaSuede from "../assets/brand/vanilla-suede.jpg";
import auraGlowFlyer from "../assets/brand/aura-glow-flyer.jpg";
import gutHealth from "../assets/brand/gut-health.jpg";
import blushTexture from "../assets/brand/blush-texture.jpg";
import auraPrism from "../assets/brand/aura-prism.jpg";

export const BRAND_IMAGES = {
  logo: logoImg,
  peonyCover,
  vanillaSuede,
  auraGlowFlyer,
  gutHealth,
  blushTexture,
  auraPrism,
};

export const BRAND = {
  name: "Just Beauty Aesthetics",
  shortName: "Just Beauty",
  founder: "Justine Young",
  founderDisplay: "Justine Jade (Justine Young)",
  credential: "Licensed Esthetician",
  tagline: "Luxury Skincare · Personalized Care · Holistic Glow",
  city: "Tampa",
  state: "FL",
  locationLabel: "Tampa, Florida",
  email: "justineaesthetican@gmail.com",
  emailHref: "mailto:justineaesthetican@gmail.com",
  instagramHandle: "@justbeauty_aesthetics",
  instagramUrl: "https://www.instagram.com/justbeauty_aesthetics/",
  facebookName: "Justbeautyaesthetics",
  facebookUrl: "https://www.facebook.com/p/Justbeautyaesthetics-61595329307600/",
  lat: 27.9506,
  lng: -82.4572,
};

export interface Modality {
  title: string;
  detail: string;
}

export const AURA_GLOW_MODALITIES: Modality[] = [
  {
    title: "High Frequency + Galvanic Currents",
    detail: "Gentle targeted currents to clarify, calm blemishes, and deepen serum absorption.",
  },
  {
    title: "Dermaplaning",
    detail: "Delicate physical exfoliation sweeping away dead skin cells and peach fuzz for glass-smooth radiance.",
  },
  {
    title: "Personalized Jelly Masks",
    detail: "Cooling, skin-type-matched hydrojelly infusions that lock in hydration and soothe the barrier.",
  },
  {
    title: "Cryotherapy Ice Rolling",
    detail: "Chilled lymphatic gliding to depuff, calm redness, and leave skin visibly sculpted.",
  },
  {
    title: "Aromatherapy",
    detail: "Botanical essential oil inhalation woven throughout your session to calm mind and nervous system.",
  },
  {
    title: "10-Min Scalp & Hand Massage",
    detail: "Unhurried tension release so you leave restored from head to fingertips.",
  },
];

export interface Treatment {
  id: string;
  category: "facials" | "wellness" | "beauty";
  badge: string;
  highlight?: boolean;
  name: string;
  price: string;
  description: string;
  includes: string[];
}

export const TREATMENTS: Treatment[] = [
  {
    id: "aura-glow",
    category: "facials",
    badge: "Signature Offer",
    highlight: true,
    name: "The Aura Glow Facial",
    price: "$50 Offer",
    description:
      "Our signature deep-cleansing ritual: double cleanse, warm steam, tailored exfoliation, and a customized mask paired with restorative touch and advanced modalities.",
    includes: [
      "Double cleanse, steam & exfoliation",
      "Customized mask + jelly mask options",
      "High frequency, galvanic, ice rolling & scalp/hand massage",
    ],
  },
  {
    id: "dermalogica-custom",
    category: "facials",
    badge: "Clinical + Calm",
    name: "Dermalogica Customized Facial",
    price: "Inquire / DM",
    description:
      "A little Dermalogica magic and a whole lot of skin love — built around your current skin barrier, hydration needs, and long-term glow goals.",
    includes: [
      "Professional Dermalogica formulations",
      "Tailored to dry, sensitive, combination, or breakout-prone skin",
      "Post-facial home care guidance",
    ],
  },
  {
    id: "skin-consult",
    category: "wellness",
    badge: "1-on-1 Guidance",
    name: "Personalized Skincare Consultation",
    price: "Inquire / DM",
    description:
      "Dedicated skin analysis and holistic routine planning — pairing ingredient science with lifestyle and gut-skin wellness habits.",
    includes: [
      "Custom AM/PM routine roadmap",
      "Skin barrier & ingredient review",
      "Holistic wellness & hydration alignment",
    ],
  },
  {
    id: "sound-bath",
    category: "wellness",
    badge: "Mindful Ritual",
    name: "Sound Bath & Holistic Self-Care",
    price: "Inquire / DM",
    description:
      "Restorative sound therapy and mindful moments crafted to quiet stress, ground your energy, and complement radiant skin from within.",
    includes: [
      "Calming acoustic sound immersion",
      "Aromatherapy ambiance",
      "Ideal solo reset or facial pairing",
    ],
  },
  {
    id: "lashes-brows",
    category: "beauty",
    badge: "Lash & Brow",
    name: "Lash Artistry, Lift & Brow Tinting",
    price: "Inquire / DM",
    description:
      "Soft, eye-framing enhancements tailored to your features — including custom lash sets, lash lifts, lash tints, and brow tinting.",
    includes: [
      "Lash lifts & lash tinting",
      "Custom brow tinting",
      "Lash extension inquiries welcome",
    ],
  },
  {
    id: "resurfacing-smooth",
    category: "beauty",
    badge: "Skin & Smooth",
    name: "Dermaplaning, Resurfacing & Waxing / Sugaring",
    price: "Inquire / DM",
    description:
      "Silky smooth skin treatments including dermaplaning, microdermabrasion, HydraFacial & microneedling consultations, plus gentle waxing and sugaring.",
    includes: [
      "Dermaplaning & gentle exfoliation",
      "Waxing & natural sugaring options",
      "Advanced resurfacing consultations",
    ],
  },
];

export const VANILLA_SUEDE_INGREDIENTS = [
  { name: "doTERRA Madagascar Vanilla", note: "Warm, velvety botanical aroma that lingers softly on skin" },
  { name: "Cedarwood Essential Oil", note: "Grounding woody warmth that balances sweet vanilla" },
  { name: "Aloe Vera & Vitamin E", note: "Calms, hydrates, and supports daily skin-barrier resilience" },
  { name: "Shea Butter, Coconut & Apricot Kernel Oil", note: "Rich cushiony nourishment with a satin, non-greasy finish" },
];

export const GLOW_PILLARS = [
  { num: "01", title: "Hydrate Deeply", text: "Consistent daily hydration keeps skin plump, supple, and luminous from the inside out." },
  { num: "02", title: "Daily SPF Protection", text: "Broad-spectrum sunscreen every morning is the cornerstone of lasting, even-toned skin." },
  { num: "03", title: "Gentle Weekly Exfoliation", text: "Mindful turnover clears dull buildup without stripping or stressing your lipid barrier." },
  { num: "04", title: "Healthy Gut, Glowing You", text: "Your gut is the root of radiance — when digestion, rest, and stress thrive, your skin follows." },
];

export interface GalleryCard {
  image: ImageMetadata;
  alt: string;
  title: string;
  caption: string;
}

export const GALLERY_ITEMS: GalleryCard[] = [
  {
    image: peonyCover,
    alt: "Soft blush-pink peony bouquet bathed in morning sunlight",
    title: "Soft Sanctuary Mood",
    caption: "Just Beauty Aesthetics — Luxury Skincare & Self-Care Rituals in Tampa, FL",
  },
  {
    image: vanillaSuede,
    alt: "Just Beauty Aesthetics Vanilla Suede Body Lotion in an amber glass pump bottle on travertine stone",
    title: "Vanilla Suede Body Lotion",
    caption: "Coming Soon — Madagascar Vanilla & Cedarwood Essential Oil Body Lotion",
  },
  {
    image: auraGlowFlyer,
    alt: "The Aura Glow Facial treatment overview card with organic gold line border",
    title: "The Aura Glow Facial",
    caption: "Signature $50 Deep-Cleansing Facial with Advanced Modalities & Scalp/Hand Massage",
  },
  {
    image: gutHealth,
    alt: "Justine's Aesthetics editorial guide on The Power of Gut Health — Healthy Gut, Glowing You",
    title: "Holistic Gut-Skin Glow",
    caption: "A little self-care, a little science, and a whole lot of skincare love",
  },
  {
    image: auraPrism,
    alt: "Rainbow sunlight prism across a luminous white backdrop reading My aura is protected",
    title: "Mindful Aura & Calm",
    caption: "Protected energy, sound therapy, and unhurried self-care moments",
  },
  {
    image: blushTexture,
    alt: "Rich blush-rose, champagne cream, and warm espresso painterly palette texture",
    title: "Signature Brand Palette",
    caption: "Warm ivory, champagne travertine, blush peony, and espresso cocoa",
  },
];

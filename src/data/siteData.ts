/**
 * Glow beauty studio — Single Data File
 * Update your business details, products, makeup collection edits,
 * gallery items, and FAQs right here in one place.
 */

export interface BusinessInfo {
  name: string;
  owner: string;
  city: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  timing: string;
  tagline: string;
  shortDescription: string;
  logoPath: string;
  heroImagePath: string;
  aboutImagePath: string;
  whatsappUrl: string;
  telegramUrl: string;
  instagramUrl: string;
}

export type ProductCategory = 'Skincare' | 'Makeup' | 'Styling';

export type FallbackIconKind =
  | 'droplets'
  | 'sun'
  | 'heart'
  | 'palette'
  | 'brush'
  | 'feather'
  | 'flower'
  | 'gem';

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  shortLine: string;
  description: string;
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
  fallbackIcon: FallbackIconKind;
  fallbackTone: 'blush' | 'rose' | 'pearl' | 'petal' | 'mauve' | 'ivory';
  featured: boolean;
  keyPoints: string[];
  howToUse: string;
  bestFor: string;
}

export interface MakeupEdit {
  id: string;
  title: string;
  occasion: string;
  finish: string;
  summary: string;
  essentials: string[];
  tip: string;
  image: string;
  imageAlt: string;
  fallbackIcon: FallbackIconKind;
  fallbackTone: 'blush' | 'rose' | 'petal' | 'mauve';
  relatedProductSlug: string;
}

export interface BeautyTip {
  id: string;
  number: string;
  title: string;
  focus: string;
  advice: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  fallbackIcon: FallbackIconKind;
  fallbackTone: 'blush' | 'rose' | 'pearl' | 'petal' | 'mauve' | 'ivory';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface StrengthItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const BUSINESS: BusinessInfo = {
  name: 'Glow beauty studio',
  owner: 'Ms.neha',
  city: 'Kaithal, Haryana',
  phone: '8700790656',
  phoneHref: 'tel:8700790656',
  email: 'abhi@gmail.com',
  emailHref: 'mailto:abhi@gmail.com',
  timing: '8:00 am to 6:00pm',
  tagline: 'Modern skincare, curated makeup, and simple beauty routines.',
  shortDescription:
    'Thoughtfully selected skincare products, everyday makeup essentials, and practical beauty tips tailored for women and girls in Kaithal, Haryana.',
  logoPath: '/assets/aistudio/download__2__c35871f5.jfif',
  heroImagePath: '/assets/aistudio/download__1__7cec4c8e.jfif',
  aboutImagePath: '/assets/aistudio/download_39302d23.jfif',
  whatsappUrl:
    'https://wa.me/918700790656?text=Hello%20Glow%20beauty%20studio%2C%20I%20would%20like%20to%20enquire%20about%20your%20skincare%20and%20makeup%20products.',
  telegramUrl: 'https://t.me/+918700790656',
  instagramUrl: 'https://www.instagram.com/',
};

export const PRODUCTS: ProductItem[] = [
  {
    id: 'prod-1',
    slug: 'skincare',
    name: 'Skincare',
    category: 'Skincare',
    shortLine: 'Daily hydration, gentle prep, and balanced skincare essentials for fresh skin.',
    description:
      'Curated skincare essentials designed for women and girls who want calm, healthy, glowing skin without complicated steps. Covers simple morning and evening care so your natural radiance stays steady through changing weather.',
    image: '/assets/aistudio/download__1__7cec4c8e.jfif',
    imageAlt: 'Skincare routine essentials and natural soft glow from Glow beauty studio',
    imagePosition: 'object-left',
    fallbackIcon: 'flower',
    fallbackTone: 'rose',
    featured: true,
    keyPoints: [
      'Simple morning and evening care order that is easy to follow daily',
      'Gentle textures suitable for everyday comfort and smooth makeup prep',
      'Focused on softness, hydration, and natural barrier support',
      'Guided routine advice available directly from Ms.neha on enquiry',
    ],
    howToUse:
      'Cleanse gently, apply hydrating care onto slightly damp skin, follow with moisturizer, and finish with sun protection every morning.',
    bestFor: 'Women and girls building a calm, effective daily skincare routine',
  },
  {
    id: 'prod-2',
    slug: 'face-wash',
    name: 'Face Wash',
    category: 'Skincare',
    shortLine: 'Gentle everyday cleansers that lift dirt and excess oil without dryness.',
    description:
      'Our Face Wash collection focuses on mild, skin-friendly cleansing for morning refresh and evening cleanup. Leaves skin feeling soft, clear, and balanced without harsh tightness.',
    image: '/assets/aistudio/images__5__ed6cd987.jfif',
    imageAlt: 'Face wash and gentle daily skincare cleansers at Glow beauty studio',
    imagePosition: 'object-top',
    fallbackIcon: 'droplets',
    fallbackTone: 'blush',
    featured: true,
    keyPoints: [
      'Mild daily cleansers suited for morning and night routines',
      'Helps clear everyday dust, oil, and light makeup comfortably',
      'Keeps skin soft and ready for moisturizer or serum',
      'Options available for normal, dry, and combination comfort',
    ],
    howToUse:
      'Wet your face with lukewarm water, massage a small amount of face wash gently for 30 seconds, rinse clean, and pat dry with a soft towel.',
    bestFor: 'Daily cleansing, fresh mornings, and gentle post-makeup care',
  },
  {
    id: 'prod-3',
    slug: 'bridal-makeup',
    name: 'Bridal Makeup',
    category: 'Makeup',
    shortLine: 'Long-wear complexion, eye definition, and complete bridal makeup essentials.',
    description:
      'Complete bridal and festive makeup selections crafted for luminous, photo-ready elegance that stays comfortable through long celebrations. Combines smooth prep, buildable coverage, soft blush tones, and rich eye palettes.',
    image: '/assets/aistudio/images__3__3ecb78d1.jfif',
    imageAlt: 'Bridal Makeup kit with primer, foundation, concealer, matte compact and eyeshadow palette',
    imageFit: 'contain',
    fallbackIcon: 'palette',
    fallbackTone: 'ivory',
    featured: true,
    keyPoints: [
      'Full prep-to-finish essentials: primer, foundation, concealer, and compact',
      'Rich eyeshadow shades suited for bridal and festive evening lighting',
      'Buildable finish that photographs smoothly without feeling heavy',
      'Direct guidance on shade pairing and look planning via WhatsApp or call',
    ],
    howToUse:
      'Start with hydrated skin and primer, blend foundation in thin layers, brighten under eyes with concealer, set lightly with compact, and build eyes and lips smoothly.',
    bestFor: 'Brides, engagement functions, receptions, and festive celebrations',
  },
  {
    id: 'prod-4',
    slug: 'hair-styling',
    name: 'Hair Styling',
    category: 'Styling',
    shortLine: 'Elegant floral updos, soft curls, and party-ready hairstyle inspiration.',
    description:
      'From romantic loose curls to classic floral bridal buns and neat party updos, our Hair Styling inspiration complements every makeup look and outfit gracefully.',
    image: '/assets/aistudio/images__1__3f5ff1f1.jfif',
    imageAlt: 'Hair Styling bridal updos, floral curls and coordinated beauty looks at Glow beauty studio',
    fallbackIcon: 'gem',
    fallbackTone: 'mauve',
    featured: false,
    keyPoints: [
      'Soft textured curls and floral rose buns for wedding events',
      'Clean party updos designed to stay neat through evening celebrations',
      'Thoughtfully paired with jewellery, dupattas, and makeup tones',
      'Coordinated styling ideas including matching nail art finishes',
    ],
    howToUse:
      'Share your outfit neckline and event timing when you enquire so we can suggest the most flattering curl or updo style for your look.',
    bestFor: 'Weddings, receptions, festive gatherings, and special occasions',
  },
  {
    id: 'prod-5',
    slug: 'beauty-skin',
    name: 'Beauty Skin',
    category: 'Makeup',
    shortLine: 'Soft blush, warm complexion tints, and radiant everyday glow finishes.',
    description:
      'Beauty Skin brings together silky blush palettes, natural skin tints, and smooth blending essentials that highlight your features with a fresh, sunlit flush.',
    image: '/assets/aistudio/images__4__5bfc4be5.jfif',
    imageAlt: 'Beauty Skin blush and complexion palette with soft brushes at Glow beauty studio',
    fallbackIcon: 'brush',
    fallbackTone: 'petal',
    featured: false,
    keyPoints: [
      'Flattering rose, peach, and soft berry cheek tones for daily wear',
      'Smooth blendable textures that melt effortlessly over prepped skin',
      'Beginner-friendly shades suited to both daytime and evening looks',
      'Ideal companion to simple skincare and glossy or velvet lips',
    ],
    howToUse:
      'Pick up a light veil on a fluffy brush, tap off excess, and sweep upward from the apples of your cheeks toward the temples for a soft natural lift.',
    bestFor: 'Natural daytime radiance, soft blush looks, and smooth skin glow',
  },
];

export const MAKEUP_EDITS: MakeupEdit[] = [
  {
    id: 'edit-1',
    title: 'Everyday Soft Glow',
    occasion: 'Daily wear · College · Work',
    finish: 'Fresh skin-like satin',
    summary:
      'An airy, minimal routine built around hydrated skin, a sheer evening veil, soft brushed brows, rose cheek tint, and comfortable satin lips.',
    essentials: [
      'Hydrating prep mist and lightweight moisturizer',
      'Sheer complexion tint or spot concealer',
      'Soft cream blush blended high on the cheeks',
      'Natural rose-nude velvet lip colour',
    ],
    tip: 'Apply cream blush while your base is still slightly dewy so both blend seamlessly together without visible edges.',
    image: '/assets/aistudio/images__3__3ecb78d1.jfif',
    imageAlt: 'Everyday Soft Glow makeup collection edit',
    fallbackIcon: 'sun',
    fallbackTone: 'blush',
    relatedProductSlug: 'bridal-makeup',
  },
  {
    id: 'edit-2',
    title: 'Rose Petal Lip & Cheek',
    occasion: 'Brunch · Outings · Daytime events',
    finish: 'Velvet matte & diffused flush',
    summary:
      'A coordinated pink palette combining petal cheeks and muted rose lips for a polished, modern monochrome look in under five minutes.',
    essentials: [
      'Velvet matte lip shades in dusty rose and berry',
      'Coordinated soft-press cheek blush',
      'Fine lip prep balm for smooth texture',
      'Fluffy blending brush for diffused edges',
    ],
    tip: 'Lightly tap the leftover lip colour from your fingertip onto the apples of your cheeks for an effortlessly matched finish.',
    image: '/assets/aistudio/download_39302d23.jfif',
    imageAlt: 'Rose Petal Lip and Cheek makeup edit',
    fallbackIcon: 'heart',
    fallbackTone: 'rose',
    relatedProductSlug: 'beauty-skin',
  },
  {
    id: 'edit-3',
    title: 'Festive Shimmer & Definition',
    occasion: 'Celebrations · Evenings · Family functions',
    finish: 'Luminous soft-glam',
    summary:
      'Elevated warmth and delicate eyelid sheen paired with well-prepped radiant skin and long-comfort lip colour suited for evening lighting.',
    essentials: [
      'Smoothing pre-makeup hydration layer',
      'Coordinated rose-champagne eye shadow tones',
      'Clean lash definition and brow shaping',
      'Balanced velvet berry or deep rose lip',
    ],
    tip: 'Focus shimmer only on the center of the eyelid and inner corner so the eyes stay bright and refined in photos.',
    image: '/assets/aistudio/images__4__5bfc4be5.jfif',
    imageAlt: 'Festive Shimmer and Definition makeup edit',
    fallbackIcon: 'gem',
    fallbackTone: 'petal',
    relatedProductSlug: 'beauty-skin',
  },
  {
    id: 'edit-4',
    title: 'Pre-Makeup Skin Ritual',
    occasion: 'Before every makeup look',
    finish: 'Plump, smooth & calm canvas',
    summary:
      'Great makeup always looks twice as smooth over hydrated, calm skin. This quick skin-first routine helps prevent caking and dry lines.',
    essentials: [
      'Mild foaming or cream morning cleanser',
      'Hydrating rose mist to soften the surface',
      'Lightweight serum pressed gently into skin',
      'Non-greasy moisturizer and lip balm prep',
    ],
    tip: 'Wait two full minutes after moisturizing before applying base makeup so the product settles cleanly into the skin.',
    image: '/assets/aistudio/images__5__ed6cd987.jfif',
    imageAlt: 'Pre-Makeup Skin Ritual essentials',
    fallbackIcon: 'droplets',
    fallbackTone: 'mauve',
    relatedProductSlug: 'skincare',
  },
];

export const BEAUTY_TIPS: BeautyTip[] = [
  {
    id: 'tip-1',
    number: '01',
    title: 'Thin layers last longer',
    focus: 'Base prep',
    advice:
      'Press small amounts of base product onto areas that need evening rather than applying one thick coat everywhere. Thin layers move naturally with your skin.',
  },
  {
    id: 'tip-2',
    number: '02',
    title: 'Hydrate before colour',
    focus: 'Skincare first',
    advice:
      'Well-moisturized skin and softly prepped lips keep blush, foundation, and matte lip shades looking silky instead of clinging to dry texture.',
  },
  {
    id: 'tip-3',
    number: '03',
    title: 'Match tones in daylight',
    focus: 'Shade selection',
    advice:
      'Always check foundation and concealer shades near a sunlit window along your jawline so the blend looks seamless from face to neck.',
  },
  {
    id: 'tip-4',
    number: '04',
    title: 'Never sleep in makeup',
    focus: 'Night routine',
    advice:
      'Take three calm minutes each night to remove makeup thoroughly and apply a soft moisturizer so your skin wakes up fresh for the next day.',
  },
];

export const WHY_CHOOSE_US: StrengthItem[] = [
  {
    id: 'str-1',
    number: '01',
    title: 'Routine-first approach',
    description:
      'Instead of overwhelming shelves, we focus on simple skincare routines and wearable makeup steps that actually fit busy daily schedules.',
  },
  {
    id: 'str-2',
    number: '02',
    title: 'Curated pink-to-everyday edits',
    description:
      'Every product and shade is selected thoughtfully with women and girls in mind — modern, flattering, comfortable, and easy to blend.',
  },
  {
    id: 'str-3',
    number: '03',
    title: 'Personal guidance by Ms.neha',
    description:
      'Reach out directly for honest product suggestions, makeup pairing advice, and simple beauty tips tailored to what you need.',
  },
];

export const ABOUT_DIFFERENCES: StrengthItem[] = [
  {
    id: 'diff-1',
    number: '01',
    title: 'Clarity over clutter',
    description:
      'We keep recommendations concise and easy to follow so you know exactly what each skincare or makeup item does and when to use it.',
  },
  {
    id: 'diff-2',
    number: '02',
    title: 'Everyday beauty tips included',
    description:
      'Products work best with the right habits. Alongside skincare and makeup selections, we share practical prep, layering, and cleansing guidance.',
  },
  {
    id: 'diff-3',
    number: '03',
    title: 'Local care in Kaithal',
    description:
      'Based in Kaithal, Haryana, Glow beauty studio keeps communication warm, direct, and easy via phone or email during studio hours.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    src: '/assets/aistudio/download__1__7cec4c8e.jfif',
    alt: 'Soft pink eyeshadow and rosy lip look from Glow beauty studio',
    title: 'Soft Pink Floral Glow',
    category: 'Makeup',
    fallbackIcon: 'flower',
    fallbackTone: 'rose',
  },
  {
    id: 'gal-2',
    src: '/assets/aistudio/download_39302d23.jfif',
    alt: 'Pink makeup brushes, blush pearls, lipstick and eyeshadow palette',
    title: 'Everyday Makeup Kit',
    category: 'Makeup',
    fallbackIcon: 'brush',
    fallbackTone: 'blush',
  },
  {
    id: 'gal-3',
    src: '/assets/aistudio/images_477c1f0f.jfif',
    alt: 'Pink flatlay featuring modern beauty essentials and palette trends',
    title: 'Beauty Trends Flatlay',
    category: 'Collection',
    fallbackIcon: 'palette',
    fallbackTone: 'petal',
  },
  {
    id: 'gal-4',
    src: '/assets/aistudio/images__1__3f5ff1f1.jfif',
    alt: 'Bridal hairstyles and creative nail art lookbook at Glow beauty studio',
    title: 'Nail Art & Hairstyle Looks',
    category: 'Styling',
    fallbackIcon: 'gem',
    fallbackTone: 'ivory',
  },
  {
    id: 'gal-5',
    src: '/assets/aistudio/images__2__a12ef9aa.jfif',
    alt: 'Soft pink glossy French tip nail art with shimmer and crystals',
    title: 'French Tip Nail Art',
    category: 'Nails',
    fallbackIcon: 'flower',
    fallbackTone: 'mauve',
  },
  {
    id: 'gal-6',
    src: '/assets/aistudio/images__4__5bfc4be5.jfif',
    alt: 'Eye and Cheek Blush Kit palette with soft makeup brushes',
    title: 'Eye & Cheek Blush Edit',
    category: 'Makeup',
    fallbackIcon: 'brush',
    fallbackTone: 'pearl',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What kind of products does Glow beauty studio offer?',
    answer:
      'We focus on skincare products, everyday and occasion makeup essentials, simple daily skincare routines, and practical beauty tips tailored for women and girls.',
  },
  {
    id: 'faq-2',
    question: 'Can I ask for guidance on building a beginner skincare routine?',
    answer:
      'Yes. Select any routine or product in the enquiry form above, or reach out to us during studio hours, and share a brief note about your skin comfort and goals.',
  },
  {
    id: 'faq-3',
    question: 'How can I enquire about a specific product or makeup look?',
    answer:
      'Click "Enquire now" on any product page and it will open this Contact page with that item already selected in the form. You can also call or email us directly.',
  },
  {
    id: 'faq-4',
    question: 'What are your timings?',
    answer:
      'We are available from 8:00 am to 6:00pm. Calls and messages sent outside these hours will be responded to as soon as we open the next day.',
  },
  {
    id: 'faq-5',
    question: 'Where is Glow beauty studio located?',
    answer:
      'Glow beauty studio is based in Kaithal, Haryana, founded by Ms.neha. Feel free to contact us directly for product availability and enquiries.',
  },
];

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Makeup Collection', to: '/makeup-collection' },
  { label: 'Gallery', to: '/gallery' },
] as const;

export const ENQUIRY_OPTIONS = [
  ...PRODUCTS.map((p) => p.name),
  'Makeup Collection Enquiry',
  'General Skincare & Beauty Tips',
];

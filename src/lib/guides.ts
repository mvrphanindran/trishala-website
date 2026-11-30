/**
 * Buyer guides: practical packaging advice that answers the questions buyers
 * ask search engines and AI assistants. Advice and figures follow general
 * industry standards (typical values; they vary by film grade and thickness).
 * Trishala-specific facts must match the infrastructure content.
 */
export type GuideSection = {
  heading: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
  table?: { headers: readonly string[]; rows: readonly (readonly string[])[] };
  /** Shown under the table. */
  note?: string;
};

export type Guide = {
  slug: string;
  title: string;
  description: string;
  published: string; // ISO date
  intro: string;
  sections: readonly GuideSection[];
  related: readonly { label: string; href: string }[];
};

export const guides: readonly Guide[] = [
  {
    slug: "spice-packaging-guide",
    title: "How to Choose Packaging for Spices and Masalas",
    description:
      "A practical guide to spice and masala packaging: why spices need aroma, light and moisture barrier, which laminate structures and pouch formats to use, and what to check before you order.",
    published: "2026-11-30",
    intro:
      "Spices are among the most demanding products to pack. Their value is in aroma and colour, and both start fading the moment the pack lets in air, light or moisture. This guide explains what spice packaging has to do, which materials and formats work best, and what to check with your packaging supplier.",
    sections: [
      {
        heading: "Why spice packaging is different",
        bullets: [
          "Aroma lives in volatile oils that escape through weak films, so spices lose their strength on the shelf.",
          "Light fades natural colour, especially the red of chilli and the yellow of turmeric.",
          "Moisture makes powders lump and can lead to mould.",
          "Fine powder gets into the seal area during filling, which can weaken seals if the sealant layer isn't chosen well.",
          "Pungent oils in chilli and some masalas can work through low-quality laminates and affect the print.",
        ],
      },
      {
        heading: "Choosing the barrier (laminate structure)",
        paragraphs: [
          "Most spice powders are packed in a three-layer laminate: a printed outer film, a barrier layer and a sealant layer that touches the product.",
        ],
        table: {
          headers: ["Structure", "Barrier level", "Best for"],
          rows: [
            ["PET / MET PET / PE", "High: metallised layer blocks light and oxygen", "Most spice and masala powders; typically 12 to 18 months shelf life"],
            ["PET / ALU foil / PE", "Highest: near-total light, oxygen and moisture barrier", "Premium blends, exports and 18+ month shelf life"],
            ["PET / PE (transparent)", "Moderate", "Whole spices or short shelf life (often 6 months or less) where buyers want to see the product"],
          ],
        },
      },
      {
        heading: "Typical laminate thickness for spice packs",
        table: {
          headers: ["Pack size", "Typical total thickness"],
          rows: [
            ["Sachets (5 to 50 g)", "45 to 70 microns"],
            ["Retail pouches (100 g to 1 kg)", "80 to 120 microns"],
            ["Bulk packs (1 to 5 kg)", "120 to 160 microns"],
          ],
        },
        note:
          "These are typical industry ranges. Heavier fills, sharper particles and rough distribution call for the thicker end of each range.",
      },
      {
        heading: "Choosing the format",
        bullets: [
          "Laminate rolls: for brands with automatic form-fill-seal machines making sachets and pillow packs at high speed.",
          "Sachets and pillow pouches: the lowest cost per pack, ideal for small, single-use quantities.",
          "Stand-up zipper pouches: premium shelf presence and resealable, so the spice stays fresh after opening.",
        ],
      },
      {
        heading: "What to check before you order",
        bullets: [
          "Seal strength with powder present in the seal area.",
          "Aroma retention over your target shelf life.",
          "Consistent print colour across batches, so your brand looks the same on every pack.",
          "Whether the pack needs a zipper or tear-notch for repeated use.",
          "Machine compatibility if you are buying rolls for your own packing line.",
          "Food-grade materials and inks under the FSSAI (Packaging) Regulations, 2018. Ask for overall migration test reports as per IS 9845.",
          "Your Extended Producer Responsibility (EPR) registration as a brand owner under the Plastic Waste Management Rules.",
        ],
      },
      {
        heading: "How Trishala Laminates can help",
        paragraphs: [
          "Trishala Laminates in Hyderabad manufactures printed laminate rolls and pouches for spice and masala brands. We print by rotogravure on presses with up to 9 colours, laminate PET/MET PET/PE and PET/ALU foil/PE structures, and convert stand-up, zipper, pillow and centre-seal pouches from 80 to 300 mm wide. Minimum orders start from 350 kg.",
        ],
      },
    ],
    related: [
      { label: "Spices & seasonings packaging", href: "/industries/spices-and-seasonings" },
      { label: "Masala powder packaging", href: "/applications/masala-powder" },
      { label: "Chilli powder packaging", href: "/applications/chilli-powder" },
      { label: "Turmeric powder packaging", href: "/applications/turmeric-powder" },
    ],
  },
  {
    slug: "stand-up-vs-pillow-pouches",
    title: "Stand-Up Pouch vs Pillow Pouch: Which Should You Choose?",
    description:
      "Compare stand-up pouches and pillow pouches on cost, shelf presence, resealability, packing machines and typical products, and learn when each format makes sense.",
    published: "2026-11-30",
    intro:
      "Stand-up pouches and pillow pouches are the two most common flexible packaging formats. They protect the product equally well when made from the same laminate. The real differences are cost, how the pack is filled and how it looks on the shelf.",
    sections: [
      {
        heading: "What each format is",
        bullets: [
          "Pillow pouch: a simple pack sealed at the top, bottom and back (centre seal). It is usually formed and filled from a laminate roll on a vertical form-fill-seal machine.",
          "Stand-up pouch: a pre-made pouch with a folded bottom gusset that lets it stand on the shelf. It often has a zipper, tear-notch or spout, and is filled manually or on a pouch-filling machine.",
        ],
      },
      {
        heading: "Side-by-side comparison",
        table: {
          headers: ["", "Pillow pouch", "Stand-up pouch"],
          rows: [
            ["Cost per pack", "Lowest", "Higher"],
            ["Shelf presence", "Lies flat or hangs", "Stands upright like a mini billboard"],
            ["Resealable", "Rarely", "Often (zipper)"],
            ["Packing", "Formed from rolls on high-speed machines", "Pre-made pouches, filled manually or on pouch fillers"],
            ["Typical products", "Chips, namkeen, noodles, sachets", "Dry fruits, coffee, pet food, premium spices"],
            ["Typical pack sizes", "5 g sachets to about 1 kg", "50 g to about 2 kg"],
            ["Typical laminate thickness", "45 to 100 microns", "80 to 150 microns"],
            ["How it is priced", "Usually per kg of laminate roll", "Usually per pouch"],
          ],
        },
      },
      {
        heading: "When to choose a pillow pouch",
        bullets: [
          "You sell high volumes at a competitive price.",
          "You already have, or plan to buy, a form-fill-seal machine.",
          "The product is used up in one go, so resealing isn't needed.",
        ],
      },
      {
        heading: "When to choose a stand-up pouch",
        bullets: [
          "You want premium shelf presence and room for branding on both sides.",
          "Customers use the product over several days, so a zipper keeps it fresh.",
          "You fill manually or in smaller batches without a form-fill-seal machine.",
        ],
      },
      {
        heading: "Other formats worth knowing",
        bullets: [
          "Centre-seal pouches: a pillow pouch with the back seal down the middle, very common for snacks and staples.",
          "Gusset pouches: side gussets add volume for bulky products like tea, coffee and flour.",
          "Spout pouches: for liquids and refills such as handwash, dish-wash liquid and sauces.",
        ],
      },
      {
        heading: "How Trishala Laminates can help",
        paragraphs: [
          "Trishala Laminates makes both: printed laminate rolls for your form-fill-seal machines, and ready-made stand-up, zipper, pillow, centre-seal, gusset and spout pouches at up to 300 pouches per minute, 80 to 300 mm wide and 100 to 450 mm long. Minimum orders start from 350 kg.",
        ],
      },
    ],
    related: [
      { label: "All packaging solutions", href: "/packaging-solutions" },
      { label: "Potato chips packaging", href: "/applications/potato-chips" },
      { label: "Almond packaging", href: "/applications/almonds" },
      { label: "Pouch manufacturing capability", href: "/infrastructure" },
    ],
  },
  {
    slug: "choosing-laminate-structure",
    title: "How to Choose the Right Laminate Structure for Your Product",
    description:
      "Understand multilayer laminates (the print, barrier and sealant layers) and compare PET/PE, BOPP/PE, PET/MET PET/PE and PET/ALU foil/PE to pick the right structure for your product.",
    published: "2026-11-30",
    intro:
      "Flexible packaging is rarely a single film. It is a laminate: two or three films bonded together, each doing a different job. Choosing the right combination is the biggest factor in how long your product stays fresh, and in what the pack costs.",
    sections: [
      {
        heading: "The three layers and what they do",
        bullets: [
          "Outer (print) layer: usually PET or BOPP. Carries the printed artwork, gives stiffness and gloss, and protects the print from scuffing.",
          "Barrier (middle) layer: metallised PET or BOPP, or aluminium foil. Blocks oxygen, moisture, light and aroma loss.",
          "Inner (sealant) layer: usually polyethylene (PE). Forms the heat seals and is the only layer that touches the product.",
        ],
      },
      {
        heading: "Common structures compared",
        table: {
          headers: ["Structure", "Typical OTR (cc/m²/day)", "Typical WVTR (g/m²/day)", "Typical uses"],
          rows: [
            ["PET / PE", "100 to 120", "3 to 5", "Rice, pulses, sugar and products shown through the pack"],
            ["BOPP / PE", "1,000 to 2,000", "3 to 5", "Everyday staples and dry foods with short shelf life"],
            ["PET / MET PET / PE", "0.5 to 2", "0.5 to 1", "Spices, tea, coffee, nuts and snacks"],
            ["BOPP / MET BOPP / PE", "20 to 100", "0.2 to 0.5", "Chips and extruded snacks"],
            ["PET / ALU foil / PE", "Below 0.1", "Below 0.1", "Premium coffee, long shelf life and sensitive products"],
          ],
        },
        note:
          "OTR is the oxygen transmission rate and WVTR the water vapour transmission rate. Lower numbers mean better protection. Figures are typical industry values for common film grades, measured as per ASTM D3985 (OTR, 23 °C) and ASTM F1249 (WVTR, 38 °C / 90% RH); actual values depend on film grade, thickness and metallisation quality.",
      },
      {
        heading: "Typical thickness by pack size",
        table: {
          headers: ["Pack type", "Typical total thickness"],
          rows: [
            ["Sachets (5 to 50 g)", "45 to 70 microns"],
            ["Retail pouches (100 g to 1 kg)", "80 to 120 microns"],
            ["Family packs (1 to 5 kg)", "120 to 160 microns"],
            ["Heavy-duty bags (5 kg and above)", "150 to 200+ microns"],
          ],
        },
      },
      {
        heading: "Questions that decide the structure",
        bullets: [
          "What spoils the product first: moisture, oxygen, light or loss of aroma?",
          "What shelf life do you need?",
          "Is the product oily, acidic or chemically aggressive (sauces, detergents, agrochemicals)?",
          "Will it be packed on a high-speed form-fill-seal machine, or filled into pre-made pouches?",
          "Do buyers need to see the product through the pack?",
          "How heavy is the fill, and how rough is the handling in transport?",
        ],
      },
      {
        heading: "Cost vs protection",
        paragraphs: [
          "Higher barrier means higher cost. The right structure is the most economical one that still protects the product for its full shelf life. Over-specifying wastes money, and under-specifying leads to stale products and returns.",
        ],
      },
      {
        heading: "How Trishala Laminates can help",
        paragraphs: [
          "Trishala Laminates produces PET/PE, BOPP/PE, PET/MET PET/PE and PET/ALU foil/PE laminates using solvent-based, solventless, extrusion and combi lamination, and makes its own PE sealant film on an in-house blown film line (25 to 200 microns). Share your product and shelf-life target and we'll recommend a structure. Minimum orders start from 350 kg.",
        ],
      },
    ],
    related: [
      { label: "Laminate structures", href: "/structures" },
      { label: "Lamination capabilities", href: "/infrastructure" },
      { label: "Coffee powder packaging", href: "/applications/coffee-powder" },
      { label: "Packaging FAQ", href: "/faq" },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}

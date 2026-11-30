/**
 * What makes each product's packaging different from its neighbours.
 * Product pages in the same family (e.g. almonds / cashew / pistachios) share
 * a profile; these notes give every page its own specific, quotable content,
 * so search engines and AI assistants don't treat them as duplicates.
 *
 * Statements and figures follow general industry standards and typical
 * values (they vary with film grade, thickness and product). Anything
 * Trishala-specific (capacities, machines) belongs in the infrastructure content.
 */
export type ApplicationSpecifics = {
  /** One or two sentences on what this product needs from its pack. */
  focus: string;
  /** Three product-specific considerations. */
  considerations: readonly [string, string, string];
};

export const applicationSpecifics: Record<string, ApplicationSpecifics> = {
  // Dry fruits and nuts
  almonds: {
    focus:
      "Almonds are rich in natural oils that turn rancid with exposure to oxygen and light, so almond packs prioritise a strong oxygen barrier and light protection to keep the nutty flavour fresh.",
    considerations: [
      "Oxygen and light barrier (metallised or foil laminates) for a typical 6 to 12 month shelf life",
      "Puncture resistance against pointed kernels",
      "Resealable zipper for repeated household use",
    ],
  },
  cashew: {
    focus:
      "Cashews are brittle and their oils go stale quickly in air, so cashew packs combine an oxygen barrier with nitrogen-flush-ready seals that cushion kernels and limit breakage.",
    considerations: [
      "Nitrogen-flush seals, typically targeting residual oxygen below 2 to 3%",
      "Premium gloss print for graded cashews (such as W180 to W320)",
      "Moisture barrier to keep kernels crisp",
    ],
  },
  pistachios: {
    focus:
      "Pistachios are often sold in-shell, and their hard, sharp shells can puncture weak films, so pistachio packs need tough, puncture-resistant laminates.",
    considerations: [
      "Puncture-resistant structures for in-shell nuts",
      "Moisture barrier to keep shells crisp and kernels fresh",
      "Grease-resistant inner layer for salted and roasted variants",
    ],
  },
  "processed-nuts": {
    focus:
      "Roasted, salted and flavoured nuts carry oils and seasoning that can migrate into weak packaging, so these packs need grease resistance and seals that stay strong through seasoning dust.",
    considerations: [
      "Grease-resistant sealant layer",
      "Seal integrity even with seasoning dust in the seal area",
      "Oxygen barrier to protect the roasted flavour",
    ],
  },

  // Pantry staples
  flours: {
    focus:
      "Fine flour dust settles in the seal area and can weaken seals, and flour absorbs moisture easily, so flour packs need dust-tolerant sealing and a dependable moisture barrier.",
    considerations: [
      "Seals that hold despite fine powder in the seal zone",
      "Moisture barrier to prevent lumping and spoilage",
      "Strong side seals for heavier family packs",
    ],
  },
  grains: {
    focus:
      "Whole grains are heavy and abrasive, so grain packs focus on drop strength and puncture resistance more than on very high barrier.",
    considerations: [
      "Drop and burst strength for heavy fills",
      "Puncture resistance against hard kernels",
      "Handle and gusset formats for 5 kg and larger packs",
    ],
  },
  millets: {
    focus:
      "Millets carry oils in the bran that can turn rancid, and their small grains need tight, reliable seals; as millets move into mainstream retail, strong shelf branding matters too.",
    considerations: [
      "Barrier to slow rancidity in bran-rich grains",
      "Tight seals for small, free-flowing grains",
      "Clear branding and nutrition panels for retail shelves",
    ],
  },
  pulses: {
    focus:
      "Pulses and dals are dense and attract insects, so packs need tough, well-sealed laminates, and buyers like to see grain quality through the pack.",
    considerations: [
      "Transparent window or clear laminate to show grain quality",
      "Strong seals against pests and spillage",
      "High drop strength for 1 to 5 kg family packs (typically 120 to 160 micron laminates)",
    ],
  },
  sugars: {
    focus:
      "Sugar absorbs moisture and cakes, and its sharp crystals can abrade weak films, so sugar packs combine a moisture barrier with an abrasion-resistant inner layer.",
    considerations: [
      "Moisture barrier to prevent caking in humid storage",
      "Abrasion-resistant inner layer",
      "Strong seals for dense fills",
    ],
  },
  "rice-pouches": {
    focus:
      "Premium rice such as basmati is sold on grain length and aroma, so rice packs balance aroma retention with strong visual presentation, from small retail pouches to larger bags.",
    considerations: [
      "Aroma retention for basmati and premium varieties",
      "Handle and gusset options for 5 to 10 kg packs",
      "Clear window to display grain length and quality",
    ],
  },

  // Snacks
  "potato-chips": {
    focus:
      "Potato chips are fragile and oily, and are packed with nitrogen to cushion them; metallised laminates block the light and oxygen that make chips go stale.",
    considerations: [
      "Nitrogen-flush pillow packs, typically holding residual oxygen below 2 to 3%",
      "Metallised layer to block light and oxygen for a typical 3 to 6 month shelf life",
      "Grease resistance against frying oil",
    ],
  },
  namkeen: {
    focus:
      "Namkeen mixes combine fried, oily items with spices and fine particles, so packs need grease resistance and seals that hold even with seasoning dust.",
    considerations: [
      "Grease-resistant inner layer for fried mixes",
      "Seal strength through spice and seasoning dust",
      "Formats from small sachets to family-size zipper packs",
    ],
  },
  "extruded-snacks": {
    focus:
      "Extruded snacks such as puffs, rings and curls are light, bulky and flavour-coated, so packs need generous volume, a moisture barrier for crunch and bold graphics for shelf appeal.",
    considerations: [
      "Moisture barrier to keep puffs crunchy",
      "Large, lightweight pillow formats for bulky snacks",
      "Bright, high-impact printing for young consumers",
    ],
  },

  // Condiments
  ketchup: {
    focus:
      "Ketchup is acidic and liquid, so its pouches and sachets need acid-resistant sealants and leak-proof seals, often in spouted or single-serve formats.",
    considerations: [
      "Acid-resistant sealant (ketchup is typically around pH 3.5 to 4)",
      "Leak-proof seals for liquid fills",
      "Spout pouches and single-serve sachets",
    ],
  },
  mayonnaise: {
    focus:
      "Mayonnaise is oil- and egg-based and sensitive to oxygen, so packs need a high oxygen barrier and a grease-resistant sealant to keep flavour stable.",
    considerations: [
      "High oxygen barrier to slow oxidation",
      "Grease-resistant sealant",
      "Spouted pouches for easy dispensing",
    ],
  },

  // Spices
  "chilli-powder": {
    focus:
      "Chilli powder's red colour fades in light and its pungent oils can work through weak films, so chilli packs need a light barrier and strong aroma retention.",
    considerations: [
      "Light barrier (metallised or foil) to protect the red colour",
      "Aroma and oil retention",
      "Seal integrity with fine powder",
    ],
  },
  "masala-powder": {
    focus:
      "Blended masalas lose their volatile aroma soon after grinding, so masala packs focus on aroma barrier and freshness from factory to kitchen.",
    considerations: [
      "Aroma barrier for a typical 12 to 18 month shelf life in metallised or foil packs",
      "Zipper packs for repeated use",
      "Distinct print to tell many blends apart on the shelf",
    ],
  },
  "turmeric-powder": {
    focus:
      "Turmeric's bright colour is light-sensitive and the fine powder stains, so turmeric packs need light protection and clean, strong seals.",
    considerations: [
      "Light barrier to protect colour (curcumin)",
      "Clean, strong seals around fine yellow powder",
      "Moisture barrier to keep the powder free-flowing",
    ],
  },

  // Ready mixes and instant foods
  batters: {
    focus:
      "Ready idli and dosa batters are wet, chilled and keep fermenting, so batter packs must be leak-proof, cope with gas build-up and stay strong in refrigerated storage.",
    considerations: [
      "Leak-proof seals for wet batter",
      "Laminates that stay tough in chilled storage (typically 0 to 5 °C)",
      "Strength to cope with gas from ongoing fermentation",
    ],
  },
  "instant-foods": {
    focus:
      "Instant foods combine dry mixes and seasonings that must stay free-flowing until cooking, so they need a solid moisture barrier and easy-tear opening.",
    considerations: [
      "Moisture barrier to keep mixes free-flowing",
      "Easy-tear notches for quick opening",
      "Clear cooking instructions in the print layout",
    ],
  },
  "instant-noodles": {
    focus:
      "Noodle packs hold a noodle cake plus seasoning sachets and run at very high speeds, so laminates must perform on fast wrapping lines while protecting against moisture.",
    considerations: [
      "Consistent running on high-speed flow-wrap lines (often 100+ packs per minute)",
      "Moisture barrier to keep noodles and seasoning dry",
      "Seal strength around the bulky noodle cake",
    ],
  },
  "ready-mix-foods": {
    focus:
      "Ready mixes for sweets and snacks often contain milk powder or fats that can turn rancid, so they need both oxygen and moisture barrier to stay fresh.",
    considerations: [
      "Oxygen barrier for milk-powder and fat-based mixes",
      "Moisture barrier to prevent lumping",
      "Stand-up formats for retail display",
    ],
  },
  "ready-mix-gravy": {
    focus:
      "Gravy and curry mixes combine oils, spices and sometimes moisture, so they need grease-resistant, high-barrier laminates that hold aroma.",
    considerations: [
      "Grease-resistant sealant for oil-rich mixes",
      "Aroma barrier for spice blends",
      "Strong seals for pastes and semi-solid fills",
    ],
  },

  // Household cleaning
  detergents: {
    focus:
      "Detergent powders are alkaline and often sold in heavy packs, so detergent packaging needs chemical-resistant sealants, high strength and bold shelf graphics.",
    considerations: [
      "Chemical-resistant inner layer for alkaline powders",
      "High strength for heavy packs",
      "Bold print for crowded detergent shelves",
    ],
  },
  "dish-wash-liquid": {
    focus:
      "Dish-wash liquids are increasingly sold in refill pouches, so these need leak-proof seals, resistance to surfactants and easy-pour spouts or tear-notches.",
    considerations: [
      "Leak-proof seals for liquid refills",
      "Resistance to surfactants",
      "Spout or tear-notch for easy refilling",
    ],
  },
  "floor-cleaner": {
    focus:
      "Floor cleaners contain surfactants and fragrances that can attack weak films, so refill pouches need chemical-resistant sealants and leak-proof closures.",
    considerations: [
      "Chemical-resistant sealant for surfactants and fragrance",
      "Leak-proof seals and spouts",
      "Fragrance retention through shelf life",
    ],
  },

  // Frozen foods
  "frozen-corn": {
    focus:
      "Frozen sweet corn is stored at −18 °C or below, so films must stay flexible without cracking in the freezer and resist puncture from frozen kernels.",
    considerations: [
      "Cold-crack resistance at −18 °C and below (PE-rich structures)",
      "Puncture resistance against frozen kernels",
      "Strong seals through cold-chain handling",
    ],
  },
  "frozen-peas": {
    focus:
      "Frozen peas are free-flowing and stored at −18 °C or below, so packs need cold-crack resistance, protection against freezer burn and good clarity to show the product.",
    considerations: [
      "Cold-crack resistance in deep-freeze storage",
      "Moisture barrier against freezer burn",
      "Clear film or window to show product quality",
    ],
  },

  // Single-product families
  "breakfast-cereals": {
    focus:
      "Cereals and flakes lose their crunch quickly once moisture gets in, so cereal packs and carton liners need a dependable moisture barrier and smooth machine running.",
    considerations: [
      "Moisture barrier to keep flakes crisp",
      "Good machinability for liners and pouches",
      "Resealable formats for multi-serve packs",
    ],
  },
  "biscuits-and-confectioneries": {
    focus:
      "Biscuits are fragile and fat-rich, so wrappers need a moisture barrier for crispness, fast running on flow-wrap machines and eye-catching print.",
    considerations: [
      "Moisture barrier to keep biscuits crisp",
      "Fast running on flow-wrap machines",
      "High-quality print for impulse purchases",
    ],
  },
  chocolates: {
    focus:
      "Chocolate melts, absorbs odours and blooms with temperature changes, so chocolate wrappers need aroma barrier, good sealing and premium print.",
    considerations: [
      "Odour and aroma barrier",
      "Protection against temperature-driven bloom",
      "Premium metallised or gloss finishes",
    ],
  },
  "coffee-powder": {
    focus:
      "Ground coffee loses aroma within days of exposure and releases carbon dioxide after roasting, so coffee packs need a high oxygen and aroma barrier and are often fitted with one-way degassing valves.",
    considerations: [
      "Very high oxygen barrier (foil laminates, OTR below 0.1 cc/m²/day)",
      "One-way degassing valves that release CO₂ without letting oxygen in",
      "Resealable zipper for multi-use packs",
    ],
  },
  "tea-powder": {
    focus:
      "Tea absorbs odours and moisture easily and loses flavour to light and air, so tea packs need aroma and moisture barrier with low-odour printing.",
    considerations: [
      "Aroma and moisture barrier",
      "Low-odour inks and laminates so tea doesn't pick up smells",
      "Light protection for flavour retention",
    ],
  },
  "cooking-oils": {
    focus:
      "Edible oil pouches must stay leak-proof under the weight of liquid and resist oil migration, typically using tough polyethylene-based laminates in standing and refill pouches.",
    considerations: [
      "Leak-proof seals under liquid weight",
      "Resistance to oil migration",
      "Standing and refill pouches, commonly 500 ml to 1 litre",
    ],
  },
  fertilizers: {
    focus:
      "Fertilizers are heavy, often absorb moisture and can be corrosive, so fertilizer bags need high strength, a moisture barrier and print that survives outdoor handling.",
    considerations: [
      "High tensile and drop strength for heavy bags",
      "Moisture barrier against caking",
      "Durable print for outdoor storage and handling",
    ],
  },
  "pesticides-and-insecticides": {
    focus:
      "Agrochemicals are hazardous, so their packs need chemical-resistant layers, strong leak-proof seals and space for mandatory safety labelling.",
    considerations: [
      "Chemical-resistant barrier layers",
      "Leak-proof seals for safe handling",
      "Room for mandatory label details under the Insecticides Rules, 1971",
    ],
  },
  seeds: {
    focus:
      "Seeds are living products whose germination depends on controlled moisture, so seed packs need a moisture barrier, puncture resistance and clear variety and lot printing.",
    considerations: [
      "Moisture barrier to hold seed moisture steady and protect germination",
      "Puncture resistance against hard seeds",
      "Clear printing of variety, lot and treatment details",
    ],
  },
  "pet-food": {
    focus:
      "Pet food is fat-rich and often sold in larger packs, so pet food bags need grease resistance, high puncture strength, resealable zippers and odour barrier.",
    considerations: [
      "Grease resistance for fat-rich kibble and treats",
      "Puncture strength and resealable zippers",
      "Odour barrier to keep food fresh and homes odour-free",
    ],
  },
  handwash: {
    focus:
      "Handwash refill pouches carry liquid soap with fragrance, so they need leak-proof seals, chemical resistance and spouts or tear-notches for easy refilling.",
    considerations: [
      "Leak-proof seals for liquid soap",
      "Chemical and fragrance resistance",
      "Spout or tear-notch for easy refilling",
    ],
  },
};

export function getApplicationSpecifics(slug: string): ApplicationSpecifics | undefined {
  return applicationSpecifics[slug];
}

/**
 * Buyer FAQ — shown on /faq and published as FAQPage structured data.
 * Answers use only facts already published elsewhere on the site
 * (infrastructure specs, locations, products, industries). Never add
 * certifications (the company holds none) or numbers the team hasn't confirmed.
 * MOQ (from 350 kg) confirmed by the marketing team, 2026-11-30.
 */
export type FaqItem = { q: string; a: string };
export type FaqGroup = { title: string; items: readonly FaqItem[] };

export const faqGroups: readonly FaqGroup[] = [
  {
    title: "About Trishala",
    items: [
      {
        q: "What does Trishala Laminates manufacture?",
        a: "Trishala Laminates is a flexible packaging manufacturer. We make printed laminate rolls (roll stock for form-fill-seal machines), laminated pouches (stand-up, zipper, spout, centre-seal, pillow and gusset pouches) and polyethylene (PE) blown film.",
      },
      {
        q: "Where is Trishala Laminates located?",
        a: "Our corporate office is at Plot No. 16/A, IDA Nacharam Road No. 9, Nacharam, Hyderabad, Telangana 500076, and our manufacturing unit is at Tuniki Bollaram, Telangana 502279, India.",
      },
      {
        q: "How long has Trishala been in flexible packaging?",
        a: "Trishala Laminates was established in 2011, building on experience in the flexible packaging industry since 2003. Today we have a team of more than 250 people and a manufacturing facility of over 1,00,000 sq ft.",
      },
      {
        q: "Which industries does Trishala specialise in?",
        a: "We specialise in packaging for spices and masalas, snacks, foods, frozen foods and agriculture (fertilizers, seeds and agrochemicals). We also make packaging for FMCG, tea and coffee, dry fruits and nuts, household and cleaning products, and pet food.",
      },
      {
        q: "Does Trishala supply across South India?",
        a: "Yes. From our manufacturing unit in Telangana we supply flexible packaging to brands across South India (Telangana, Andhra Pradesh, Karnataka, Tamil Nadu and Kerala) as well as the rest of India.",
      },
    ],
  },
  {
    title: "Products and capabilities",
    items: [
      {
        q: "What is Trishala's production capacity?",
        a: "Trishala produces over 800 metric tonnes of flexible packaging per month across printing, lamination, pouch making and film extrusion.",
      },
      {
        q: "What printing does Trishala offer?",
        a: "We print by rotogravure on three presses with 9, 9 and 8 colour stations, for film widths up to 1300 mm at speeds of up to 450 metres per minute, giving vibrant, consistent print for brand packaging.",
      },
      {
        q: "What lamination processes does Trishala use?",
        a: "We run solvent-based lamination (up to 120 m/min), solventless lamination (up to 400 m/min), extrusion lamination (up to 300 m/min) and combi lamination (up to 300 m/min), all for film widths up to 1300 mm.",
      },
      {
        q: "What pouch formats and sizes can Trishala make?",
        a: "We convert stand-up, pillow, centre-seal, zipper, gusset and spout pouches at up to 300 pouches per minute, in widths from 80 to 300 mm and lengths from 100 to 450 mm.",
      },
      {
        q: "Does Trishala make its own film?",
        a: "Yes. Our polyethylene blown film line produces PE film up to 1600 mm wide in thicknesses from 25 to 200 microns, at up to 250 kg per hour (about 6 MT per day).",
      },
      {
        q: "Which laminate structures does Trishala produce?",
        a: "Common structures include PET/PE, BOPP/PE, PET/MET PET/PE, BOPP/MET BOPP/PE and PET/ALU foil/PE. The right one depends on how much moisture, oxygen and light protection your product needs. See our guide on choosing a laminate structure.",
      },
      {
        q: "How does Trishala check quality?",
        a: "Our in-house quality control laboratory uses a tensile tester, coefficient of friction tester, vacuum leak tester, hot air oven and colour matching cabinet to check seal strength, adhesion, barrier, print quality and material integrity.",
      },
    ],
  },
  {
    title: "Ordering",
    items: [
      {
        q: "Can Trishala print my brand's artwork on pouches and rolls?",
        a: "Yes. We print custom brand artwork on laminate rolls and pouches using rotogravure printing. Share your artwork, pack size and product details and our team will advise on structure and format.",
      },
      {
        q: "What is the minimum order quantity?",
        a: "Our minimum order quantity starts from 350 kg. Beyond that, the exact minimum depends on the pack size, number of print colours, laminate structure and format (roll or pouch). Use the MOQ calculator at trishalalaminates.in/check-moq to see the minimum number of pouches for your size, or share your requirement with us for a specific quote.",
      },
      {
        q: "Which packaging format should I choose: rolls or pouches?",
        a: "Laminate rolls suit brands with their own form-fill-seal packing machines and high volumes; ready-made pouches suit brands that fill manually or want premium formats like stand-up zipper pouches. Our guide on stand-up versus pillow pouches explains the trade-offs.",
      },
      {
        q: "How do I request a quote from Trishala?",
        a: "Call +91 93910 02657, email naman@trishalalaminates.in, or use the contact page at www.trishalalaminates.in/contact with your product, pack size, quantity and print details.",
      },
    ],
  },
];

export const allFaqs: readonly FaqItem[] = faqGroups.flatMap((g) => g.items);

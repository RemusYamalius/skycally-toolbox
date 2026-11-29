import { ELEMENT_BY_SYMBOL, type ChemElement } from "@/data/elements";

export type AnimationType = "calm" | "bubble" | "explosion" | "crystal" | "glow" | "flame" | "sparkle" | "danger";

export type DiscoveryCategory = "life" | "kitchen" | "lab" | "energy" | "minerals" | "industrial" | "unknown";

export interface Compound {
  key: string;
  display: Array<{ s: string; n: number }>;
  name: string;
  description: string;
  uses?: string;
  funFact: string;
  animation: AnimationType;
  cat: DiscoveryCategory;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
const tok = (formula: string): Array<{ s: string; n: number }> => {
  const out: Array<{ s: string; n: number }> = [];
  const re = /([A-Z][a-z]?)(\d*)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(formula)) !== null) {
    if (!m[1]) continue;
    out.push({ s: m[1], n: m[2] ? parseInt(m[2], 10) : 1 });
  }
  return out;
};

export function hillKey(atoms: Record<string, number>): string {
  const entries = Object.entries(atoms).filter(([, n]) => n > 0);
  if (entries.length === 0) return "";
  const hasC = entries.some(([s]) => s === "C");
  const parts: Array<[string, number]> = [];
  if (hasC) {
    const c = entries.find(([s]) => s === "C")!;
    parts.push(c);
    const h = entries.find(([s]) => s === "H");
    if (h) parts.push(h);
    entries
      .filter(([s]) => s !== "C" && s !== "H")
      .sort((a, b) => a[0].localeCompare(b[0]))
      .forEach((e) => parts.push(e));
  } else {
    entries.sort((a, b) => a[0].localeCompare(b[0])).forEach((e) => parts.push(e));
  }
  return parts.map(([s, n]) => (n === 1 ? s : `${s}${n}`)).join("");
}

const c = (
  display: string,
  name: string,
  description: string,
  funFact: string,
  animation: AnimationType,
  cat: DiscoveryCategory,
  uses?: string,
): Compound => {
  const tokens = tok(display);
  const atoms: Record<string, number> = {};
  for (const t of tokens) atoms[t.s] = (atoms[t.s] ?? 0) + t.n;
  return { key: hillKey(atoms), display: tokens, name, description, funFact, animation, cat, uses };
};

// ─── Compounds database ───────────────────────────────────────────────────────
export const COMPOUNDS: Compound[] = [
  // ── Life Essentials ──
  c(
    "H2O",
    "Water",
    "The molecule of life — a covalent bond between hydrogen and oxygen.",
    "Without it, no biology — and 60% of you IS water.",
    "calm",
    "life",
    "Drinking, cooking, cleaning, everything",
  ),
  c(
    "CO2",
    "Carbon Dioxide",
    "What you exhale, what plants breathe.",
    "Frozen, it sublimates straight into fog — that's dry ice.",
    "bubble",
    "life",
    "Photosynthesis, fizzy drinks, fire extinguishers",
  ),
  c(
    "O2",
    "Oxygen Gas",
    "Essential for breathing and combustion.",
    "Oxygen makes up 21% of every breath you take.",
    "sparkle",
    "life",
    "Breathing, welding, rocket fuel",
  ),
  c(
    "H2",
    "Hydrogen Gas",
    "The lightest element — and the future fuel.",
    "Burns to form only water — zero carbon emissions.",
    "glow",
    "energy",
    "Fuel cells, rocketry, weather balloons",
  ),
  c(
    "N2",
    "Nitrogen Gas",
    "Makes up 78% of the air you breathe.",
    "Liquid nitrogen boils at −196 °C and shatters roses.",
    "calm",
    "life",
    "Food packaging, fertilizers, cryogenics",
  ),
  c(
    "O3",
    "Ozone",
    "The protective shield around Earth — and an air pollutant near the ground.",
    "That sharp electric smell after a thunderstorm IS ozone.",
    "sparkle",
    "life",
    "UV protection, water treatment",
  ),
  c(
    "H2S",
    "Hydrogen Sulfide",
    "The gas that smells like rotten eggs.",
    "Your body actually produces tiny amounts as a signalling molecule.",
    "danger",
    "lab",
    "Naturally found in volcanoes and swamps",
  ),
  c(
    "CO",
    "Carbon Monoxide",
    "The silent killer — colorless, odorless, deadly.",
    "Binds to haemoglobin 250× more tightly than oxygen, starving cells.",
    "danger",
    "lab",
    "Produced by incomplete combustion",
  ),
  c(
    "NH3",
    "Ammonia",
    "Pungent gas used in cleaning products and fertilizers.",
    "Half the world's food supply depends on nitrogen fertilizer made from ammonia.",
    "danger",
    "industrial",
    "Fertilizers, cleaning, refrigeration",
  ),

  // ── Kitchen Chemistry ──
  c(
    "NaCl",
    "Table Salt",
    "Sodium chloride — on every dinner table worldwide.",
    "Salt was so valuable that the word 'salary' is often traced back to it (though the story that Roman soldiers were paid in salt is debated).",
    "crystal",
    "kitchen",
    "Food, preservation, melting ice",
  ),
  c(
    "NaHCO3",
    "Baking Soda",
    "Sodium bicarbonate — the kitchen chemistry hero.",
    "Add vinegar: CO₂ bubbles, water, sodium acetate — instant volcano!",
    "bubble",
    "kitchen",
    "Baking, cleaning, fire extinguishers",
  ),
  c(
    "C12H22O11",
    "Sucrose",
    "Plain old table sugar.",
    "Sugar crystals emit faint blue light when crushed (triboluminescence).",
    "sparkle",
    "kitchen",
    "Cooking, preservation, fermentation",
  ),
  c(
    "C6H12O6",
    "Glucose",
    "Your brain's preferred fuel.",
    "Your brain uses roughly 120 g of glucose per day.",
    "glow",
    "life",
    "Energy metabolism, IV fluids",
  ),
  c(
    "KCl",
    "Potassium Chloride",
    "A salt substitute and a medical electrolyte.",
    "Tastes salty but slightly bitter — used in low-sodium diets.",
    "crystal",
    "kitchen",
  ),
  c(
    "C2H4O2",
    "Acetic Acid",
    "The acid that makes vinegar sharp.",
    "White wine + air + bacteria = vinegar, every time.",
    "bubble",
    "kitchen",
    "Vinegar, food preservation, cleaning",
  ),
  c(
    "C6H8O7",
    "Citric Acid",
    "The sour in lemons, limes, and fizzy drinks.",
    "Your cells produce it constantly in the Krebs energy cycle.",
    "sparkle",
    "kitchen",
    "Flavouring, preservative, cleaning agent",
  ),
  c(
    "NaF",
    "Sodium Fluoride",
    "The active ingredient in most fluoride toothpaste.",
    "First added to a city's drinking water in 1945 (in the USA) to reduce tooth decay.",
    "sparkle",
    "kitchen",
    "Toothpaste, water fluoridation",
  ),

  // ── Lab Classics ──
  c(
    "HCl",
    "Hydrochloric Acid",
    "Strong acid — and it's in your stomach right now.",
    "Your stomach lining renews itself every few days to survive its own acid.",
    "bubble",
    "lab",
  ),
  c(
    "H2SO4",
    "Sulfuric Acid",
    "The most produced chemical in all of industry.",
    "It's so hygroscopic it can dehydrate sugar into pure carbon.",
    "danger",
    "industrial",
  ),
  c(
    "NaOH",
    "Sodium Hydroxide",
    "Lye — used in soap making and drain cleaner.",
    "Pretzels get their distinctive crust from a quick lye bath before baking.",
    "danger",
    "lab",
  ),
  c(
    "HNO3",
    "Nitric Acid",
    "Used to make fertilizers and explosives.",
    "Reacts with proteins leaving a yellow stain — the xanthoproteic test.",
    "danger",
    "industrial",
  ),
  c(
    "H2O2",
    "Hydrogen Peroxide",
    "Bleach, antiseptic — and rocket propellant.",
    "Highly concentrated hydrogen peroxide can ignite wood and other organic materials on contact.",
    "bubble",
    "lab",
  ),
  c(
    "N2O",
    "Nitrous Oxide",
    "Laughing gas — used by dentists and whipped-cream makers.",
    "Discovered in 1772 and used at parties before anyone tried it as anaesthesia.",
    "sparkle",
    "lab",
  ),
  c(
    "FeCl3",
    "Iron(III) Chloride",
    "Used to etch printed circuit boards.",
    "Turns skin deep brown on contact — popular in metal-etching art.",
    "danger",
    "lab",
  ),
  c(
    "CuSO4",
    "Copper Sulfate",
    "Brilliant blue crystals used in chemistry labs and agriculture.",
    "Heat the blue crystals and they turn white — the water is trapped inside!",
    "crystal",
    "lab",
    "Fungicide, electroplating, lab reagent",
  ),
  c(
    "KMnO4",
    "Potassium Permanganate",
    "Deep purple crystals that disinfect water.",
    "A few crystals in water turns it vivid purple — a classic demonstration.",
    "explosion",
    "lab",
  ),
  c(
    "AgCl",
    "Silver Chloride",
    "Used in photographic film and sun-sensitive lenses.",
    "Darkens in sunlight — that's exactly how old photo paper worked.",
    "sparkle",
    "lab",
  ),
  c(
    "BaSO4",
    "Barium Sulfate",
    "Used in X-ray imaging of the digestive system.",
    "Patients drink a 'barium meal' — it's opaque to X-rays.",
    "calm",
    "lab",
    "Medical imaging, paint filler",
  ),

  // ── Energy & Fuels ──
  c(
    "CH4",
    "Methane",
    "Natural gas — and cow burps.",
    "Over 20 years, methane traps about 80× more heat than the same mass of CO₂.",
    "flame",
    "energy",
  ),
  c(
    "C2H6O",
    "Ethanol",
    "The alcohol in beer, wine, and spirits.",
    "Pure ethanol pulls water right out of the air.",
    "bubble",
    "energy",
    "Drinks, fuel, antiseptic",
  ),
  c(
    "C3H8",
    "Propane",
    "Camping stoves and outdoor grills.",
    "Stored as liquid under pressure, expands 270× when released as gas.",
    "flame",
    "energy",
  ),
  c(
    "C8H18",
    "Octane",
    "A main component of gasoline.",
    "The 'octane rating' at the pump measures knock resistance, not % octane.",
    "flame",
    "energy",
  ),
  c(
    "C2H2",
    "Acetylene",
    "Burns hotter than almost anything — used in welding.",
    "The oxyacetylene flame reaches 3,500 °C — hot enough to cut steel.",
    "flame",
    "energy",
    "Welding, cutting, lighting",
  ),
  c(
    "C6H6",
    "Benzene",
    "The simplest aromatic compound — a ring of 6 carbons.",
    "Kekulé claimed to discover its ring structure in a dream of a snake eating its tail.",
    "flame",
    "lab",
  ),

  // ── Minerals & Gems ──
  c(
    "CaCO3",
    "Calcium Carbonate",
    "Chalk, marble, limestone — and seashells too.",
    "The White Cliffs of Dover are basically pure calcium carbonate.",
    "crystal",
    "minerals",
    "Construction, antacids, paper",
  ),
  c(
    "SiO2",
    "Silicon Dioxide",
    "Sand, glass, quartz — and the crystals in your watch.",
    "Glass is just sand melted and cooled fast enough to skip crystallising.",
    "crystal",
    "minerals",
  ),
  c(
    "Fe2O3",
    "Iron Oxide (Rust)",
    "Iron's eternal enemy — and the colour of Mars.",
    "Mars looks red because its surface is covered in rust.",
    "glow",
    "minerals",
    "Pigments, magnetic media, thermite",
  ),
  c(
    "Al2O3",
    "Aluminum Oxide",
    "Sapphires and rubies are this — coloured by tiny impurities.",
    "Chromium traces → ruby (red); iron + titanium → sapphire (blue).",
    "crystal",
    "minerals",
  ),
  c(
    "Fe3O4",
    "Magnetite",
    "A naturally magnetic mineral — the original lodestone.",
    "Lodestone, a natural form of magnetite, was one of the first magnets ever used in early compasses.",
    "glow",
    "minerals",
  ),
  c(
    "CaF2",
    "Calcium Fluoride",
    "Found in toothpaste and naturally as fluorite.",
    "Fluorite glows under UV light — that's where 'fluorescence' comes from.",
    "glow",
    "minerals",
  ),
  c(
    "PbS",
    "Galena",
    "The main ore of lead — shiny, silvery-grey cubic crystals.",
    "Used in the first crystal radios as a natural semiconductor.",
    "crystal",
    "minerals",
  ),
  c(
    "FeS2",
    "Iron Pyrite",
    "Fool's Gold — shiny enough to fool 16th-century prospectors.",
    "Struck against steel it throws sparks — its name comes from the Greek word for 'fire'.",
    "sparkle",
    "minerals",
  ),
  c(
    "ZnO",
    "Zinc Oxide",
    "In diaper cream, sunscreen, and white paint.",
    "Blocks both UVA and UVB — the original mineral sunscreen.",
    "sparkle",
    "minerals",
  ),
  c(
    "CuO",
    "Copper Oxide",
    "The black tarnish on old copper coins.",
    "Copper compounds like this were used to colour ancient glass blue and green.",
    "glow",
    "minerals",
  ),
  c(
    "Ag2S",
    "Silver Sulfide",
    "The black tarnish on silver.",
    "Forms when silver contacts sulfur compounds in eggs or rubber bands.",
    "crystal",
    "minerals",
  ),
  c(
    "C",
    "Carbon",
    "Pure carbon — from pencil graphite to diamond.",
    "Same atom, different bonds: graphite is slippery, diamond is the hardest natural substance.",
    "crystal",
    "minerals",
  ),
  c(
    "Si",
    "Silicon",
    "The element in every computer chip on Earth.",
    "Silicon Valley is named after it — second most abundant element in Earth's crust.",
    "sparkle",
    "minerals",
  ),
  c(
    "Au",
    "Gold",
    "The noble metal — never rusts, never tarnishes.",
    "All the gold ever mined would fit in a cube roughly 20 m on each side.",
    "glow",
    "minerals",
  ),
  c(
    "Ag",
    "Silver",
    "Antimicrobial, conductive, and used in mirrors.",
    "Silver is the best electrical and thermal conductor of all metals.",
    "sparkle",
    "minerals",
  ),

  // ── Industrial Giants ──
  c(
    "MgO",
    "Magnesium Oxide",
    "Used in antacids and refractory bricks.",
    "Magnesium burns with a blinding white light — once used in flash photography.",
    "glow",
    "industrial",
  ),
  c(
    "TiO2",
    "Titanium Dioxide",
    "In sunscreen, white paint, and toothpaste.",
    "One of the whitest, most opaque pigments known — it reflects most visible light.",
    "sparkle",
    "industrial",
  ),
  c(
    "SO2",
    "Sulfur Dioxide",
    "Volcano gas and the main cause of acid rain.",
    "Why struck matches and erupting volcanoes share the same sharp smell.",
    "danger",
    "industrial",
  ),
  c(
    "NO2",
    "Nitrogen Dioxide",
    "The reddish-brown gas in smog.",
    "Its sharp smell is what you notice near heavy traffic.",
    "danger",
    "industrial",
  ),
  c(
    "MnO2",
    "Manganese Dioxide",
    "Powers your AA and AAA batteries.",
    "Also used as a pigment 17,000 years ago in cave art.",
    "glow",
    "industrial",
  ),
  c(
    "Na2CO3",
    "Sodium Carbonate",
    "Washing soda — a key ingredient in glass.",
    "Used by ancient Egyptians (called natron) to mummify bodies.",
    "crystal",
    "industrial",
  ),
  c(
    "KNO3",
    "Potassium Nitrate",
    "Saltpetre — the oxidizer in classic gunpowder.",
    "Mix 75:15:10 with charcoal and sulfur → gunpowder.",
    "explosion",
    "industrial",
  ),
  c(
    "CaCl2",
    "Calcium Chloride",
    "Melts ice faster than table salt.",
    "Also used to keep canned vegetables and some cheeses firm.",
    "crystal",
    "industrial",
  ),
  c(
    "Na2SO4",
    "Sodium Sulfate",
    "Glauber's salt — used in detergents and paper.",
    "Crystallises beautifully when a hot saturated solution cools slowly.",
    "crystal",
    "industrial",
  ),
  c(
    "CaO",
    "Quicklime",
    "Calcium oxide — reacts with water, giving off a lot of heat.",
    "Heating limestone to make quicklime is one of the oldest chemical processes — used for mortar and cement since ancient times.",
    "flame",
    "industrial",
  ),
  c(
    "P4O10",
    "Phosphorus Pentoxide",
    "A powerful desiccant — absorbs moisture aggressively.",
    "Reacts so violently with water it generates enough heat to boil it.",
    "danger",
    "industrial",
  ),
];

export const COMPOUND_BY_KEY: Record<string, Compound> = Object.fromEntries(COMPOUNDS.map((x) => [x.key, x]));

export const DISCOVERY_CATEGORIES: Array<{ id: DiscoveryCategory; label: string; emoji: string }> = [
  { id: "life", label: "Life Essentials", emoji: "💧" },
  { id: "kitchen", label: "Kitchen Chemistry", emoji: "🧂" },
  { id: "lab", label: "Lab Classics", emoji: "⚗️" },
  { id: "energy", label: "Energy & Fuels", emoji: "🔥" },
  { id: "minerals", label: "Minerals & Gems", emoji: "💎" },
  { id: "industrial", label: "Industrial Giants", emoji: "🚀" },
  { id: "unknown", label: "Uncharted Mixes", emoji: "🧭" },
];

export interface MixResult {
  formula: Array<{ s: string; n: number }>;
  key: string;
  known: Compound | null;
  /** Set when the atoms are exactly several copies of the known substance (e.g. 2 for H4O2). */
  multiple?: number;
  unknownDescription?: string;
  animation: AnimationType;
}

// ─── Combinations that are not in the compound database ───────────────────────
// IMPORTANT: a combination missing from our small database may still be a real,
// well-known compound (FeO, HCN, C2H4, NaNO2 ...). The descriptions below are
// therefore deliberately general and never claim that a compound does not exist.
const isNoble = (e: ChemElement) => e.category === "noble-gas";
const isMetal = (e: ChemElement) =>
  ["alkali", "alkaline-earth", "transition", "post-transition", "lanthanide", "actinide"].includes(e.category);
const isHalogen = (e: ChemElement) => e.category === "halogen";
// Every element with atomic number above 83 is radioactive, as are technetium (43) and promethium (61).
const isRadioactive = (e: ChemElement) => e.z > 83 || e.z === 43 || e.z === 61;
// Stable (or practically stable) heavy metals: dense and often toxic.
const isHeavyStable = (e: ChemElement) => [80, 81, 82, 83].includes(e.z);

export function generateUnknown(atoms: Record<string, number>): string {
  const els = Object.keys(atoms)
    .map((s) => ELEMENT_BY_SYMBOL[s])
    .filter(Boolean);
  const syms = new Set(Object.keys(atoms));

  // A single element is not a compound.
  if (els.length === 1) {
    const e = els[0];
    return `Just ${e.name.toLowerCase()} on its own — an element, not a compound.${
      e.examples ? ` Examples: ${e.examples}.` : ""
    } Add a second element to see what it can form.`;
  }

  if (els.some(isNoble)) {
    if (els.every(isNoble))
      return "Noble gases are famously unreactive, so they do not normally combine with each other.";
    return "Noble gases very rarely form compounds, so this mix is unlikely to exist under normal conditions. A few exceptions, such as xenon fluorides, are made in specialised labs.";
  }

  const radioactive = els.find(isRadioactive);
  if (radioactive)
    return `Contains ${radioactive.name.toLowerCase()}, a radioactive element, so any compound of it would be radioactive too and handled only in specialised labs.`;

  const heavy = els.find(isHeavyStable);
  if (heavy)
    return `Contains ${heavy.name.toLowerCase()}, a dense heavy metal. Compounds of heavy metals are usually dense and are handled with care because many of them are toxic.`;

  const hasO = syms.has("O");
  const metals = els.filter(isMetal);
  const nonMetals = els.filter((e) => !isMetal(e));

  if (syms.has("C") && syms.has("H") && els.length === 2)
    return "Only carbon and hydrogen: a hydrocarbon. Hydrocarbons are the main ingredients of fuels, plastics and solvents.";

  if (syms.has("C") && syms.has("H") && hasO && els.length === 3)
    return "Carbon, hydrogen and oxygen are the building blocks of alcohols, acids, sugars and many other organic compounds.";

  // Metal(s) + oxygen only
  if (hasO && metals.length > 0 && nonMetals.length === 1)
    return "A metal oxide. Metal oxides are typically hard, high-melting solids found in minerals, ceramics, pigments and catalysts.";

  // Nitrogen + oxygen only
  if (syms.has("N") && hasO && els.length === 2)
    return "Nitrogen and oxygen form several gases (such as NO, NO₂ and N₂O) that matter for air quality and medicine.";

  // Metal + nitrogen + oxygen
  if (syms.has("N") && hasO && metals.length > 0 && nonMetals.length === 2)
    return "A metal together with nitrogen and oxygen often forms a nitrate or nitrite, salts used in fertilizers and food preservation.";

  // Metal + sulfur + oxygen
  if (syms.has("S") && hasO && metals.length > 0 && nonMetals.length === 2)
    return "A metal together with sulfur and oxygen often forms a sulfate or sulfite, salts found in minerals, detergents and industry.";

  // Metal + sulfur only
  if (syms.has("S") && metals.length > 0 && nonMetals.length === 1)
    return "A metal sulfide. Many metal sulfides occur as minerals and ores, such as galena and pyrite.";

  // Metal + halogen only
  if (metals.length > 0 && nonMetals.length === 1 && isHalogen(nonMetals[0]))
    return "A metal halide, a family of salts. Many of them dissolve in water and are used in industry and medicine.";

  // Metal + oxygen + hydrogen
  if (hasO && syms.has("H") && metals.length === 1 && els.length === 3)
    return "A metal together with oxygen and hydrogen often forms a hydroxide, a type of base used in cleaning products and industry.";

  // Non-metal + oxygen only
  if (hasO && metals.length === 0 && els.length === 2)
    return "An oxide of a non-metal. Such oxides are often gases (like CO₂ and SO₂) and many dissolve in water to form acids.";

  // Carbon + another non-metal
  if (syms.has("C") && metals.length === 0 && els.length === 2)
    return "Carbon bonded to another non-metal belongs to a large family of compounds, from gases like CO₂ to liquids like CS₂.";

  // Hydrogen + another non-metal
  if (syms.has("H") && metals.length === 0 && els.length === 2)
    return "A hydrogen compound of a non-metal. Familiar examples include water, ammonia and the hydrogen halides, many of them gases at room temperature.";

  // Metal + one non-metal (other than the cases above)
  if (metals.length >= 1 && nonMetals.length === 1 && els.length === 2)
    return "A compound of a metal and a non-metal. Such combinations are usually solids, from salts to hard ceramics.";

  if (syms.has("S"))
    return "Contains sulfur. Sulfur compounds are common in minerals and industry, and many have a strong smell.";

  if (els.length >= 4)
    return "A multi-element combination. Its properties depend on how the atoms bond and cannot be guessed from the formula alone.";

  return "We do not have details about this combination. Its properties would depend on how the atoms bond.";
}

export function pickAnimationForUnknown(atoms: Record<string, number>): AnimationType {
  const els = Object.keys(atoms)
    .map((s) => ELEMENT_BY_SYMBOL[s])
    .filter(Boolean);
  const syms = new Set(Object.keys(atoms));
  if (els.some(isNoble)) return "glow";
  if (syms.has("C") && syms.has("H")) return "flame";
  if (syms.has("N") && syms.has("O")) return "danger";
  if (syms.has("O")) return "bubble";
  if (els.some(isMetal)) return "crystal";
  return "sparkle";
}

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

// Rank used to write formulas the way chemists do: metals first, then metalloids, hydrogen,
// other non-metals, noble gases, Cl/Br/I, oxygen, and fluorine last (e.g. NaCl, PbO, NaNO2, XeF2, OF2).
const orderRank = (symbol: string): number => {
  const e = ELEMENT_BY_SYMBOL[symbol];
  if (!e) return 50;
  if (symbol === "F") return 12;
  if (symbol === "O") return 11;
  if (symbol === "H") return 7;
  switch (e.category) {
    case "alkali":
      return 0;
    case "alkaline-earth":
      return 1;
    case "lanthanide":
      return 2;
    case "actinide":
      return 3;
    case "transition":
      return 4;
    case "post-transition":
      return 5;
    case "metalloid":
      return 6;
    case "nonmetal":
      return 8;
    case "noble-gas":
      return 9;
    case "halogen":
      return 10;
    default:
      return 8;
  }
};

export function orderedSymbols(atoms: Record<string, number>): string[] {
  const keys = Object.keys(atoms);
  // Carbon compounds follow the Hill system: C, then H, then the rest alphabetically.
  if (keys.includes("C")) {
    const rest = keys.filter((k) => k !== "C" && k !== "H").sort((a, b) => a.localeCompare(b));
    return ["C", ...(keys.includes("H") ? ["H"] : []), ...rest];
  }
  // Binary hydrides of groups 13-15 are written with the other element first (NH3, PH3, SiH4).
  if (keys.length === 2 && keys.includes("H")) {
    const other = keys.find((k) => k !== "H")!;
    if (["B", "N", "P", "As", "Sb", "Si", "Ge"].includes(other)) return [other, "H"];
  }
  // Hydroxides are written metal, O, H (KOH, Ca(OH)2 style).
  if (keys.length === 3 && keys.includes("O") && keys.includes("H")) {
    const other = keys.find((k) => k !== "O" && k !== "H")!;
    const el = ELEMENT_BY_SYMBOL[other];
    if (
      el &&
      ["alkali", "alkaline-earth", "transition", "post-transition", "lanthanide", "actinide"].includes(el.category)
    )
      return [other, "O", "H"];
  }
  return keys.sort((a, b) => orderRank(a) - orderRank(b) || a.localeCompare(b));
}

export function mix(atoms: Record<string, number>): MixResult | null {
  const cleaned: Record<string, number> = {};
  for (const [s, n] of Object.entries(atoms)) if (n > 0) cleaned[s] = n;
  if (Object.keys(cleaned).length === 0) return null;

  const key = hillKey(cleaned);
  const exact = COMPOUND_BY_KEY[key] ?? null;

  // Not an exact match: check whether the atoms are exactly several copies of a known substance
  // (for example H4O2 is two molecules of water).
  let multiple = 1;
  let known: Compound | null = exact;
  if (!known) {
    const g = Object.values(cleaned).reduce((acc, n) => gcd(acc, n), 0);
    for (let k = 2; k <= g; k++) {
      if (g % k !== 0) continue;
      const reduced: Record<string, number> = {};
      for (const [s, n] of Object.entries(cleaned)) reduced[s] = n / k;
      const candidate = COMPOUND_BY_KEY[hillKey(reduced)];
      if (candidate) {
        known = candidate;
        multiple = k;
        break;
      }
    }
  }

  let display: Array<{ s: string; n: number }>;
  if (exact) {
    display = exact.display;
  } else {
    display = orderedSymbols(cleaned).map((s) => ({ s, n: cleaned[s] }));
  }

  return {
    formula: display,
    key: known ? known.key : key,
    known,
    multiple: known && multiple > 1 ? multiple : undefined,
    unknownDescription: known ? undefined : generateUnknown(cleaned),
    animation: known ? known.animation : pickAnimationForUnknown(cleaned),
  };
}

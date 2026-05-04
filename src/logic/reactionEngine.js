// Reaction Engine — barcha kimyoviy reaksiyalar va ularning mantiqi

export const reactions = [
  // ==================== PORTLOVCHI VA OLOVLI (EXOTERMIC) ====================
  {
    reactants: ["na", "h2o"],
    products: ["NaOH", "H₂↑"],
    equation: "2Na + 2H₂O → 2NaOH + H₂↑ + Q",
    effect: "explosion",
    category: "Metall + Suv (Xavfli)",
    message: "⚠️ PORTLASH! Natriy suv bilan shiddatli reaksiyaga kirishib, vodorodni yondirib yubordi. Ishqoriy muhit hosil bo'ldi.",
    colorResult: "rgba(255, 100, 50, 0.4)",
    visual: "explosion",
    temperature: "350°C"
  },
  {
    reactants: ["k", "h2o"],
    products: ["KOH", "H₂↑"],
    equation: "2K + 2H₂O → 2KOH + H₂↑ + Q",
    effect: "fire",
    category: "Metall + Suv (Juda Xavfli)",
    message: "⚠️ BINAFSHA ALANGA! Kaliy suv sirtida yugurib, binafsha rang alanga bilan yonmoqda. Idish juda qizib ketdi!",
    colorResult: "rgba(180, 100, 255, 0.3)",
    visual: "fire",
    temperature: "450°C"
  },
  {
    reactants: ["mg", "o2"],
    products: ["MgO"],
    equation: "2Mg + O₂ → 2MgO",
    effect: "explosion",
    category: "Yonish",
    message: "⚡ KO'ZNI QAMASHTIRUVCHI CHAQNASH! Magniy oq yorqin alanga bilan yondi. Magniy oksidi oq kukuni hosil bo'ldi.",
    colorResult: "rgba(255, 255, 255, 0.9)",
    visual: "explosion",
    temperature: "1000°C"
  },
  {
    reactants: ["c2h5oh", "o2"],
    products: ["CO₂", "H₂O"],
    equation: "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O",
    effect: "fire",
    category: "Yonish",
    message: "🔥 SPIRT YONISHI! Etil spirti ko'kish-sariq alanga bilan yonib, issiqlik ajratmoqda.",
    colorResult: "rgba(100, 150, 255, 0.2)",
    visual: "fire",
    temperature: "500°C"
  },

  // ==================== KO'PIK VA KATALIZ (FOAM) ====================
  {
    reactants: ["h2o2", "ki"],
    products: ["O₂↑", "H₂O"],
    equation: "2H₂O₂ →(KI) 2H₂O + O₂↑",
    effect: "catalytic",
    category: "Katalitik parchalanish",
    message: "🐘 FIL PASTASI! Kaliy yodid ta'sirida vodorod peroksid shiddatli parchalanib, ulkan ko'pik hosil qildi!",
    colorResult: "rgba(255, 255, 240, 0.6)",
    visual: "foam",
    temperature: "95°C"
  },
  {
    reactants: ["ch3cooh", "nahco3"],
    products: ["CH₃COONa", "CO₂↑", "H₂O"],
    equation: "CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂↑",
    effect: "gas_release",
    category: "Kislota + Tuz",
    message: "🌋 VULQON EFFEKTI! Sirka kislotasi va sodaning reaksiyasi natijasida karbonat angidrid gazi pishqirib chiqmoqda.",
    colorResult: "rgba(255, 255, 255, 0.5)",
    visual: "bubbling",
    temperature: "20°C"
  },

  // ==================== CHO'KMA (PRECIPITATION) ====================
  {
    reactants: ["pbno3_2", "ki"],
    products: ["PbI₂↓", "KNO₃"],
    equation: "Pb(NO₃)₂ + 2KI → PbI₂↓ + 2KNO₃",
    effect: "precipitation",
    category: "Oltin yomg'ir",
    message: "✨ OLTIN YOMG'IR! Sariq rangli yaltiroq qo'rg'oshin (II) yodid kristallari hosil bo'ldi.",
    colorResult: "#fbbf24",
    visual: "precipitation",
    temperature: "25°C"
  },
  {
    reactants: ["cuso4", "naoh"],
    products: ["Cu(OH)₂↓", "Na₂SO₄"],
    equation: "CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄",
    effect: "precipitation",
    category: "Cho'kma hosil bo'lishi",
    message: "💎 Mis (II) gidroksidining ko'k rangli sershirali cho'kmasi hosil bo'ldi.",
    colorResult: "#0ea5e9",
    visual: "precipitation",
    temperature: "15°C"
  },
  {
    reactants: ["fecl3", "naoh"],
    products: ["Fe(OH)₃↓", "NaCl"],
    equation: "FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl",
    effect: "precipitation",
    category: "Cho'kma hosil bo'lishi",
    message: "Temir (III) gidroksidining qizil-jigarrang cho'kmasi tushdi.",
    colorResult: "#92400e",
    visual: "precipitation",
    temperature: "18°C"
  },

  // ==================== GAZ VA RANG O'ZGARISHI ====================
  {
    reactants: ["hcl", "naoh"],
    products: ["NaCl", "H₂O"],
    equation: "HCl + NaOH → NaCl + H₂O",
    effect: "neutralization",
    category: "Neytrallanish",
    message: "Neytrallanish reaksiyasi! Kuchli kislota va ishqor bir-birini neytrallab, osh tuzi va suv hosil qildi.",
    colorResult: "rgba(240, 249, 255, 0.4)",
    visual: "bubbling",
    temperature: "45°C"
  },
  {
    reactants: ["cu", "hno3"],
    products: ["Cu(NO₃)₂", "NO₂↑", "H₂O"],
    equation: "Cu + 4HNO₃ → Cu(NO₃)₂ + 2NO₂↑ + 2H₂O",
    effect: "toxic_gas",
    category: "Oksidlanish-qaytarilish",
    message: "⚠️ ZAHARLI GAZ! Mis nitrat kislotada erib, qo'ng'ir rangli zaharli NO₂ gazini ajratmoqda. Eritma ko'k tusga kirdi.",
    colorResult: "#1e40af",
    visual: "toxic_smoke",
    temperature: "75°C"
  },
  {
    reactants: ["cao", "h2o"],
    products: ["Ca(OH)₂"],
    equation: "CaO + H₂O → Ca(OH)₂ + Q",
    effect: "none",
    category: "Gidratatsiya",
    message: "💨 OHAK SO'NDIRISH! Ohak suv bilan shiddatli reaksiyaga kirishib, bug' hosil qildi. Harorat juda yuqori!",
    colorResult: "rgba(255, 255, 255, 0.8)",
    visual: "smoke",
    temperature: "150°C"
  }
];

// Preset experiments
export const presetExperiments = [
  { id: "gold_rain", name: "Oltin Yomg'ir", emoji: "✨", description: "Sariq kristallar", substances: ["pbno3_2", "ki"] },
  { id: "elephant_toothpaste", name: "Fil Pastasi", emoji: "🐘", description: "Ulkan ko'pik", substances: ["h2o2", "ki"] },
  { id: "voluano", name: "Vulqon", emoji: "🌋", description: "CO2 chiqishi", substances: ["nahco3", "ch3cooh"] },
  { id: "na_fire", name: "Portlovchi Natriy", emoji: "💥", description: "Metall + Suv", substances: ["na", "h2o"] },
  { id: "k_fire", name: "Binafsha Kaliy", emoji: "🔥", description: "Kaliy + Suv", substances: ["k", "h2o"] },
  { id: "magnesium_flash", name: "Magniy Chaqnashi", emoji: "⚡", description: "Yorqin yonish", substances: ["mg", "o2"] }
];

export function combineSubstances(substanceIds) {
  if (!substanceIds || substanceIds.length === 0) return null;
  
  // Tartiblangan ID-larni solishtirish
  const sortedInput = [...substanceIds].sort();
  
  for (const reaction of reactions) {
    const sortedReactants = [...reaction.reactants].sort();
    if (JSON.stringify(sortedInput) === JSON.stringify(sortedReactants)) {
      return reaction;
    }
  }
  
  return {
    effect: "none",
    category: "Natija yo'q",
    equation: "—",
    message: "Ushbu moddalar o'zaro reaksiyaga kirishmadi yoki bu reaksiya hali bazaga qo'shilmagan.",
    colorResult: null,
    visual: "none",
    temperature: "25°C"
  };
}

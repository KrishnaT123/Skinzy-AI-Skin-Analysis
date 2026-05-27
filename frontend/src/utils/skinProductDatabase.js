const productsDB = [
  // --- CLEANSERS ---
  {
    id: "c1", step: "cleanser", approach: "Market available products", type: ["Oily", "Combination"],
    concern: ["Acne", "Pores"], budget: "₹200–₹500", name: "Salicylic Acid Daily Cleanser", brand: "Minimalist",
    active: "2% Salicylic Acid",
    desc: "A mild yet effective BHA cleanser that unclogs pores and reduces acne.",
    price: 299
  },
  {
    id: "c2", step: "cleanser", approach: "Natural / Ayurvedic", type: ["Normal", "Combination", "Oily"],
    concern: ["Acne", "Dullness"], budget: "₹200–₹500", name: "Neem & Tulsi Face Wash", brand: "Kama Ayurveda",
    active: "Neem Extract",
    desc: "A natural purifying face wash that controls breakouts and clarifies skin.",
    price: 395
  },
  {
    id: "c3", step: "cleanser", approach: "Dermatologist-approved / Clinical", type: ["Sensitive", "Dry", "Combination"],
    concern: ["Sensitivity", "Dryness"], budget: "₹200–₹500", name: "Gentle Skin Cleanser", brand: "Cetaphil",
    active: "Glycerin & Niacinamide",
    desc: "Non-irritating mild cleanser perfect for sensitive and dry skin types.",
    price: 333
  },
  {
    id: "c4", step: "cleanser", approach: "Market available products", type: ["Dry", "Normal"],
    concern: ["Dryness", "Dullness"], budget: "₹500–₹1000", name: "Hyaluronic Acid Cleanser", brand: "Plum",
    active: "Hyaluronic Acid",
    desc: "Hydrating face wash that cleanses without stripping moisture.",
    price: 550
  },
  {
    id: "c5", step: "cleanser", approach: "Dermatologist-approved / Clinical", type: ["Oily", "Acne"],
    concern: ["Acne", "Pores"], budget: "₹500–₹1000", name: "Effaclar Purifying Foaming Gel", brand: "La Roche-Posay",
    active: "Zinc PCA",
    desc: "Clinical-grade cleanser that purifies oily and acne-prone skin.",
    price: 950
  },

  // --- TONERS ---
  {
    id: "t1", step: "toner", approach: "Market available products", type: ["Oily", "Combination", "Acne"],
    concern: ["Pores", "Acne"], budget: "₹200–₹500", name: "Green Tea Alcohol-Free Toner", brand: "Plum",
    active: "Green Tea Extract",
    desc: "Clarifying toner that tightens pores and controls sebum.",
    price: 390
  },
  {
    id: "t2", step: "toner", approach: "Natural / Ayurvedic", type: ["All"],
    concern: ["Sensitivity", "Dryness"], budget: "₹200–₹500", name: "Pure Rose Water", brand: "Kama Ayurveda",
    active: "Rose Water",
    desc: "A natural astringent that balances and restores skin's pH level.",
    price: 450
  },
  {
    id: "t3", step: "toner", approach: "Dermatologist-approved / Clinical", type: ["Dry", "Sensitive"],
    concern: ["Dryness", "Sensitivity"], budget: "₹500–₹1000", name: "Centella Unscented Toner", brand: "Purito",
    active: "Centella Asiatica",
    desc: "Calming and hydrating toner for inflamed or sensitive skin.",
    price: 950
  },

  // --- SERUMS ---
  {
    id: "s1", step: "serum", approach: "Market available products", type: ["All"],
    concern: ["Pigmentation", "Dullness", "Uneven Tone"], budget: "₹500–₹1000", name: "10% Niacinamide Serum", brand: "Minimalist",
    active: "Niacinamide",
    desc: "Reduces blemishes and evens out skin tone while boosting barrier health.",
    price: 599
  },
  {
    id: "s2", step: "serum", approach: "Market available products", type: ["All"],
    concern: ["Dullness", "Tanning"], budget: "₹500–₹1000", name: "10% Vitamin C Face Serum", brand: "Plum",
    active: "Ethyl Ascorbic Acid (Vit C)",
    desc: "Brightens dull skin and fades hyperpigmentation.",
    price: 790
  },
  {
    id: "s3", step: "serum", approach: "Dermatologist-approved / Clinical", type: ["Acne", "Oily"],
    concern: ["Acne", "Pores"], budget: "₹1000–₹2000", name: "BHA Blackhead Power Liquid", brand: "COSRX",
    active: "4% Betaine Salicylate",
    desc: "Chemical exfoliant to unclog pores and clear acne.",
    price: 1590
  },
  {
    id: "s4", step: "serum", approach: "Natural / Ayurvedic", type: ["Dry", "Normal"],
    concern: ["Aging", "Dullness"], budget: "₹1000–₹2000", name: "Kumkumadi Tailam", brand: "Kama Ayurveda",
    active: "Saffron & Lotus",
    desc: "Ayurvedic night serum for glowing and youthful skin.",
    price: 1895
  },

  // --- MOISTURIZERS ---
  {
    id: "m1", step: "moisturizer", approach: "Market available products", type: ["Oily", "Combination"],
    concern: ["Acne", "General"], budget: "₹200–₹500", name: "Oil-Free Moisturizer", brand: "Plum",
    active: "Squalane",
    desc: "Lightweight, non-comedogenic hydration for oily skin.",
    price: 350
  },
  {
    id: "m2", step: "moisturizer", approach: "Dermatologist-approved / Clinical", type: ["Dry", "Sensitive"],
    concern: ["Dryness", "Sensitivity"], budget: "₹200–₹500", name: "Moisturising Cream", brand: "Cerave",
    active: "Ceramides",
    desc: "Restores the protective skin barrier with essential ceramides.",
    price: 499
  },
  {
    id: "m3", step: "moisturizer", approach: "Natural / Ayurvedic", type: ["Dry", "Normal"],
    concern: ["Dryness", "Dullness"], budget: "₹500–₹1000", name: "Eladi Hydrating Face Cream", brand: "Kama Ayurveda",
    active: "Coconut Milk & Sesame",
    desc: "Deeply hydrating Ayurvedic face cream.",
    price: 895
  },
  {
    id: "m4", step: "moisturizer", approach: "Dermatologist-approved / Clinical", type: ["Oily", "Combination"],
    concern: ["Acne", "Pores"], budget: "₹1000–₹2000", name: "Sebium Hydra", brand: "Bioderma",
    active: "Fluidactiv™ patent",
    desc: "Nourishing and intensive rehydrating care for acne-prone skin.",
    price: 1250
  },

  // --- SUNSCREENS ---
  {
    id: "su1", step: "sunscreen", approach: "Market available products", type: ["All"],
    concern: ["Tanning", "Pigmentation"], budget: "₹200–₹500", name: "SPF 50 PA++++ Sunscreen", brand: "Minimalist",
    active: "Tinosorb M",
    desc: "Broad-spectrum protection without white cast.",
    price: 399
  },
  {
    id: "su2", step: "sunscreen", approach: "Dermatologist-approved / Clinical", type: ["Sensitive", "Dry"],
    concern: ["Sensitivity", "Tanning"], budget: "₹500–₹1000", name: "UV Doux Silicone Sunscreen", brand: "Brinton",
    active: "Zinc Oxide & Titanium Dioxide",
    desc: "Dermatologist recommended matte finish sunscreen.",
    price: 699
  },
  {
    id: "su3", step: "sunscreen", approach: "Dermatologist-approved / Clinical", type: ["Oily", "Acne"],
    concern: ["Acne", "Tanning"], budget: "₹500–₹1000", name: "Acne-UV Gel SPF 50", brand: "IPCA",
    active: "UVA/UVB Filters",
    desc: "Oil-free gel sunscreen specifically for acne-prone skin.",
    price: 850
  },
  {
    id: "su4", step: "sunscreen", approach: "Natural / Ayurvedic", type: ["All"],
    concern: ["Tanning"], budget: "₹500–₹1000", name: "Natural Sun Peotection", brand: "Kama Ayurveda",
    active: "Zinc Oxide",
    desc: "Mineral sunscreen formulated with natural oils.",
    price: 995
  }
];

export const getRoutineRecommendations = (profile, rawQuiz) => {
  if (!profile) return { morning: [], night: [] };

  const preferredApproach = rawQuiz['5'] || "Market available products";
  const preferredBudget = rawQuiz['11'] || "₹500–₹1000";
  const routineSteps = rawQuiz['10'] || "Balanced (4–5 steps)";

  const isMinimal = routineSteps.includes("Minimal");
  const isFull = routineSteps.includes("Full");

  const filterProduct = (stepType, mustHaveConcern = false) => {
    let filtered = productsDB.filter(p => p.step === stepType);
    
    // 1. Approach Match
    const approachMatch = filtered.filter(p => p.approach === preferredApproach);
    if (approachMatch.length > 0) filtered = approachMatch;

    // 2. Budget Match
    const budgetMatch = filtered.filter(p => p.budget === preferredBudget || preferredBudget.includes("No budget limit"));
    if (budgetMatch.length > 0) filtered = budgetMatch;

    // 3. Skin Type Match
    const typeMatch = filtered.filter(p => p.type.includes(profile.skinType) || p.type.includes("All"));
    if (typeMatch.length > 0) filtered = typeMatch;

    // 4. Concern Match
    if (mustHaveConcern) {
      const concernMatch = filtered.filter(p => profile.concerns.some(c => p.concern.includes(c)) || p.concern.includes("General"));
      if (concernMatch.length > 0) filtered = concernMatch;
    }

    // Default return
    return filtered.length > 0 ? filtered[0] : productsDB.find(p => p.step === stepType) || null;
  };

  const AM = [];
  const PM = [];

  // Always Cleanse
  const cleanser = filterProduct("cleanser", false);
  if (cleanser) {
    AM.push(cleanser);
    PM.push(cleanser);
  }

  // Toner (Optional, skip if minimal)
  if (!isMinimal) {
    const toner = filterProduct("toner", false);
    if (toner) {
      AM.push(toner);
      PM.push(toner);
    }
  }

  // Serum (Skip if minimal unless treating specific concerns heavily)
  const serum = filterProduct("serum", true);
  if (serum && !isMinimal) {
    // Some serums like Vit C are AM, some like Retinol are PM
    if (serum.active.includes("Vit C") || serum.active.includes("Vitamin C")) {
      AM.push(serum);
    } else if (serum.active.includes("Retinol") || serum.active.includes("AHA")) {
      PM.push(serum);
    } else {
      PM.push(serum); // default to PM for general serums
    }
  }

  // Moisturizer
  const moisturizer = filterProduct("moisturizer", false);
  if (moisturizer) {
    AM.push(moisturizer);
    PM.push(moisturizer);
  }

  // Sunscreen (AM Only)
  const sunscreen = filterProduct("sunscreen", false);
  if (sunscreen) {
    AM.push(sunscreen);
  }

  // Generate unique notes for why it was recommended
  const addWhyToProduct = (product, isAm) => {
      const why = profile.concerns.some(c => product.concern.includes(c)) 
        ? `Contains ${product.active} to target your ${profile.concerns.find(c => product.concern.includes(c)).toLowerCase()}.`
        : `Suitable for your ${profile.skinType.toLowerCase()} skin.`;
      
      return { ...product, whyRecommended: why, routineTime: isAm ? 'am' : 'pm' };
  };

  return {
    morning: AM.map(p => addWhyToProduct(p, true)),
    night: PM.map(p => addWhyToProduct(p, false)),
    preferredApproach,
    preferredBudget
  };
};

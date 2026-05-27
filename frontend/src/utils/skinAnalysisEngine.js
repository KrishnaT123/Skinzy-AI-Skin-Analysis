export const analyzeSkin = (quizResults) => {
  if (!quizResults) return null;

  // 1. Determine Skin Type (Q1)
  const q1 = quizResults[1] || "";
  let skinType = "Combination";
  if (q1.includes("oily")) skinType = "Oily";
  else if (q1.includes("Tight")) skinType = "Dry";
  else if (q1.includes("Comfortable")) skinType = "Normal";
  else if (q1.includes("irritated")) skinType = "Sensitive";

  // 2. Determine Sensitivity (Q3 + Q12)
  const q3 = quizResults[3] || "";
  const q12 = quizResults[12] || [];
  let sensitivityLevel = "Low";
  if (q3.includes("Very sensitive") || q1.includes("irritated")) sensitivityLevel = "High";
  else if (q3.includes("Slightly sensitive")) sensitivityLevel = "Medium";

  // 3. Process Concerns (Q2 + Q12)
  const concerns = [];
  const q2 = quizResults[2] || [];
  if (Array.isArray(q2)) {
    q2.forEach(c => {
      if (c.includes("Acne")) concerns.push("Acne");
      if (c.includes("Pigmentation") || c.includes("Dark spots")) concerns.push("Pigmentation");
      if (c.includes("Tanning")) concerns.push("Tanning");
      if (c.includes("Dullness")) concerns.push("Dullness");
      if (c.includes("Uneven")) concerns.push("Uneven Tone");
      if (c.includes("Dry")) concerns.push("Dryness");
      if (c.includes("Fine lines")) concerns.push("Aging");
      if (c.includes("Open pores")) concerns.push("Pores");
      if (c.includes("Sensitive")) concerns.push("Sensitivity");
    });
  }
  
  if (Array.isArray(q12)) {
     if (q12.some(item => item.includes("Hormonal") || item.includes("PCOS"))) {
         if (!concerns.includes("Acne")) concerns.push("Acne");
         concerns.push("Hormonal Breakouts");
     }
     if (q12.some(item => item.includes("tanning"))) {
         if (!concerns.includes("Tanning")) concerns.push("Tanning");
     }
  }

  // 4. Calculate Health Score
  // Start at 90, deduct for concerns, lifestyle
  let score = 90;
  score -= concerns.length * 5;

  const q6 = quizResults[6] || ""; // Outdoors
  if (q6.includes("3–5") || q6.includes("Mostly outdoors")) score -= 5;
  
  const q7 = quizResults[7] || ""; // Pollution
  if (q7.includes("High")) score -= 5;
  
  const q8 = quizResults[8] || ""; // Sun
  if (q8.includes("High")) score -= 5;

  const q9 = quizResults[9] || ""; // Consistency
  if (q9.includes("miss sometimes")) score -= 5;
  else if (q9.includes("starting")) score -= 10;
  else if (q9.includes("only use face wash")) score -= 15;

  score = Math.max(30, Math.min(100, score)); // Clamp between 30 and 100

  // 5. Ingredient Compatibility
  const avoidList = [];
  const q4 = quizResults[4] || []; // Avoid ingredients
  if (Array.isArray(q4)) {
    q4.forEach(i => {
      if (!i.includes("None")) avoidList.push(i);
    });
  }
  if (sensitivityLevel === "High") {
    if (!avoidList.includes("Fragrance")) avoidList.push("Fragrance");
    if (!avoidList.includes("Alcohol")) avoidList.push("Alcohol");
    if (!avoidList.includes("Essential oils")) avoidList.push("Essential oils");
  }

  const recommendedList = [];
  const approach = quizResults[5] || "";
  
  if (approach.includes("Natural")) {
    if (skinType === "Oily" || concerns.includes("Acne")) recommendedList.push("Neem", "Tea Tree", "Turmeric");
    if (skinType === "Dry" || concerns.includes("Dryness")) recommendedList.push("Aloe Vera", "Honey", "Kumkumadi");
    if (concerns.includes("Pigmentation")) recommendedList.push("Saffron", "Licorice Extract", "Papaya");
    recommendedList.push("Rose Water", "Sandalwood");
  } else {
    if (skinType === "Oily" || concerns.includes("Acne")) recommendedList.push("Salicylic Acid", "Niacinamide", "Zinc PCA");
    if (skinType === "Dry" || concerns.includes("Dryness")) recommendedList.push("Hyaluronic Acid", "Ceramides", "Glycerin");
    if (concerns.includes("Pigmentation") || concerns.includes("Tanning") || concerns.includes("Dullness")) {
      recommendedList.push("Vitamin C", "Alpha Arbutin", "Kojic Acid");
    }
    if (concerns.includes("Aging")) recommendedList.push("Retinol", "Peptides");
    if (skinType === "Sensitive" || sensitivityLevel === "High") recommendedList.push("Centella Asiatica (Cica)", "Allantoin");
  }

  // 6. Generative Insight
  const mainConcern = concerns[0] || "maintaining skin health";
  const insight = `Based on your responses, you have ${skinType.toLowerCase()} skin with a tendency towards ${mainConcern.toLowerCase()}. Your sensitivity level is ${sensitivityLevel.toLowerCase()}, meaning we need to be ${sensitivityLevel === "High" ? "extremely careful" : "mindful"} with active ingredients. We recommend focusing on hydration and barrier repair while gently targeting your primary concerns.`;

  return {
    skinType,
    sensitivityLevel,
    concerns: concerns.length ? concerns : ["General Maintenance"],
    healthScore: score,
    ingredients: {
      recommended: [...new Set(recommendedList)].slice(0, 5),
      avoid: [...new Set(avoidList)]
    },
    insight,
    rawQuiz: quizResults
  };
};

/**
 * mlModel.js - Industry-Level Recommendation Ranking Module
 * Approach: Probabilistic Feature Matching & Scoring System
 * Features: Personalization, Feedback Weights, Controlled Variation, Top N Ranking
 */

const { getFeedbackWeights } = require('./feedback');

// FAKE DATASET (Fallback Training Data if global catalog is empty)
const fallbackDataset = [
    // --- OILY ---
    // Acne
    { product_name: "Salicylic Acid Cleanser", product_type: "Cleanser", skin_type: "oily", concern: "acne" },
    { product_name: "Benzoyl Peroxide Spot Treatment", product_type: "Treatment", skin_type: "oily", concern: "acne" },
    { product_name: "Clarifying Clay Mask", product_type: "Mask", skin_type: "oily", concern: "acne" },
    { product_name: "Oil-Free Mattifying Moisturizer", product_type: "Moisturizer", skin_type: "oily", concern: "acne" },
    // Pigmentation
    { product_name: "Vitamin C Brightening Serum", product_type: "Serum", skin_type: "oily", concern: "pigmentation" },
    { product_name: "Alpha Arbutin Dark Spot Gel", product_type: "Treatment", skin_type: "oily", concern: "pigmentation" },
    { product_name: "Niacinamide 10% Toner", product_type: "Toner", skin_type: "oily", concern: "pigmentation" },
    // Hydration
    { product_name: "Lightweight Gel Moisturizer", product_type: "Moisturizer", skin_type: "oily", concern: "hydration" },
    { product_name: "Hyaluronic Acid Water Gel", product_type: "Serum", skin_type: "oily", concern: "hydration" },
    { product_name: "Hydrating Mist", product_type: "Toner", skin_type: "oily", concern: "hydration" },
    // Aging
    { product_name: "Retinol 0.5% Serum", product_type: "Serum", skin_type: "oily", concern: "aging" },
    { product_name: "Peptide Firming Gel", product_type: "Treatment", skin_type: "oily", concern: "aging" },
    { product_name: "Antioxidant Night Cream", product_type: "Cream", skin_type: "oily", concern: "aging" },
    // Redness
    { product_name: "Centella Calming Gel", product_type: "Moisturizer", skin_type: "oily", concern: "redness" },
    { product_name: "Green Tea Soothing Toner", product_type: "Toner", skin_type: "oily", concern: "redness" },
    { product_name: "Aloe Vera Lightweight Mask", product_type: "Mask", skin_type: "oily", concern: "redness" },

    // --- DRY ---
    // Acne
    { product_name: "Gentle Salicylic Acid Wash", product_type: "Cleanser", skin_type: "dry", concern: "acne" },
    { product_name: "Azelaic Acid Suspension", product_type: "Treatment", skin_type: "dry", concern: "acne" },
    { product_name: "Hydrating Pimple Patches", product_type: "Treatment", skin_type: "dry", concern: "acne" },
    // Pigmentation
    { product_name: "Vitamin C + E Serum", product_type: "Serum", skin_type: "dry", concern: "pigmentation" },
    { product_name: "Lactic Acid 5% Exfoliator", product_type: "Treatment", skin_type: "dry", concern: "pigmentation" },
    { product_name: "Brightening Ceramide Cream", product_type: "Cream", skin_type: "dry", concern: "pigmentation" },
    // Hydration
    { product_name: "Hyaluronic Acid Moisturizer", product_type: "Moisturizer", skin_type: "dry", concern: "hydration" },
    { product_name: "Squalane Hydrating Oil", product_type: "Face Oil", skin_type: "dry", concern: "hydration" },
    { product_name: "Deep Moisture Barrier Cream", product_type: "Cream", skin_type: "dry", concern: "hydration" },
    { product_name: "Glycerin Hydrating Toner", product_type: "Toner", skin_type: "dry", concern: "hydration" },
    // Aging
    { product_name: "Retinol Enriched Night Cream", product_type: "Cream", skin_type: "dry", concern: "aging" },
    { product_name: "Collagen Plumping Serum", product_type: "Serum", skin_type: "dry", concern: "aging" },
    { product_name: "Nourishing Eye Cream", product_type: "Cream", skin_type: "dry", concern: "aging" },
    // Redness
    { product_name: "Colloidal Oatmeal Soothing Cream", product_type: "Cream", skin_type: "dry", concern: "redness" },
    { product_name: "Cica Rescue Butter", product_type: "Moisturizer", skin_type: "dry", concern: "redness" },
    { product_name: "Calming Rose Water Mist", product_type: "Toner", skin_type: "dry", concern: "redness" },

    // --- COMBINATION ---
    // Acne
    { product_name: "Niacinamide Serum", product_type: "Serum", skin_type: "combination", concern: "acne" },
    { product_name: "BHA Exfoliating Liquid", product_type: "Toner", skin_type: "combination", concern: "acne" },
    { product_name: "Balancing Foaming Cleanser", product_type: "Cleanser", skin_type: "combination", concern: "acne" },
    // Pigmentation
    { product_name: "Tranexamic Acid Serum", product_type: "Serum", skin_type: "combination", concern: "pigmentation" },
    { product_name: "Brightening AHA Peel", product_type: "Treatment", skin_type: "combination", concern: "pigmentation" },
    { product_name: "Turmeric Clay Mask", product_type: "Mask", skin_type: "combination", concern: "pigmentation" },
    // Hydration
    { product_name: "Water-based Gel Cream", product_type: "Moisturizer", skin_type: "combination", concern: "hydration" },
    { product_name: "Birch Juice Hydrating Essence", product_type: "Essence", skin_type: "combination", concern: "hydration" },
    { product_name: "Propolis Ampoule", product_type: "Serum", skin_type: "combination", concern: "hydration" },
    // Aging
    { product_name: "Bakuchiol Alternative Serum", product_type: "Serum", skin_type: "combination", concern: "aging" },
    { product_name: "Peptides + Ceramides Cream", product_type: "Cream", skin_type: "combination", concern: "aging" },
    { product_name: "Firming Sleeping Mask", product_type: "Mask", skin_type: "combination", concern: "aging" },
    // Redness
    { product_name: "Mugwort Calming Essence", product_type: "Essence", skin_type: "combination", concern: "redness" },
    { product_name: "Heartleaf Soothing Toner", product_type: "Toner", skin_type: "combination", concern: "redness" },
    { product_name: "Barrier Repair Gel", product_type: "Moisturizer", skin_type: "combination", concern: "redness" },

    // --- SENSITIVE ---
    // Acne
    { product_name: "Sulfur Spot Treatment", product_type: "Treatment", skin_type: "sensitive", concern: "acne" },
    { product_name: "PHA Gentle Exfoliating Toner", product_type: "Toner", skin_type: "sensitive", concern: "acne" },
    { product_name: "Zinc PCA Serum", product_type: "Serum", skin_type: "sensitive", concern: "acne" },
    // Pigmentation
    { product_name: "Licorice Root Extract Serum", product_type: "Serum", skin_type: "sensitive", concern: "pigmentation" },
    { product_name: "Gentle Mandelic Acid Serum", product_type: "Treatment", skin_type: "sensitive", concern: "pigmentation" },
    { product_name: "Brightening Centella Cream", product_type: "Cream", skin_type: "sensitive", concern: "pigmentation" },
    // Hydration
    { product_name: "Panthenol B5 Serum", product_type: "Serum", skin_type: "sensitive", concern: "hydration" },
    { product_name: "Oat Amino Acid Cleanser", product_type: "Cleanser", skin_type: "sensitive", concern: "hydration" },
    { product_name: "Hypoallergenic Moisture Cream", product_type: "Cream", skin_type: "sensitive", concern: "hydration" },
    // Aging
    { product_name: "Gentle Retinyl Palmitate Serum", product_type: "Serum", skin_type: "sensitive", concern: "aging" },
    { product_name: "Soothing Peptide Cream", product_type: "Cream", skin_type: "sensitive", concern: "aging" },
    { product_name: "Antioxidant Calming Oil", product_type: "Face Oil", skin_type: "sensitive", concern: "aging" },
    // Redness
    { product_name: "Centella Asiatica Cream", product_type: "Cream", skin_type: "sensitive", concern: "redness" },
    { product_name: "Azelaic Acid 10% Gel", product_type: "Treatment", skin_type: "sensitive", concern: "redness" },
    { product_name: "Calming Chamomile Toner", product_type: "Toner", skin_type: "sensitive", concern: "redness" },
    { product_name: "Allantoin Soothing Barrier Balm", product_type: "Balm", skin_type: "sensitive", concern: "redness" },

    // --- NORMAL ---
    // Acne
    { product_name: "Glycolic Acid Cleanser", product_type: "Cleanser", skin_type: "normal", concern: "acne" },
    { product_name: "Tea Tree Target Oil", product_type: "Treatment", skin_type: "normal", concern: "acne" },
    { product_name: "Clarifying Charcoal Mask", product_type: "Mask", skin_type: "normal", concern: "acne" },
    // Pigmentation
    { product_name: "Vitamin C 15% Serum", product_type: "Serum", skin_type: "normal", concern: "pigmentation" },
    { product_name: "Kojic Acid Brightening Cream", product_type: "Cream", skin_type: "normal", concern: "pigmentation" },
    { product_name: "Glycolic Acid Toning Solution", product_type: "Toner", skin_type: "normal", concern: "pigmentation" },
    // Hydration
    { product_name: "Daily Hydrating Lotion", product_type: "Moisturizer", skin_type: "normal", concern: "hydration" },
    { product_name: "Mineral Water Face Mist", product_type: "Toner", skin_type: "normal", concern: "hydration" },
    { product_name: "Hyaluronic Acid Booster", product_type: "Serum", skin_type: "normal", concern: "hydration" },
    // Aging
    { product_name: "Retinol 1% Serum", product_type: "Serum", skin_type: "normal", concern: "aging" },
    { product_name: "Multi-Peptide Complex", product_type: "Serum", skin_type: "normal", concern: "aging" },
    { product_name: "Rich Antioxidant Night Cream", product_type: "Cream", skin_type: "normal", concern: "aging" },
    // Redness
    { product_name: "Green Tea Balancing Cream", product_type: "Cream", skin_type: "normal", concern: "redness" },
    { product_name: "Aloe Soothing Essence", product_type: "Essence", skin_type: "normal", concern: "redness" },
    { product_name: "Cucumber Cooling Mask", product_type: "Mask", skin_type: "normal", concern: "redness" }
];

// DATA PREPROCESSING
function preprocessInput(input) {
    return {
        skin_type: input.skin_type ? input.skin_type.toLowerCase().trim() : "normal",
        concern: input.main_concern ? input.main_concern.toLowerCase().trim() : "hydration"
    };
}

/**
 * Advanced Ranking Algorithm
 * @param {Array} catalog - The list of products to rank
 * @param {Object} targetFeatures - The user's parsed inputs
 * @returns {Array} - Ranked items with scores
 */
function rankItems(catalog, targetFeatures) {
    const scoredItems = [];

    // Max possible score for base matching (skin_type match: 2 + concern match: 3)
    const MAX_BASE_SCORE = 5;

    catalog.forEach(item => {
        let score = 0;
        
        // Ensure properties exist safely
        const itemSkinType = (item.skin_type || "").toLowerCase();
        const itemConcern = (item.concern || "").toLowerCase();
        const itemName = item.product_name || item.name || "Unknown Product";
        
        // 1. Core Feature Matching
        // Partial or exact match for skin type
        if (itemSkinType === targetFeatures.skin_type) {
            score += 4;
        }
        // Partial or exact match for concern
        if (itemConcern === targetFeatures.concern) {
            score += 5; // higher weight for exact match
        }

        if (itemConcern !== targetFeatures.concern) {
            score -= 2;
        }

        // 2. Personalization / Feedback Weights
        // If other users liked/disliked this, it affects the score dynamically
        const feedbackWeight = getFeedbackWeights(itemName);
        score += feedbackWeight;

        // 3. Controlled Variation (Jitter)
        // Avoid returning the exact same order every time for tied scores.
        // Adds a small random float between 0.0 and 0.5
        const variation = Math.random() * 0.5;
        score += variation;

        // Calculate relevance percentage
        // (Ignoring feedback inflation for base relevance calculation)
        const relevanceBase = Math.min((score - variation - feedbackWeight) / MAX_BASE_SCORE, 1.0);
        const relevancePercentage = Math.round(Math.max(relevanceBase, 0) * 100);

        if (score > 0) {
            scoredItems.push({
                item: item,
                score: score,
                relevance_score: `${relevancePercentage}%`,
                feedback_impact: feedbackWeight !== 0 ? `Adjusted by ${feedbackWeight} based on feedback.` : "No feedback adjustments."
            });
        }
    });

    // Sort by descending score
    scoredItems.sort((a, b) => b.score - a.score);

    return scoredItems;
}

// MAIN EXPORT FUNCTION
function getMLPrediction(input, globalData) {
    // 1. Preprocess
    const cleanInput = preprocessInput(input);
    
    // 2. Determine Dataset
    // If real products are provided, use them; otherwise use fallback
    const datasetToUse = (globalData && globalData.products && globalData.products.length > 0) 
                         ? globalData.products 
                         : fallbackDataset;

    // 3. Rank
    const rankedResults = rankItems(datasetToUse, cleanInput);

    // 4. Extract Top 5
    const top5 = rankedResults.slice(0, 5);

    // 5. Build System Evaluation Metric
    const averageRelevance = top5.length > 0 
        ? Math.round(top5.reduce((acc, curr) => acc + parseFloat(curr.relevance_score), 0) / top5.length) 
        : 0;

    return {
        system_evaluation: {
            status: top5.length > 0 ? "SUCCESS" : "NO_STRONG_MATCHES",
            top_5_average_relevance: `${averageRelevance}%`,
            dataset_size: datasetToUse.length
        },
        user_profile: cleanInput,
        ranked_recommendations: top5
    };
}

module.exports = {
    getMLPrediction
};

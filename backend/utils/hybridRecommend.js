/**
 * hybridRecommend.js - Industry-Level Hybrid AI System
 * Orchestrates rule-based logic, ML ranking, and Gemini Generative AI.
 */

// Fallback for rule-based recommendations
let getRecommendations;
try {
    const recommendModule = require('./recommend.js');
    getRecommendations = recommendModule.getRecommendations || function() { return []; };
} catch (e) {
    getRecommendations = () => { return [{ type: "rule-based", item: "Basic Moisturizer" }]; };
}

const { getMLPrediction } = require('./mlModel.js');

/**
 * Merges standard recommendations with the new ML Ranking engine.
 * @param {Object} input - { skin_type, main_concern }
 * @param {Object} data - globalData { products, remedies, dermats }
 */
function getFinalRecommendations(input, data) {
    console.log("--- Starting Hybrid AI Ranking ---");

    // STEP 1: Legacy Rule-Based System
    const standardRecs = getRecommendations(input, data);

    // STEP 2: Advanced ML Ranking Engine
    const mlRankingResult = getMLPrediction(input, data);

    // Get the top recommended item for the action plan
    const topItem = mlRankingResult.ranked_recommendations.length > 0 
        ? mlRankingResult.ranked_recommendations[0].item 
        : { product_name: "Gentle Cleanser" };
        
    const topItemName = topItem.product_name || topItem.name || "Gentle Cleanser";

    // STEP 3: Merge into final Hybrid Output
    const hybridResult = {
        user_profile: mlRankingResult.user_profile,
        system_health: mlRankingResult.system_evaluation,
        rule_based_recommendations: standardRecs,
        ai_ranked_insights: mlRankingResult.ranked_recommendations,
        action_plan: `Based on your profile, we highly recommend starting with ${topItemName} to target ${input.main_concern}.`
    };

    console.log("--- Hybrid AI Ranking Complete ---");
    return hybridResult;
}

// ---------------------------------------------------------
// GEMINI AI INTEGRATION (Structured Output)
// ---------------------------------------------------------
/**
 * Calls Gemini and forces it to return structured JSON.
 */
async function callGeminiAIDermatologist(input, hybridData) {
    const { GoogleGenerativeAI } = require("@google/generative-ai");
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    // Using flash model for speed and cost efficiency
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // Extract top recommended items for context
    const topItems = hybridData.ai_ranked_insights.slice(0, 3).map(r => r.item.product_name || r.item.name).join(', ');

    const prompt = `
    You are an expert AI Dermatologist.
    User Profile:
    - Skin Type: ${input.skin_type}
    - Main Concern: ${input.main_concern}
    
    Our ML Ranking Engine recommends these top products: ${topItems}.
    
    Provide your expert advice. YOU MUST RETURN ONLY VALID JSON IN THE EXACT FORMAT BELOW. 
    DO NOT WRAP IN MARKDOWN (No \`\`\`json). NO EXTRA TEXT.

    {
      "routine": [
         "Morning: <step>",
         "Night: <step>"
      ],
      "categories": ["<recommended category 1>", "<recommended category 2>"],
      "home_remedies": ["<remedy 1>", "<remedy 2>"],
      "needs_dermatologist": true,
      "dermatologist_reason": "<Why they need a doctor, or leave empty if false>"
    }
    `;

    try {
        const result = await model.generateContent(prompt);
        let text = result.response.text().trim();
        
        // Clean up markdown formatting if Gemini accidentally adds it
        if (text.startsWith("```json")) {
            text = text.replace(/^```json/, "").replace(/```$/, "").trim();
        } else if (text.startsWith("```")) {
            text = text.replace(/^```/, "").replace(/```$/, "").trim();
        }

        // Parse into a JS object
        return JSON.parse(text);
    } catch (e) {
        console.error("Gemini API Error or Parsing Failed:", e);
        return {
            error: "Unable to connect to the AI dermatologist or invalid JSON.",
            routine: ["Cleanse gently twice a day.", "Use sunscreen in the morning."],
            needs_dermatologist: false
        };
    }
}

module.exports = {
    getFinalRecommendations,
    callGeminiAIDermatologist
};

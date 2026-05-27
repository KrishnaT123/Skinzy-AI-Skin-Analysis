export const fetchAIInsights = async (profile, rawQuiz) => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  
  if (!apiKey) {
    console.warn("VITE_GEMINI_API_KEY not found. Using deterministic fallback.");
    return null; // Return null so the calling function knows to use the fallback
  }

  const prompt = `
    You are an expert dermatologist API. Analyze this user's skin profile and give personalized advice.
    Skin Type: ${profile.skinType}
    Sensitivity: ${profile.sensitivityLevel}
    Main Concerns: ${profile.concerns.join(", ")}
    Health Score: ${profile.healthScore}/100
    
    Raw Quiz Answers (For Context):
    Q5 (Approach): ${rawQuiz['5'] || 'Unknown'}
    Q6 (Time Outdoors): ${rawQuiz['6'] || 'Unknown'}
    Q7 (Pollution Level): ${rawQuiz['7'] || 'Unknown'}
    Q9 (Consistency): ${rawQuiz['9'] || 'Unknown'}
    Q11 (Budget): ${rawQuiz['11'] || 'Unknown'}
    
    Please provide a concise JSON response with NO markdown formatting, just raw JSON:
    {
      "insight": "A personalized 2-3 sentence paragraph explaining their skin profile and what their primary focus should be.",
      "routineTips": [
        "Tip 1 tailored to their consistency and outdoor time",
        "Tip 2 tailored to their specific concerns"
      ],
      "ingredients": {
        "recommended": [
           {"name": "Ingredient 1", "reason": "Why it helps their specific concern"}
        ],
        "avoid": [
           {"name": "Ingredient 1", "reason": "Why to avoid based on sensitivity"}
        ]
      }
    }
  `;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: prompt }]
        }],
        generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API Error: ${response.status}`);
    }

    const data = await response.json();
    const textOutput = data.candidates[0].content.parts[0].text;
    
    // Clean up potential markdown blocks if the AI ignored the 'no markdown' instruction
    let jsonStr = textOutput.trim();
    if (jsonStr.startsWith("```json")) {
        jsonStr = jsonStr.replace(/^```json/, "");
        jsonStr = jsonStr.replace(/```$/, "");
    } else if (jsonStr.startsWith("```")) {
        jsonStr = jsonStr.replace(/^```/, "");
        jsonStr = jsonStr.replace(/```$/, "");
    }
    
    return JSON.parse(jsonStr.trim());
  } catch (error) {
    console.error("Failed to fetch AI insights:", error);
    return null;
  }
};

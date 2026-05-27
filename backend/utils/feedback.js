/**
 * feedback.js - Simple Feedback System
 * Adjusts recommendations based on user likes/dislikes.
 */

const fs = require('fs');
const path = require('path');

// Path to a simple JSON file to store feedback
const feedbackFile = path.join(__dirname, 'feedback_data.json');

// Initialize file if it doesn't exist
if (!fs.existsSync(feedbackFile)) {
    fs.writeFileSync(feedbackFile, JSON.stringify({ likes: {}, dislikes: {} }, null, 2));
}

/**
 * Save user feedback
 * @param {Object} userInput - { user_id, skin_type }
 * @param {String} item - The recommended category or product name
 * @param {Boolean} isPositive - true for like, false for dislike
 */
function saveFeedback(userInput, item, isPositive) {
    const data = JSON.parse(fs.readFileSync(feedbackFile, 'utf8'));

    if (isPositive) {
        if (!data.likes[item]) data.likes[item] = 0;
        data.likes[item] += 1;
    } else {
        if (!data.dislikes[item]) data.dislikes[item] = 0;
        data.dislikes[item] += 1;
    }

    fs.writeFileSync(feedbackFile, JSON.stringify(data, null, 2));
    console.log(`Feedback saved: ${isPositive ? 'Liked' : 'Disliked'} ${item}`);
    
    // Explanation of how it adjusts scores later:
    // When getMLPrediction runs, it can read this JSON.
    // If a product has high 'dislikes', its score is reduced by 2.
    // If it has high 'likes', its score is increased by 2.
}

/**
 * Get feedback weights for an item
 * @param {String} item - The product or category name
 * @returns {Number} - The weight to add to the ML score
 */
function getFeedbackWeights(item) {
    if (!fs.existsSync(feedbackFile)) return 0;
    
    const data = JSON.parse(fs.readFileSync(feedbackFile, 'utf8'));
    let weight = 0;
    
    if (data.likes[item]) weight += (data.likes[item] * 2);
    if (data.dislikes[item]) weight -= (data.dislikes[item] * 2);
    
    return weight;
}

module.exports = {
    saveFeedback,
    getFeedbackWeights
};

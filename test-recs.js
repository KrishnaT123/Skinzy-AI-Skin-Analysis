const { loadData } = require("./backend/utils/loadData.js");
const { getRecommendations } = require("./backend/utils/recommend.js");

(async () => {
  const data = await loadData();
  console.log("Remedies length:", data.remedies.length);
  const recs = getRecommendations(
    { skin_type: "combination", main_concern: "acne" },
    data,
    "natural",
    1000
  );
  console.log("Natural Recs length:", recs.length);
  console.log("Sample:", recs[0]);
})();

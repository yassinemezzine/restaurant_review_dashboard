(function () {
  "use strict";

  const cities = ["Casablanca", "Rabat", "Marrakech", "Tangier", "Fez", "Agadir", "Meknes", "Oujda", "Tetouan", "Essaouira"];
  const cuisines = ["Moroccan", "Italian", "Asian", "Fast Food", "Seafood", "French", "Turkish", "Indian", "Mexican", "Café"];
  const adjectives = ["Atlas", "Golden", "Royal", "Urban", "Blue", "Olive", "Spice", "Garden", "Coastal", "Grand", "Mint", "Sunset", "Pearl", "Modern", "Heritage"];
  const nouns = ["Table", "Kitchen", "Palace", "Bistro", "Terrace", "House", "Corner", "Flame", "Harbor", "Oasis", "Café", "Grill", "Taste", "Courtyard", "Fork"];

  function seeded(index, offset) {
    const value = Math.sin((index + 1) * (12.9898 + offset * 2.718)) * 43758.5453;
    return value - Math.floor(value);
  }

  function businessValues(rating, reviewCount) {
    return {
      recommendationStatus: rating < 3 ? "Not Recommended" : rating < 4 ? "Average" : "Recommended",
      confidenceStatus: reviewCount < 50 ? "Low Confidence" : "Reliable"
    };
  }

  function generateDefaultData() {
    const records = [];
    for (let i = 0; i < 950; i += 1) {
      const city = cities[i % cities.length];
      const cuisineType = cuisines[(i * 7 + Math.floor(i / 10)) % cuisines.length];
      const rating = Number((1 + seeded(i, 1) * 4).toFixed(1));
      const reviewCount = Math.floor(8 + seeded(i, 2) * 1180);
      const rules = businessValues(rating, reviewCount);
      const month = (i % 12) + 1;
      const day = (i % 27) + 1;
      records.push({
        id: i + 1,
        restaurantName: `${adjectives[(i * 3) % adjectives.length]} ${nouns[(i * 5 + 2) % nouns.length]} ${String(i + 1).padStart(3, "0")}`,
        city,
        cuisineType,
        rating,
        reviewCount,
        averagePrice: Math.round(35 + seeded(i, 3) * 415),
        serviceScore: Number((1 + seeded(i, 4) * 4).toFixed(1)),
        foodQualityScore: Number((1 + seeded(i, 5) * 4).toFixed(1)),
        cleanlinessScore: Number((1 + seeded(i, 6) * 4).toFixed(1)),
        visitDate: `2026-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
        recommendationStatus: rules.recommendationStatus,
        confidenceStatus: rules.confidenceStatus
      });
    }
    return records;
  }

  window.RESTAURANT_META = { cities, cuisines };
  window.generateDefaultData = generateDefaultData;
  window.initializeDefaultData = function () {
    if (!localStorage.getItem("restaurantReviews")) {
      localStorage.setItem("restaurantReviews", JSON.stringify(generateDefaultData()));
    }
    return JSON.parse(localStorage.getItem("restaurantReviews"));
  };
})();

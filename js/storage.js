(function () {
  "use strict";
  const KEY = "restaurantReviews";

  function getData() {
    const stored = localStorage.getItem(KEY);
    if (!stored) return window.initializeDefaultData();
    try { return JSON.parse(stored); } catch (error) { return resetData(); }
  }

  function saveData(records) {
    localStorage.setItem(KEY, JSON.stringify(records));
    window.dispatchEvent(new CustomEvent("restaurantDataChanged", { detail: { count: records.length } }));
    return records;
  }

  function applyBusinessRules(record) {
    const rating = Number(record.rating);
    const reviewCount = Number(record.reviewCount);
    return {
      ...record,
      rating,
      reviewCount,
      averagePrice: Number(record.averagePrice),
      serviceScore: Number(record.serviceScore),
      foodQualityScore: Number(record.foodQualityScore),
      cleanlinessScore: Number(record.cleanlinessScore),
      recommendationStatus: rating < 3 ? "Not Recommended" : rating < 4 ? "Average" : "Recommended",
      confidenceStatus: reviewCount < 50 ? "Low Confidence" : "Reliable"
    };
  }

  function addRecord(record) {
    const records = getData();
    const nextId = records.reduce((max, item) => Math.max(max, Number(item.id)), 0) + 1;
    records.unshift(applyBusinessRules({ ...record, id: nextId }));
    saveData(records);
    return nextId;
  }

  function updateRecord(id, changes) {
    const records = getData();
    const index = records.findIndex(item => Number(item.id) === Number(id));
    if (index === -1) return false;
    records[index] = applyBusinessRules({ ...records[index], ...changes, id: Number(id) });
    saveData(records);
    return true;
  }

  function deleteRecord(id) {
    const records = getData().filter(item => Number(item.id) !== Number(id));
    saveData(records);
    return records;
  }

  function resetData() {
    return saveData(window.generateDefaultData());
  }

  window.RestaurantStorage = { saveData, getData, resetData, addRecord, updateRecord, deleteRecord, applyBusinessRules };
})();

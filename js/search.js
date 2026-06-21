(function () {
  "use strict";
  let currentResults = [];
  let page = 1;
  const pageSize = 25;

  function applyFilters() {
    const term = document.getElementById("searchInput").value.trim().toLowerCase();
    const city = document.getElementById("filterCity").value;
    const cuisine = document.getElementById("filterCuisine").value;
    const recommendation = document.getElementById("filterRecommendation").value;
    const confidence = document.getElementById("filterConfidence").value;
    const sortField = document.getElementById("sortField").value;
    const direction = document.getElementById("sortDirection").value === "asc" ? 1 : -1;

    currentResults = window.RestaurantStorage.getData().filter(item => {
      const textMatch = !term || [item.restaurantName, item.city, item.cuisineType].some(value => value.toLowerCase().includes(term));
      return textMatch && (!city || item.city === city) && (!cuisine || item.cuisineType === cuisine)
        && (!recommendation || item.recommendationStatus === recommendation)
        && (!confidence || item.confidenceStatus === confidence);
    });

    if (sortField) {
      currentResults.sort((a, b) => (Number(a[sortField]) - Number(b[sortField])) * direction);
    }
    page = 1;
    renderResults();
  }

  function renderResults() {
    const start = (page - 1) * pageSize;
    const visible = currentResults.slice(start, start + pageSize);
    document.getElementById("searchTableBody").innerHTML = visible.map(item => `
      <tr>
        <td>${item.id}</td>
        <td><strong>${AppUtils.escapeHTML(item.restaurantName)}</strong></td>
        <td>${item.city}</td>
        <td>${item.cuisineType}</td>
        <td>⭐ ${Number(item.rating).toFixed(1)}</td>
        <td>${item.reviewCount.toLocaleString()}</td>
        <td>${AppUtils.formatMoney(item.averagePrice)}</td>
        <td>${Number(item.serviceScore).toFixed(1)}</td>
        <td>${Number(item.foodQualityScore).toFixed(1)}</td>
        <td><span class="badge ${AppUtils.badgeClass(item.recommendationStatus)}">${item.recommendationStatus}</span></td>
        <td><span class="badge ${AppUtils.badgeClass(item.confidenceStatus)}">${item.confidenceStatus}</span></td>
      </tr>`).join("") || `<tr><td colspan="11">No records match the selected criteria.</td></tr>`;
    document.getElementById("matchingCount").textContent = currentResults.length.toLocaleString();
    const totalPages = Math.max(1, Math.ceil(currentResults.length / pageSize));
    document.getElementById("pageStatus").textContent = `Page ${page} of ${totalPages}`;
    document.getElementById("previousPage").disabled = page <= 1;
    document.getElementById("nextPage").disabled = page >= totalPages;
  }

  document.addEventListener("DOMContentLoaded", () => {
    AppUtils.populateSelect("filterCity", RESTAURANT_META.cities, "All cities");
    AppUtils.populateSelect("filterCuisine", RESTAURANT_META.cuisines, "All cuisines");
    ["searchInput", "filterCity", "filterCuisine", "filterRecommendation", "filterConfidence", "sortField", "sortDirection"]
      .forEach(id => document.getElementById(id).addEventListener(id === "searchInput" ? "input" : "change", applyFilters));
    document.getElementById("clearFilters").onclick = () => {
      document.querySelectorAll(".filter-control").forEach(control => { control.value = ""; });
      document.getElementById("sortDirection").value = "desc";
      applyFilters();
    };
    document.getElementById("previousPage").addEventListener("click", () => { if (page > 1) { page -= 1; renderResults(); } });
    document.getElementById("nextPage").addEventListener("click", () => {
      if (page < Math.ceil(currentResults.length / pageSize)) { page += 1; renderResults(); }
    });
    applyFilters();
  });
})();

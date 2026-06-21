(function () {
  "use strict";
  let editingId = null;

  const numberFields = ["rating", "reviewCount", "averagePrice", "serviceScore", "foodQualityScore", "cleanlinessScore"];

  function showMessage(text, type) {
    const box = document.getElementById("formMessage");
    box.textContent = text;
    box.className = `message show ${type}`;
  }

  function readForm() {
    const form = document.getElementById("restaurantForm");
    const record = Object.fromEntries(new FormData(form).entries());
    numberFields.forEach(field => { record[field] = Number(record[field]); });
    return record;
  }

  function validate(record) {
    if (!record.restaurantName.trim()) return "Restaurant name is required.";
    if (!record.city || !record.cuisineType || !record.visitDate) return "City, cuisine, and visit date are required.";
    if (numberFields.some(field => Number.isNaN(record[field]))) return "All numeric fields are required.";
    if (record.rating < 1 || record.rating > 5) return "Rating must be between 1.0 and 5.0.";
    for (const field of ["serviceScore", "foodQualityScore", "cleanlinessScore"]) {
      if (record[field] < 1 || record[field] > 5) return "Service, food quality, and cleanliness scores must be between 1.0 and 5.0.";
    }
    if (record.reviewCount < 0 || record.averagePrice < 0) return "Review count and average price cannot be negative.";
    return "";
  }

  function resetForm() {
    editingId = null;
    document.getElementById("restaurantForm").reset();
    document.getElementById("visitDate").value = "2026-06-20";
    document.getElementById("submitButton").textContent = "Add restaurant";
    document.getElementById("cancelEdit").style.display = "none";
  }

  function renderTable() {
    const data = window.RestaurantStorage.getData();
    const rows = data.slice(0, 50).map(item => `
      <tr>
        <td>${item.id}</td>
        <td><strong>${AppUtils.escapeHTML(item.restaurantName)}</strong></td>
        <td>${AppUtils.escapeHTML(item.city)}</td>
        <td>${AppUtils.escapeHTML(item.cuisineType)}</td>
        <td>⭐ ${Number(item.rating).toFixed(1)}</td>
        <td>${item.reviewCount.toLocaleString()}</td>
        <td>${AppUtils.formatMoney(item.averagePrice)}</td>
        <td><span class="badge ${AppUtils.badgeClass(item.recommendationStatus)}">${item.recommendationStatus}</span></td>
        <td><span class="badge ${AppUtils.badgeClass(item.confidenceStatus)}">${item.confidenceStatus}</span></td>
        <td><div class="table-actions">
          <button class="btn small edit-record" data-id="${item.id}">Edit</button>
          <button class="btn small danger delete-record" data-id="${item.id}">Delete</button>
        </div></td>
      </tr>`).join("");
    document.getElementById("manageTableBody").innerHTML = rows;
    document.getElementById("datasetCount").textContent = data.length.toLocaleString();
  }

  function startEdit(id) {
    const item = window.RestaurantStorage.getData().find(record => Number(record.id) === Number(id));
    if (!item) return;
    editingId = Number(id);
    Object.keys(item).forEach(key => {
      const input = document.getElementById(key);
      if (input) input.value = item[key];
    });
    document.getElementById("submitButton").textContent = "Save changes";
    document.getElementById("cancelEdit").style.display = "inline-flex";
    document.getElementById("restaurantForm").scrollIntoView({ behavior: "smooth", block: "start" });
    showMessage(`Editing record #${id}. Business rules will be recalculated when saved.`, "success");
  }

  document.addEventListener("DOMContentLoaded", () => {
    AppUtils.populateSelect("city", RESTAURANT_META.cities);
    AppUtils.populateSelect("cuisineType", RESTAURANT_META.cuisines);
    resetForm();
    renderTable();

    document.getElementById("restaurantForm").addEventListener("submit", event => {
      event.preventDefault();
      const record = readForm();
      const error = validate(record);
      if (error) return showMessage(error, "error");
      if (editingId) {
        window.RestaurantStorage.updateRecord(editingId, record);
        showMessage(`Record #${editingId} updated successfully.`, "success");
      } else {
        const id = window.RestaurantStorage.addRecord(record);
        showMessage(`Restaurant added successfully as record #${id}.`, "success");
      }
      resetForm();
      renderTable();
    });

    document.getElementById("manageTableBody").addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button) return;
      const id = Number(button.dataset.id);
      if (button.classList.contains("edit-record")) startEdit(id);
      if (button.classList.contains("delete-record") && confirm(`Delete record #${id}?`)) {
        window.RestaurantStorage.deleteRecord(id);
        renderTable();
        showMessage(`Record #${id} deleted.`, "success");
      }
    });

    document.getElementById("cancelEdit").onclick = resetForm;
    document.getElementById("resetDataset").addEventListener("click", () => {
      if (confirm("Reset all changes and restore the original 950 records?")) {
        window.RestaurantStorage.resetData();
        resetForm();
        renderTable();
        showMessage("The original dataset of 950 records has been restored.", "success");
      }
    });
  });
})();

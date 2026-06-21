(function () {
  "use strict";

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[character]);
  }

  function formatMoney(value) {
    return new Intl.NumberFormat("en-MA", { style: "currency", currency: "MAD", maximumFractionDigits: 0 }).format(value);
  }

  function badgeClass(status) {
    if (status === "Recommended") return "good";
    if (status === "Average") return "average";
    if (status === "Not Recommended") return "bad";
    return status === "Reliable" ? "info" : "average";
  }

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("dashboardTheme", theme);
    document.querySelectorAll(".theme-toggle").forEach(button => {
      button.textContent = theme === "dark" ? "☀️" : "🌙";
      button.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);
    });
  }

  function updateSummary() {
    const data = window.RestaurantStorage.getData();
    const average = data.length ? data.reduce((sum, item) => sum + Number(item.rating), 0) / data.length : 0;
    const values = {
      totalRecords: data.length.toLocaleString(),
      averageRating: average.toFixed(2),
      recommendedCount: data.filter(item => item.recommendationStatus === "Recommended").length.toLocaleString(),
      lowConfidenceCount: data.filter(item => item.confidenceStatus === "Low Confidence").length.toLocaleString()
    };
    Object.entries(values).forEach(([id, value]) => {
      const element = document.getElementById(id);
      if (element) element.textContent = value;
    });
  }

  function populateSelect(selectId, values, placeholder) {
    const select = document.getElementById(selectId);
    if (!select || select.options.length > 1) return;
    values.forEach(value => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      select.appendChild(option);
    });
    if (placeholder && select.options[0]) select.options[0].textContent = placeholder;
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.initializeDefaultData();
    setTheme(localStorage.getItem("dashboardTheme") || "light");
    const current = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a").forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === current);
    });
    document.querySelectorAll(".theme-toggle").forEach(button => {
      button.addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
    });
    const menuButton = document.querySelector(".menu-toggle");
    if (menuButton) menuButton.onclick = () => document.querySelector(".nav-links").classList.toggle("open");
    updateSummary();
    const year = document.getElementById("currentYear");
    if (year) year.textContent = new Date().getFullYear();
  });

  window.addEventListener("restaurantDataChanged", updateSummary);
  window.AppUtils = { escapeHTML, formatMoney, badgeClass, populateSelect, updateSummary };
})();

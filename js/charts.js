(function () {
  "use strict";
  const chartInstances = {};

  function averageBy(data, key, labels) {
    return labels.map(label => {
      const subset = data.filter(item => item[key] === label);
      return subset.length ? Number((subset.reduce((sum, item) => sum + Number(item.rating), 0) / subset.length).toFixed(2)) : 0;
    });
  }

  function chartColors(count, opacity) {
    const colors = ["49,85,217", "22,163,148", "245,158,11", "224,74,92", "126,87,194", "36,150,237", "239,108,0", "104,159,56", "0,137,123", "94,53,177"];
    return Array.from({ length: count }, (_, index) => `rgba(${colors[index % colors.length]},${opacity})`);
  }

  function destroyCharts() {
    Object.values(chartInstances).forEach(chart => chart.destroy());
  }

  function createCharts() {
    const data = window.RestaurantStorage.getData();
    destroyCharts();
    const textColor = getComputedStyle(document.documentElement).getPropertyValue("--text").trim();
    const gridColor = getComputedStyle(document.documentElement).getPropertyValue("--border").trim();
    Chart.defaults.color = textColor;
    Chart.defaults.borderColor = gridColor;

    const cuisines = RESTAURANT_META.cuisines;
    chartInstances.cuisine = new Chart(document.getElementById("cuisineChart"), {
      type: "bar",
      data: { labels: cuisines, datasets: [{ label: "Average rating", data: averageBy(data, "cuisineType", cuisines), backgroundColor: chartColors(10, .78), borderRadius: 7 }] },
      options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 5 } }, plugins: { legend: { display: false } } }
    });

    const cities = RESTAURANT_META.cities;
    chartInstances.city = new Chart(document.getElementById("cityChart"), {
      type: "pie",
      data: { labels: cities, datasets: [{ data: cities.map(city => data.filter(item => item.city === city).length), backgroundColor: chartColors(10, .85), borderWidth: 2 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "right" } } }
    });

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthlyValues = months.map((_, index) => {
      const subset = data.filter(item => Number(item.visitDate.slice(5, 7)) === index + 1);
      return subset.length ? Number((subset.reduce((sum, item) => sum + Number(item.rating), 0) / subset.length).toFixed(2)) : 0;
    });
    chartInstances.month = new Chart(document.getElementById("monthChart"), {
      type: "line",
      data: { labels: months, datasets: [{ label: "Average rating", data: monthlyValues, borderColor: "#16a394", backgroundColor: "rgba(22,163,148,.14)", fill: true, tension: .35, pointRadius: 4 }] },
      options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 5 } } }
    });

    const avgPrice = data.reduce((sum, item) => sum + Number(item.averagePrice), 0) / data.length;
    const reliable = data.filter(item => item.confidenceStatus === "Reliable").length;
    document.getElementById("statsAvgPrice").textContent = AppUtils.formatMoney(avgPrice);
    document.getElementById("statsReliable").textContent = reliable.toLocaleString();
    document.getElementById("statsTopCuisine").textContent = cuisines[averageBy(data, "cuisineType", cuisines).indexOf(Math.max(...averageBy(data, "cuisineType", cuisines)))];
    document.getElementById("statsLatest").textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (typeof Chart === "undefined") {
      document.getElementById("chartError").className = "message show error";
      document.getElementById("chartError").textContent = "Chart.js could not load. Connect to the internet and refresh this page.";
      return;
    }
    createCharts();
    document.getElementById("refreshCharts").onclick = createCharts;
    document.querySelector(".theme-toggle").addEventListener("click", () => setTimeout(createCharts, 20));
  });
  window.addEventListener("restaurantDataChanged", createCharts);
})();

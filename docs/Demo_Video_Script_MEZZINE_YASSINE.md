# Demo Video Script — MEZZINE YASSINE

Hello. My name is MEZZINE YASSINE, student ID 20230950. This is my Web Programming Final Project, an Interactive Data Visualization Web Application called the Restaurant Review Dashboard.

The project is made with HTML, CSS, JavaScript, Chart.js, and localStorage. It has no framework, backend, or database server.

On the Home page, we can see the project introduction and live summary cards. The initial dataset contains exactly 950 records because the last three digits of my student ID are 950.

The navigation menu connects five pages and the theme button switches between light and dark mode. The selected theme is saved.

On the Data Management page, I can add a restaurant. If I enter a rating outside 1.0 to 5.0, validation prevents the save. Recommendation is calculated from rating, and confidence is calculated from review count. I can also edit or delete a record. All changes are stored in browser localStorage.

The Search page works with the full dataset. I can search by name, city, or cuisine, combine four filters, sort numeric values in either direction, and move through result pages.

The Statistics page contains three dynamic Chart.js charts: average rating by cuisine, restaurant count by city, and average rating by visit month. The Refresh button loads the newest localStorage data.

The About page explains the objective, dataset, technology, business rules, timeline, and defense preparation.

In the source code, `data.js` generates the original records, `storage.js` handles persistence and business rules, and the other JavaScript files control each page.

In conclusion, the application satisfies the requirements for five pages, responsive design, data operations, search, sorting, filtering, charts, localStorage, validation, and two themes. Thank you.


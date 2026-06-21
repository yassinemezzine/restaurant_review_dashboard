# Interactive Data Visualization Web Application

## Restaurant Review Dashboard

**Student:** MEZZINE YASSINE  
**Student ID:** 20230950  
**Course:** Web Design Program  
**Project assigned:** 08/06/2026  
**Final preparation:** 20/06/2026

---

## 1. Project Overview

My final project is an Interactive Data Visualization Web Application with the topic of a Restaurant Review Dashboard. It is a normal browser project made with HTML, CSS, JavaScript, Chart.js, and localStorage. It does not use a backend, a framework, or a server database. The application can run by opening `index.html`, which makes it simple to demonstrate and submit.

The main purpose of the application is to organize a large set of restaurant review records and present them in a way that is useful and easy to understand. A user can see a general summary, manage records, search the dataset, apply filters, sort results, and study charts. The design supports both light and dark modes and adapts to desktop, tablet, and mobile screen sizes.

The initial dataset contains exactly 950 records. This number was selected because the last three digits of my student ID, 20230950, are 950. The data is fake but realistic and represents restaurants in ten Moroccan cities and ten different cuisine categories.

## 2. Project Objective

The objective was to show practical understanding of the main topics from the Web Design Program. The project combines page structure, visual design, forms, tables, responsive layouts, client-side programming, data operations, storage, and visualization.

I wanted the result to look professional without becoming too complicated to explain. Every important feature has a direct purpose. The form demonstrates input handling and validation. The table demonstrates dynamic DOM generation. The search page demonstrates array filtering and sorting. The charts demonstrate data grouping and calculation. localStorage demonstrates browser persistence without a database.

Another objective was to help a user answer simple questions. For example: Which cuisine has the highest average rating? How many restaurants are recorded in each city? Which records are reliable? How did average ratings change across visit months? The dashboard turns raw records into answers that can be seen quickly.

## 3. System Design

The system uses a simple modular structure. Each HTML page has one main responsibility. A shared CSS file controls the whole visual design. Shared JavaScript files initialize data, communicate with localStorage, manage themes, and provide helper functions. Page-specific JavaScript files contain only the logic needed by that page.

The application starts with `data.js`. This file creates a deterministic dataset, meaning that a reset always creates the same 950 records. `storage.js` contains the data access functions. These functions include `getData`, `saveData`, `resetData`, `addRecord`, `updateRecord`, and `deleteRecord`. It also contains `applyBusinessRules`, so recommendation and confidence logic is centralized instead of repeated.

The design uses cards, clear spacing, rounded corners, a modern blue and teal palette, and consistent typography. CSS variables make theme switching practical because the same components can use different colors in light and dark mode. Flexbox is used in navigation, actions, and page headings. CSS Grid is used for summary cards, forms, page columns, filters, and charts.

## 4. Page Structure

The Home page introduces the project, student, and dataset. Four summary cards show total records, average rating, recommended restaurants, and low-confidence records. These values are not typed manually. They are calculated from the current localStorage data, so they change after the user adds, edits, deletes, or resets records.

The Data Management page contains a complete form and a table. The form supports both adding and editing. The table displays the first 50 records to keep the page responsive while still showing a realistic sample. Each row has Edit and Delete buttons. A note clearly explains that the full dataset contains 950 records.

The Search page works with the full current dataset. It supports text search across restaurant name, city, and cuisine. It also has four category filters and numeric sorting. Results are shown 25 at a time with pagination.

The Statistics page contains four statistic cards and three charts. The About page explains the student information, objective, dataset, technology, business rules, timeline, and defense preparation.

## 5. Dataset Description

Every record has thirteen fields: id, restaurant name, city, cuisine type, rating, review count, average price, service score, food quality score, cleanliness score, visit date, recommendation status, and confidence status.

The cities are Casablanca, Rabat, Marrakech, Tangier, Fez, Agadir, Meknes, Oujda, Tetouan, and Essaouira. The cuisine types are Moroccan, Italian, Asian, Fast Food, Seafood, French, Turkish, Indian, Mexican, and Café.

The generated values use repeatable mathematical calculations. Ratings and quality scores remain between 1.0 and 5.0. Review counts vary from small samples to more than one thousand. Average prices are stored in Moroccan dirhams. Visit dates are distributed across the twelve months of 2026. The data is suitable for testing every filter, business rule, and chart.

A static copy of all records is stored in `data/restaurants.json`. The browser also generates the same dataset directly in `data.js`. This is important because browsers can block `fetch` requests when an HTML file is opened directly from the file system. Generating the data inside JavaScript allows the project to work without a local server.

## 6. Functional Description

When the application opens for the first time, `initializeDefaultData()` checks localStorage. If no dataset exists, it generates and saves the 950 records. On later visits, the saved version is reused.

The navigation menu appears on every page and highlights the current page. On smaller screens it becomes a menu button. The theme button changes the document theme and saves the preference. Therefore, a selected dark theme remains active when the user opens another page or refreshes the browser.

DOM manipulation is used throughout the project. JavaScript creates table rows, updates counts, changes form button text, displays validation messages, fills select options, controls pagination, and rebuilds charts. The project demonstrates both `onclick` and `addEventListener`, as requested.

## 7. Data Operations

The Create operation reads values from the form with `FormData`. The values that should be numbers are converted from strings. Validation runs before saving. If the record is valid, the storage module assigns the next available ID, applies business rules, adds the record to the beginning of the array, and saves the array.

The Read operation is used by every page. `getData()` reads the JSON string from localStorage and converts it back into a JavaScript array. The Manage page reads the first 50 items, while the Search and Statistics pages use the complete array.

For Update, clicking Edit loads the chosen record into the form. The submit button changes to “Save changes,” and the record ID is remembered. Saving replaces the correct item and recalculates its automatic statuses.

For Delete, the user receives a confirmation question. If confirmed, the matching ID is removed with the `filter()` method. Reset is a special operation that removes all custom changes by generating the original dataset again.

## 8. Search, Filter, and Sort Explanation

The search process begins with all current records. The text entered by the user is changed to lowercase, and the same is done to restaurant names, cities, and cuisines. This makes the search case-insensitive.

The four dropdown filters can work separately or together. An empty filter means “show all.” A selected value requires an exact match. Because the conditions are combined, a user can search for Moroccan restaurants in Rabat that are Recommended and Reliable.

Sorting supports rating, average price, and review count. These fields are numeric, so the comparison subtracts one value from another. A direction multiplier changes the same comparison between ascending and descending order. Clearing filters resets the controls and restores the original result set.

Pagination displays only 25 matches at a time. This keeps the table easy to scan. The matching count always reports the full number of filtered records, not only the current page.

## 9. Data Visualization Explanation

The Statistics page uses Chart.js. The bar chart groups records by cuisine and calculates the average rating for each group. This makes cuisine performance easy to compare.

The pie chart counts how many records belong to each city. The starting dataset is balanced, but the chart can change when users add or delete records. The line chart groups records by the month in the visit date and calculates the monthly average rating. A curved filled line makes changes across the year visible.

Before the charts are recreated, the old Chart objects are destroyed. This avoids canvas reuse errors and prevents multiple charts from being drawn on top of each other. The Refresh Charts button always reads fresh localStorage data. Chart colors also adapt when the theme changes.

## 10. Business Rules

The first rule is rating validation. A restaurant rating must be from 1.0 to 5.0. The three quality scores use the same range. Invalid values show a clear message and the form is not saved.

The second rule calculates recommendation status. A rating below 3.0 becomes “Not Recommended.” A rating from 3.0 to 3.9 becomes “Average.” A rating from 4.0 to 5.0 becomes “Recommended.”

The third rule calculates confidence status. Fewer than 50 reviews means “Low Confidence.” Fifty or more reviews means “Reliable.” These statuses are automatic, so the user cannot enter contradictory information.

## 11. Use of localStorage

localStorage is a browser feature that stores text values by key. The complete array is converted to JSON with `JSON.stringify()` before it is saved. It is restored with `JSON.parse()`.

The advantage is that no server is required and changes remain after page refreshes. It is appropriate for a student project and a demonstration dataset. A limitation is that data is connected to one browser and can be cleared by the user. It is not a replacement for a secure production database, but it correctly satisfies this project’s requirements.

## 12. Technical Challenges

One challenge was handling 950 records without making pages difficult to use. I solved this by showing 50 records on the management page and using pagination on the search page.

Another challenge was direct file opening. Loading a JSON file with `fetch` can fail because of browser security restrictions. The solution was to keep a required static JSON deliverable while also providing a deterministic JavaScript generator for runtime use.

Chart refresh was another challenge. Recreating a Chart.js chart on an existing canvas can cause errors. Destroying old chart instances solved this problem. Keeping themes consistent across all pages also required shared CSS variables and saving the selected theme.

## 13. Testing

I created `tools/test_project.py` to check required files, count JSON records, verify key functions and page links, confirm document outputs, and inspect the demo assets. I also tested the main user flows: opening pages, navigation, theme switching, adding a valid record, rejecting invalid ratings, editing, deleting, resetting, searching, filtering, sorting, pagination, and chart refresh.

Responsive behavior was checked at desktop, tablet, and mobile sizes. Tables use horizontal scrolling when necessary, cards change column count, and navigation changes to a compact menu.

## 14. Reflection

This project helped me understand how separate web technologies work together. HTML gives the content structure, CSS creates the interface, and JavaScript gives the interface behavior. I also learned that data visualization requires preparation: records must first be grouped, counted, or averaged before a chart can display them.

Centralizing storage and business rules made the code easier to maintain. I can change one function instead of updating several pages. I also improved my understanding of events because every user action, including typing, selecting, submitting, clicking, and changing theme, produces an update in the interface.

## 15. Conclusion

The Restaurant Review Dashboard satisfies the main assignment requirements and provides a complete interactive experience. It contains five pages, a 950-record dataset, CRUD operations, validation, automatic business rules, search, filters, sorting, comparison, localStorage, responsive design, two themes, and three dynamic charts.

The project is practical, visually consistent, and easy to demonstrate. It shows that a useful data application can be created with only standard browser technologies and a small chart library.


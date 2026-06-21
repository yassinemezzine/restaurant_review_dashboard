# Defense Questions and Suggested Answers

## Why are there exactly 950 records?

The last three digits of my student ID, 20230950, are 950, so the initial dataset contains exactly 950 records.

## Why did you use localStorage?

It allows data to remain after refresh without a backend. Arrays are stored as JSON text. It is suitable for a browser-only student project.

## What is the limitation of localStorage?

It belongs to one browser, can be cleared, and is not secure or collaborative like a production database.

## How are business rules applied?

The `applyBusinessRules()` function in `storage.js` calculates recommendation from rating and confidence from review count before a record is saved.

## How does search work?

Both the search term and data fields are converted to lowercase, then JavaScript checks whether the restaurant name, city, or cuisine includes the term.

## How do filters work together?

Every selected filter becomes a condition in one `filter()` operation. Empty dropdowns accept all values.

## How is sorting implemented?

The array `sort()` method compares numeric values. A multiplier of 1 or -1 controls ascending or descending direction.

## Why is the management table limited to 50 records?

It keeps CRUD controls fast and easy to scan. The complete dataset remains available on the Search and Statistics pages.

## How are chart averages calculated?

The data is grouped by cuisine or month. Ratings are added and divided by the number of matching records.

## Why destroy charts before refreshing?

Chart.js cannot safely reuse the same canvas with an existing chart. Destroying the old instance prevents errors and visual overlap.

## How does dark mode work?

CSS variables define theme colors. JavaScript changes a `data-theme` attribute and saves the selected value in localStorage.

## What would you add in a future version?

I would add data import/export, user accounts, a real API and database, map visualization, and more advanced comparison controls.


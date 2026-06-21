# Development Log — Restaurant Review Dashboard

**Student:** MEZZINE YASSINE  
**Student ID:** 20230950  
**Development period:** 08/06/2026–20/06/2026

## 08/06/2026 — Requirements and Topic

- Read the final project instructions and listed every required deliverable.
- Selected the Restaurant Review Dashboard topic.
- Decided on the five-page structure.
- Connected the required dataset size to the last three digits of student ID 20230950.
- Planned the thirteen data fields and three business rules.

## 10/06/2026 — HTML, Navigation, and Layout

- Created Home, Manage Data, Search, Statistics, and About pages.
- Added shared navigation and footer sections.
- Designed the blue and teal visual identity.
- Added CSS Grid and Flexbox layouts.
- Added responsive breakpoints and mobile navigation.
- Added light and dark theme variables.

## 12/06/2026 — Dataset

- Created a deterministic generator for 950 restaurant records.
- Used the ten required Moroccan cities and ten cuisine types.
- Generated ratings, review counts, prices, quality scores, and visit dates.
- Applied recommendation and confidence values to each generated record.
- Exported the complete dataset to `data/restaurants.json`.

## 16/06/2026 — CRUD, Storage, and Rules

- Added localStorage initialization, reading, saving, and reset functions.
- Completed the add, edit, and delete workflows.
- Added form validation and clear success/error messages.
- Centralized recommendation and confidence business rules.
- Limited the management table to 50 visible records for performance.

## 18/06/2026 — Search, Filter, and Sort

- Added case-insensitive search by restaurant, city, and cuisine.
- Added city, cuisine, recommendation, and confidence filters.
- Added sorting by rating, average price, and review count.
- Added ascending and descending direction.
- Added result count, clear controls, and pagination.

## 20/06/2026 — Charts, Testing, and Submission

- Created bar, pie, and line charts with Chart.js.
- Connected chart calculations to current localStorage data.
- Added chart refresh and safe destruction of old chart objects.
- Completed responsive and functional tests.
- Wrote the project report, development log, presentation script, and defense questions.
- Prepared demo screenshots, captions, storyboard, checklist, and MP4.
- Generated DOCX and PDF versions of formal documents.

## Final Reflection

The final result is a complete browser-only data application. The most useful lesson was learning to separate shared data logic from page-specific interface logic. This made testing and explanation easier. The application is ready for submission and presentation.


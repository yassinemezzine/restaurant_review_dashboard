# Interactive Data Visualization Web Application

## Restaurant Review Dashboard

**Student:** MEZZINE YASSINE  
**Student ID:** 20230950  
**Course:** Web Design Program  
**Final preparation date:** 20/06/2026

## How to Run

Open `index.html` in a modern web browser. No installation, backend, database server, or build command is required. An internet connection is only needed when opening the Statistics page so the Chart.js library can load from its official CDN.

For the most reliable demo, start a simple local server from this folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Main Features

- Five responsive pages with consistent navigation
- Exactly 950 initial restaurant review records
- Add, edit, delete, and reset data
- Rating and score validation
- Automatic recommendation and confidence rules
- Search by restaurant, city, or cuisine
- Combined filters and numeric sorting
- Three dynamic Chart.js charts
- Real-time summary calculations
- Light and dark themes
- Browser persistence with localStorage
- Responsive layout, hover effects, tables, forms, icons, and external links

## Pages

1. `index.html` — project introduction and live summary cards
2. `manage.html` — add, edit, delete, validate, and reset records
3. `search.html` — search, filter, sort, paginate, and compare records
4. `stats.html` — bar, pie, and line charts
5. `about.html` — student details, objective, rules, technology, and timeline

## Dataset Size

The generated dataset contains exactly **950 records** because the last three digits of student ID **20230950** are **950**. The complete static copy is stored in `data/restaurants.json`. The browser creates the same deterministic dataset in `js/data.js` and stores it in localStorage on first use.

## Technologies

- HTML5
- External CSS3
- Vanilla JavaScript
- Chart.js
- localStorage

## Business Rules

1. Ratings and quality scores must be from 1.0 to 5.0.
2. Ratings below 3.0 are Not Recommended, 3.0–3.9 are Average, and 4.0–5.0 are Recommended.
3. Fewer than 50 reviews means Low Confidence; 50 or more means Reliable.

## Notes for the Teacher

- The Data Management page intentionally displays only the first 50 records for performance.
- The Search page works with all current records and displays 25 at a time.
- Editing data automatically updates summaries and all charts when they are refreshed or reopened.
- Reset Dataset restores the original 950 records.
- The project contains no framework, backend, PHP, SQL, or server-side database.

## Deliverables Checklist

- [x] Five HTML pages
- [x] External responsive stylesheet
- [x] Six JavaScript files
- [x] Exactly 950 JSON records
- [x] CRUD and localStorage
- [x] Search, filter, and sorting
- [x] Three Chart.js visualizations
- [x] Light and dark themes
- [x] Project report in MD, DOCX, and PDF
- [x] Development log in MD, DOCX, and PDF
- [x] Demo script, storyboard, checklist, captions, screenshots, and MP4
- [x] Automated project test


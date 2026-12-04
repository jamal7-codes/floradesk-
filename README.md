# 🌻 FloraDesk

FloraDesk is a responsive front-end web app that helps a plant nursery manage its stock and check the local weather.
It was built in 5 days as an individual project at YouCode (Sprint: JavaScript, DOM, API and Git workflow), with **vanilla JavaScript only** (no framework).

**Live demo:** <https://floradesk-rho.vercel.app/>
**Project board:** <https://mrjamallahssaini.atlassian.net/jira/software/projects/SCRUM/boards/1?filter=&groupBy=none>


## Features

- **Dashboard (KPIs):** number of plant types in stock, total units, and total stock value in DH, calculated with `filter` and `reduce`.
- **Plant inventory:** responsive grid of cards loaded from a local `plants.json` file, with a **See More** button.
- **Critical stock alert:** a red "Critical Stock" badge appears when a plant has 5 units or less.
- **Full CRUD:** add, edit, and delete plants (delete asks for confirmation). The grid and the KPIs update without reloading the page.
- **Form validation with Regex:** name, category, exposure, quantity (whole number), price (positive number), and optional image URL, with accessible error messages under each field.
- **Search, filter and sort:** search by common or scientific name, filter by category, sort by name, price, and stock.
- **Weather widget (Open-Meteo API):** type a city, get the temperature, wind, precipitation, and a simple care tip for the plants.
- **Interface states:** loading indicator, empty state, and clear error messages (network error, city not found).
- **Responsive and accessible:** mobile, tablet, and desktop layouts, semantic HTML5, labels linked to inputs, and ARIA attributes (`aria-invalid`, `aria-describedby`, `aria-live`).
- **Bonus:** <data saved in `localStorage` / deployed online – keep only what you did>

## Technologies

- HTML5 (semantic tags)
- Tailwind CSS (CDN)
- JavaScript ES6+ (modules, `async/await`, `fetch`)
- [Open-Meteo](https://open-meteo.com/) Geocoding and Forecast APIs (no API key needed)
- Git and GitHub (conventional commits)
- Jira (Agile board with user stories)

## Project structure

```
floradesk/
├── index.html          # page structure and Tailwind classes
├── README.md
├── .gitignore
├── data/
│   └── plants.json     # initial plants (loaded with fetch)
├── js/
│   ├── main.js         # data, events, form validation, add / edit / delete
│   ├── ui.js           # everything that changes the screen (cards, KPIs, weather display)
│   └── api.js          # fetch calls (plants.json and Open-Meteo)
└── screenshots/        # images used in this README
```
 
 

## User stories

| ID | As a... | I must... | So that... |
|---|---|---|---|
| US-01 | Nursery manager | Access a clear, responsive and accessible interface on mobile and PC | I can manage my stock from the greenhouse as well as from the office |
| US-02 | Nursery manager | View the plants loaded from the JSON file and add a new plant through a form validated in real time | I can record my new arrivals without input errors |
| US-03 | Nursery manager | Edit the information of an existing plant (quantity, price, category) | I can keep my inventory up to date without deleting the record |
| US-04 | Nursery manager | Delete a plant after a confirmation | I can avoid accidental deletion of references |
| US-05 | Nursery manager | View a summary dashboard and spot the "Critical Stock" badges | I can track the value of my stock and plan restocking |
| US-06 | Nursery manager | Choose or enter my nursery's city to see the real-time weather | I can adapt maintenance and watering to the day's weather |
| US-07 | Nursery manager | Search by keyword, filter by category, and sort by name, price or stock | I can instantly find a specific plant |
| US-08 | Nursery manager | See a clear message if the list is empty or if the weather API fails | I can understand the state of the app without it blocking |

## Git workflow

Commits follow the *conventional commits* style: `feat:`, `fix:`, `style:`, `docs:`.
 
## Author

<Your jamal> – YouCode student, Web and Mobile Web Developer track.

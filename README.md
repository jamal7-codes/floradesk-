# 🌻 FloraDesk

FloraDesk is a responsive front-end web app that helps a plant nursery manage its stock and check the local weather.
It was built in 5 days as an individual project at YouCode (Sprint: JavaScript, DOM, API and Git workflow), with **vanilla JavaScript only** (no framework).

- **Live demo:** <https://floradesk-rho.vercel.app/>
- **Project board:** <https://mrjamallahssaini.atlassian.net/jira/software/projects/SCRUM/boards/1?filter=&groupBy=none>

## Features

- **Dashboard:** Display total plant references, stock quantity, and inventory value (DH).
- **Plant Management:** Add, edit, and delete plants.
- **Critical Stock Alert:** Highlight plants with 5 units or less.
- **Search, Filter & Sort:** Find plants by name, filter by category, and sort by name, price, or quantity.
- **Form Validation:** Validate user input using Regular Expressions (Regex).
- **Weather Widget:** Display temperature, wind speed, and precipitation using the Open-Meteo API.
- **Data Persistence:** Save inventory changes using localStorage.
- **Responsive Design:** Adapt to mobile, tablet, and desktop screens.

## Technologies

- **HTML5:** Semantic page structure.
- **Tailwind CSS:** Responsive styling.
- **JavaScript ES6+:** DOM manipulation, modules, CRUD operations, and asynchronous programming.
- **Fetch API:** Load JSON data and retrieve weather information.
- **Open-Meteo API:** Weather and geocoding services.
- **LocalStorage:** Save inventory data.
- **Git & GitHub:** Version control.
- **Jira:** Project and task management.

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
 
 

## User Stories

| ID | User Story |
|---|---|
| US-01 | As a nursery manager, I want a responsive interface to manage my inventory. |
| US-02 | As a nursery manager, I want to view and add plants to my inventory. |
| US-03 | As a nursery manager, I want to edit existing plant information. |
| US-04 | As a nursery manager, I want to delete plants after confirmation. |
| US-05 | As a nursery manager, I want to monitor stock levels and inventory value. |
| US-06 | As a nursery manager, I want to check the weather in my city. |
| US-07 | As a nursery manager, I want to search, filter, and sort plants easily. |
| US-08 | As a nursery manager, I want clear messages when errors occur or no plants are found. |

## Git workflow

Commits follow the *conventional commits* style: `feat:`, `fix:`, `style:`, `docs:`.
 
## Author
**Jamal lahssaini** – Web and Mobile Web Developer Student at YouCode.

 
## Conclusion

FloraDesk helped me strengthen my skills in JavaScript, DOM manipulation, API integration, CRUD operations, and data management. This project also allowed me to practice Git/GitHub workflows and Agile project management while building a complete responsive web application.

 

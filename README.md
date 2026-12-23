# Interactive Task Board

A responsive to-do/task board built using **HTML, CSS and plain JavaScript**. It demonstrates DOM manipulation, event handling, filtering and browser storage.

## Features
- Add new tasks.
- Edit existing tasks.
- Mark tasks as completed or active.
- Delete individual tasks.
- Filter tasks by All, Active and Done.
- Clear all completed tasks.
- View total, active and completed task counts.
- Automatically save tasks in `localStorage`, so they remain after a page refresh in the same browser.
- Responsive layout for desktop and mobile screens.

## Technologies
- HTML5
- CSS3
- Vanilla JavaScript
- Browser `localStorage`

## How to run
1. Download or clone this repository.
2. Open the project folder.
3. Double-click `index.html`, or open it using a browser.
4. Add a task and test the edit, complete, delete and filter controls.

No installation or build command is required.

## How storage works
The application converts the task array to JSON and saves it in the browser using `localStorage.setItem()`. When the page opens, it reads the saved JSON using `localStorage.getItem()` and displays the tasks again. Data is stored in the current browser on the current device; it is not synced to other devices.

## Project files
- `index.html` — page structure and form.
- `style.css` — layout, colours and responsive styling.
- `script.js` — task operations, filters, DOM updates and localStorage.
- `README.md` — project documentation.

## Live demo
Add your GitHub Pages URL here after publishing.

## Repository
Add your GitHub repository URL here after creating it.

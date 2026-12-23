# ASTU Bootcamp Student Directory

A modern, responsive React student directory dashboard built with React.js, Vite, and CSS3 for the React 1 Bootcamp assignment. It lets users browse enrolled bootcamp students, search in real time by full name or specialization track, and view a dynamically updated student count.

## Technologies Used

- **React.js (v19)** – Component-based UI library using functional components and the `useState` hook
- **Vite** – Fast frontend build tool and development server
- **JavaScript (ES6+ / JSX)** – Component logic, ES6 module imports/exports, `map()`, and `filter()`
- **CSS3** – Custom properties, Flexbox, responsive CSS Grid, hover animations, and media queries
- **HTML5** – Semantic structure and accessible markup

## Features

- **Clean Navigation Header**: Includes the custom ASTU Bootcamp logo and section navigation links.
- **Hero Overview**: Displays a welcome banner and live cohort statistics (enrolled students, specialization tracks, active cohort).
- **Live Case-Insensitive Search**: Filters students immediately as you type by full name or course/specialization while ignoring leading and trailing whitespace.
- **Clear Search Button**: Appears when text is entered so users can reset the search with one click.
- **Dynamic Student Counter**: Updates automatically to display the current number of matching students (e.g., `8 Students`, `2 Students`, `0 Students`).
- **Friendly Empty State**: Displays a helpful message and quick reset button when no students match the search query.
- **Responsive Grid Layout**: Adapts smoothly across desktop (3 columns), tablet (2 columns), and mobile (1 column) viewports.

## Project Folder Structure

```text
bootcamp-directory/
├── public/
│   └── avatars/
│       ├── bereket-alemu.svg
│       ├── dawit-mekonnen.svg
│       ├── hanna-girma.svg
│       ├── mekdes-hailu.svg
│       ├── samuel-bekele.svg
│       ├── selamawit-tesfaye.svg
│       ├── tigist-worku.svg
│       └── yohannes-kebede.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── StudentCard.jsx
│   │   └── StudentList.jsx
│   ├── data/
│   │   └── students.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Installation Instructions

1. Open a terminal inside the project root directory.
2. Install the required dependencies:

```bash
npm install
```

## How to Run the Application

Start the Vite development server:

```bash
npm run dev
```

Then open the local URL printed in the terminal (usually `http://localhost:5173`) in your web browser.

To create a production build:

```bash
npm run build
```

## React Concepts Used

- **Functional Components**: Every UI section (`Header`, `SearchBar`, `StudentCard`, `StudentList`, `App`) is written as a clean, single-purpose functional component.
- **Reusable Components & Props**: `App.jsx` passes data and callback functions (`search`, `onSearchChange`, `onClearSearch`, `students`, `student`) down to child components via props.
- **`useState` Hook**: `App.jsx` manages the `students` dataset and `search` query state using React's `useState` hook so the UI re-renders immediately on every keystroke.
- **`Array.prototype.filter()`**: Filters the `students` array against the trimmed, lowercased search string by checking both `fullName` and `course`.
- **`Array.prototype.map()` & Keys**: `StudentList.jsx` dynamically transforms the filtered array into `<StudentCard />` elements, assigning each card a unique `key={student.id}` prop.
- **Conditional Rendering**: Shows the Clear button only when the search input is non-empty, and renders an empty-state panel when `students.length === 0`.

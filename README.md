# BG Changer

BG Changer is a simple React application that lets users change the full-page background color by clicking a color button.

# LIVE LINK :  https://bgr-changer.vercel.app/

## Features

- Full-screen background with smooth color transitions
- Fixed color selection panel at the bottom of the screen
- Responsive flex layout for smaller and larger displays
- Red, green, blue, purple, black, violet, yellow, gray, olive, lavender, and white color options
- Built with React, Vite, and Tailwind CSS

## Technologies

- React 19
- Vite 8
- Tailwind CSS 4
- JavaScript
- ESLint

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

### Create a production build

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

### Run lint checks

```bash
npm run lint
```

## Project Structure

```text
bg-changer/
├── src/
│   ├── App.jsx       # Background state and color controls
│   ├── App.css       # Component styles
│   ├── index.css     # Global Tailwind CSS import
│   └── main.jsx      # React application entry point
├── index.html        # HTML entry document
├── package.json      # Dependencies and npm scripts
└── vite.config.js    # React and Tailwind Vite configuration
```

## How It Works

The app stores the selected background color in React state:

```jsx
const [color, setcolor] = useState("pink")
```

Each button calls `setcolor` with a color name, and the selected value is applied through an inline `backgroundColor` style:

```jsx
style={{ backgroundColor: color }}
```

## Customization

To add another color, create a new button in `src/App.jsx` and pass the CSS color name to `setcolor`.

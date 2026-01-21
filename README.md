# E-Commerce React App

A modern React e-commerce application built with Vite, Tailwind CSS, and React Router.

## Features

- ⚡️ Fast development with Vite
- 🎨 Styled with Tailwind CSS
- 🧭 Navigation with React Router
- 📱 Responsive design
- 🏗️ Organized folder structure

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
e-commerce/
├── src/
│   ├── components/     # Reusable React components
│   │   └── Navbar.jsx
│   ├── pages/          # Page components
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Products.jsx
│   │   └── Contact.jsx
│   ├── assets/         # Static assets (images, fonts, etc.)
│   ├── App.jsx         # Main app component with routing
│   ├── main.jsx        # Application entry point
│   └── index.css       # Global styles with Tailwind directives
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- React Router DOM

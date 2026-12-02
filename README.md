# WeatherTodo

A lightweight React app that brings local weather and a practical to-do list together. Tasks, lists, tags, subtasks, theme, and your last searched city are saved in the browser.

## Features

- Search current weather by city
- Create, edit, complete, and organize tasks
- Filter tasks by due date, list, tag, or search
- Add descriptions, due dates, tags, and subtasks
- Light and dark themes
- Responsive task workspace

## Run locally

```bash
npm install
npm run dev
```

Weather requires an OpenWeatherMap API key. Create a `.env.local` file in the project root and add:

```env
VITE_OPENWEATHER_API_KEY=your_openweathermap_api_key
```

The weather view explains how to configure the key when it is missing. Because weather requests run from the browser, restrict the key to your site’s domain in OpenWeatherMap settings.

## Build and deploy

```bash
npm run build
```

Deploy the generated `dist` directory to a static host. For Vercel, use `npm run build` as the build command and `dist` as the output directory. Configure `VITE_OPENWEATHER_API_KEY` in the host’s environment settings. SPA fallback rules are included for Vercel and Netlify.

## Storage and authentication

This frontend demo stores accounts, passwords, preferences, and tasks in each browser’s `localStorage`. Data does not sync across devices, and the demo login is not secure authentication. Use a real authentication service and database before relying on accounts or storing sensitive information.

## Ownership

This project is owned and deployed by [Archana](https://github.com/gitarchana77).

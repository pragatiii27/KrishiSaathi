# 🌾 KrishiSaathi — crop advice for Indian farmers

KrishiSaathi helps a farmer decide **what to grow next**. You enter your location, a soil test (pH, nitrogen, phosphorus, potassium), your farm size and what you grew before. The app checks the local weather and returns three crop suggestions, each with a suitability score and simple advice.

Everything is available in **English, हिन्दी and मराठी**, and there is a chat assistant for follow-up questions.

**Live:** https://krishisaathi-jbro.onrender.com/ <sub>(free hosting — the first load can take up to a minute while the server wakes up)</sub>

<p align="center"><img src="docs/screenshots/home.jpg" width="100%" alt="KrishiSaathi home page"/></p>

## Features

- **Crop recommendations** — three crops picked for your soil, season and location
- **Suitability score** — a rule-based score for each crop from your soil values, shown next to the AI's reasoning
- **Weather** — current conditions and a short forecast for your district (OpenWeatherMap)
- **Farming chatbot** — ask follow-up questions about fertiliser, irrigation, pests and more
- **Three languages** — switch between English, Hindi and Marathi at any time
- **Guides** — farming guide, how it works, and farm resource pages

## Screenshots

| Farm details form | Farming assistant |
|---|---|
| <img src="docs/screenshots/form.jpg" alt="Form for location, soil values, previous crops and farm size"/> | <img src="docs/screenshots/chat.jpg" alt="Chat assistant with sample questions"/> |
| **हिन्दी** | **मराठी** |
| <img src="docs/screenshots/hi.jpg" alt="Home page in Hindi"/> | <img src="docs/screenshots/mr.jpg" alt="Home page in Marathi"/> |

## How it works

```
Farmer form ──► Express API ──► 1. save farm data
                               2. fetch weather (OpenWeatherMap)
                               3. score crops from soil values (rule-based)
                               4. ask GPT-4o for 3 crops + advice in EN / HI / MR
                               5. merge scores + advice ──► results page
```

## Tech stack

| Part | Built with |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS, shadcn/ui, TanStack Query |
| Backend | Node.js, Express, Zod validation |
| AI | OpenAI GPT-4o |
| Weather | OpenWeatherMap API |
| Data | In-memory store by default; Drizzle ORM schema ready for Postgres |

## Run it locally

You need Node 18+, an OpenAI API key and an OpenWeatherMap API key.

```bash
git clone https://github.com/pragatiii27/KrishiSaathi.git
cd KrishiSaathi
npm install
```

Create a `.env` file (it is already in `.gitignore`):

```env
OPENAI_API_KEY=your-openai-key
WEATHER_API_KEY=your-openweathermap-key
```

Then start it:

```bash
npm run dev        # http://localhost:5000
```

## Limitations

- The suitability score is a hand-written rule set, not a trained ML model yet.
- Data lives in memory, so it resets when the server restarts.

## Ideas for next steps

- Train a real model on an open crop-recommendation dataset and replace the rule set
- Save farmer history in Postgres (the Drizzle schema is already there)
- Add voice input for farmers who prefer speaking to typing

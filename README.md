# ORCHESTRIX — Partner Acquisition AI Frontend

## Setup (one time)

```bash
npm install
```

## Run

```bash
npm run dev
```

Opens at http://localhost:5173

## Pages

| Route | Description |
|-------|-------------|
| `/` | Dashboard — metrics, leads table, live feed |
| `/demo` | **Hackathon demo** — 8 agents run live with animations |
| `/submit` | Submit a new partner lead |
| `/lead/:id` | Deep dive into a single lead |

## Notes

- Works fully without a backend (uses mock data)
- Connect backend by setting `VITE_API_URL` in `.env.local`
- For the demo, just go to `/demo` and press "Run Live Demo"
# Orchestrix

# LoL Retirement Wrapped (`nvnhn#nvnhn` • 2016–2026)

An interactive **Spotify Wrapped–style** retirement showcase celebrating a ~10-year League of Legends journey (`nvnhn#nvnhn`, VN2 server) — complete with Riot API career stats, native 16:9 highlight clips, a live animated Braum login screen finale with Freljord BGM, trilingual localization (**VI / EN / JP**), and **ThinhBot**, a grounded Gemini AI assistant.

**Live Site:** https://portfolio-lol-one.vercel.app/

---

## Highlights & Features

- **8 Interactive Chapters:** Prologue, Decade & Peak Rank (`Master`), All-Time Hall of Fame (Top 12 mains with dynamic iconic skin backdrops & Pro Tips), ARAM God (23 lifetime ARAM records), The Squad (Top 6 duo partners & Penta thieves), LoL Esports (**Invictus Gaming 2018–2019** 5-man Pro Roster + instant native MP4 highlights), The Final Highlight (Kalista ARAM Quadra Kill), and a Farewell Stamp card.
- **Live Animated Finale & Ambient BGM:** Wallpaper Engine–style looping **Braum, the Heart of the Freljord** login screen background paired with an interactive top-right vertical volume controller that automatically pauses background music whenever a highlight clip plays.
- **ThinhBot (Grounded Gemini AI):** Serverless proxy (`api/thinhbot.js`) pinned to Vercel Singapore (`sin1`) with server-side archive grounding, prompt-injection filtering, Origin enforcement, and per-IP rate limiting — plus an instant client-side fallback.
- **Static Riot API Snapshot:** All career data is snapshotted in `src/data/career-data.json` so the site loads instantly and never breaks when a Riot dev API key expires.
- **Full Localization:** Seamless **Vietnamese / English / Japanese** switching (`VI | EN | JP`).

---

## Tech Stack

- **Frontend:** React 18, Vite 5, Tailwind CSS 3, Framer Motion 11, Lucide React
- **AI Backend:** Vercel Serverless Function (`sin1`) + Google Gemini API (`gemini-3.5-flash-lite`)
- **Data Sources:** Riot Games API, Data Dragon, CommunityDragon, `wol.gg`, `YearIn.LoL`

---

## Local Development

```bash
npm install
cp .env.example .env
# Add GEMINI_API_KEY in .env (server-side only — never prefix with VITE_)
npm run dev
```

To refresh static Riot API stats (optional):
1. Get a Development API Key at https://developer.riotgames.com/
2. Set `RIOT_API_KEY` in `.env`
3. Run `npm run fetch-data`

---

## Deployment (Vercel)

1. Import this repository on https://vercel.com/new
2. Add `GEMINI_API_KEY` under **Project Settings → Environment Variables**
3. Deploy — `vercel.json` automatically pins the serverless API to Singapore (`sin1`) and redeploys on every push to `main`.

---

## Contact

- **Author:** Nguyen Huu Huy Thinh (`nvnhn#nvnhn`)
- **Portfolio:** https://shinnei.github.io/
- **Email:** dst15092004@gmail.com
- **GitHub:** https://github.com/shInNei

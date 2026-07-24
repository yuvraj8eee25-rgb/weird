
# Veritas rebuild in Lovable + Hot Topics + AI Referee

## What you'll get

A rebuilt Veritas at `/` on a modern React stack, using your existing Firebase project as the backend, with two new surfaces:

- **Hot Topics** — a live news feed powered by GNews that seeds debate rounds with real headlines.
- **AI Referee (Live 1v1)** — two players (or player vs AI) argue a topic in timed rounds; the referee scores each round on logic, evidence, rebuttal quality, and fallacies, and declares a winner.

The visual language stays true to Veritas (dark, cyan/orange, Space Grotesk / Inter) but rebuilt as a proper component system with better spacing, motion, and mobile behavior.

---

## Screens

```text
/                Home        hero + quick-start tiles + XP strip
/quiz/fallacy    Fallacy quiz (ported)
/quiz/rebuttal   Rebuttal quiz (ported)
/daily           Daily challenge (ported)
/hot-topics      NEW  news grid, each card → "Debate this"
/debate/$id      NEW  live 1v1 round arena + referee panel
/multiplayer     Lobby + match (ported from multiplayer.js)
/leaderboard     Ported
/profile         Ported (XP, streak, badges)
```

Sidebar nav mirrors the original but as a proper shadcn `Sidebar` (collapsible, keyboard-accessible, active-state aware).

---

## Hot Topics (GNews)

- You'll paste your GNews key when I ask; I'll store it as a Firebase Functions secret (`gnews.key`) — never shipped to the client.
- New callable function `getHotTopics({ category, lang, country })` fetches `top-headlines`, caches results in Firestore for 15 min (keeps you well under 100 req/day even with many users), and returns `{ title, description, source, url, image, publishedAt, topicId }`.
- Client component `HotTopicCard` renders headline, source chip, image, and a "Debate this →" CTA that creates a debate room seeded with the headline.

Categories: general, world, nation, business, technology, science, health, sports.

---

## AI Referee (Live 1v1)

Flow:

1. Player A creates a room from a Hot Topic (or custom motion). Picks side FOR/AGAINST.
2. Player B joins via short code, or "Play vs AI" spawns an AI opponent.
3. Three rounds: Opening (60s) → Rebuttal (45s) → Closing (30s). Timers server-authoritative via Firestore `serverTimestamp`.
4. After each round, `judgeDebateRound` callable function scores both sides on: **Logic (0–25), Evidence (0–25), Rebuttal (0–25), Style/Fallacy-freeness (0–25)**, plus a one-paragraph verdict and a per-side "sharpen this" tip.
5. Final screen: aggregate score, winner, standout moments, badges/XP awarded.

Backend piece: extend `functions/index.js` with `judgeDebateRound` (uses your existing Anthropic setup — I saw `@anthropic-ai/sdk` in the zip) and `spawnAIOpponent` (generates the AI's argument for the current round).

---

## Firebase wiring (kept)

- I'll add Firebase Web SDK v10 (`firebase/app`, `auth`, `firestore`, `functions`) to the Lovable project.
- You paste your `firebase-config.js` values into a chat message; I put non-secret config in `src/lib/firebase.ts` (Firebase web config is publishable, that's expected).
- Firestore rules updated for new collections: `hot_topics_cache`, `debate_rooms`, `debate_rooms/{id}/rounds`. I'll extend your existing `firestore.rules` (I read it — 97 lines, user-scoped patterns already there) and hand you the diff to deploy.
- Cloud Functions changes (`functions/index.js`): add `getHotTopics`, `judgeDebateRound`, `spawnAIOpponent`. You'll run `firebase deploy --only functions` yourself.

I won't touch your Firebase project directly — I'll produce the code and give you the two deploy commands.

---

## UI rebuild

- Tailwind v4 tokens in `src/styles.css`: port the Veritas palette (`--cyan #00e6d0`, `--orange #ff7a1a`, `--bg #0a0d12`, ...) as semantic tokens (`--primary`, `--accent`, `--background`, ...).
- Fonts: Space Grotesk (display) + Inter (body) + JetBrains Mono (numbers/timers) loaded via `<link>` in `__root.tsx`.
- Motion: subtle glow on primary CTAs, animated background (canvas → CSS gradient mesh, lighter than the original), reduced-motion respected.
- shadcn primitives for Button, Card, Dialog, Sheet, Sidebar, Tabs, Progress, Toast. Custom components for `DebateArena`, `RefereeVerdict`, `HotTopicCard`, `RoundTimer`, `ScoreBars`, `XPStrip`.
- Fully responsive; mobile gets bottom-nav instead of sidebar.

---

## Bugs & security fixes I noticed in the zip

- `firebase-config.js` is a plain committed file — fine for web config, but I saw no App Check. I'll add **Firebase App Check (reCAPTCHA v3)** so your Functions/Firestore aren't hammered by scrapers.
- `firestore.rules` allows some broad reads on user-adjacent collections; I'll tighten to `request.auth.uid == resource.data.uid` where applicable and add rate-limit-friendly shapes.
- `functions/index.js` doesn't validate input shapes on callables — I'll add Zod validation and per-user rate limits (max N calls/min via Firestore counter).
- No CORS lockdown on HTTP endpoints — switch AI Referee to `onCall` (auto-CSRF/auth) instead of `onRequest`.
- User-submitted debate text will be length-capped (2000 chars) and stripped of control chars before hitting the LLM to prevent prompt-injection blowups.
- Client never sees the GNews or Anthropic keys — both stay in Functions secrets.

---

## Technical details

- Stack: TanStack Start (existing), React 19, Tailwind v4, shadcn, Firebase Web SDK v10, TanStack Query for cache/invalidation of hot topics and debate room subscriptions.
- Realtime: Firestore `onSnapshot` for debate room state (rounds, submissions, verdicts, timer sync).
- Auth: Firebase Auth (email + Google) — matches your existing setup.
- AI: Anthropic Claude via your existing Functions setup for the referee; system prompt enforces JSON output for scores, parsed with Zod on the function side.
- GNews cache doc shape: `hot_topics_cache/{category_lang_country}` → `{ articles: [...], fetchedAt }`. TTL check in the function.
- Route files under `src/routes/` using flat dot notation; each content route gets its own `head()` with unique title + description.
- Server-authoritative timers: round ends when `serverTimestamp() >= round.endsAt`; client only displays.

---

## Build order

1. Firebase wiring + auth shell (you paste config values).
2. Design tokens + sidebar + home.
3. Port fallacy + rebuttal + daily + profile + leaderboard.
4. Port multiplayer.
5. Hot Topics feed + GNews function (you paste GNews key).
6. Live 1v1 Debate + AI Referee function.
7. Firestore rules + App Check + hardening pass.
8. Polish pass, mobile bottom-nav, empty states, error boundaries.

Ready to start on step 1 when you approve — I'll ask for your Firebase config values then.

<p align="center"><img src="./banner.svg" alt="AngreziKeys — IELTS English from zero, type it learn it" width="100%"/></p>

<p align="center">
  <img src="./logo.svg" width="128" height="128" alt="AngreziKeys logo — premium dark keycap with gradient A" />
</p>

<h1 align="center">AngreziKeys — IELTS English from Zero</h1>
<p align="center"><strong>by Shadab Shaikh</strong></p>

<p align="center">
  <strong>Typing karte-karte Angrezi seekho — IELTS words, sahi spelling, tez fingers.</strong><br/>
  <em>Learn English by typing it — IELTS vocabulary, correct spelling, faster fingers.</em>
</p>

---

## Yeh kya hai? / What is this?

**AngreziKeys** ek free, open-source typing + vocabulary practice app hai, khaas taur par
un learners ke liye jo **IELTS** ki taiyaari kar rahe hain aur saath mein English typing
bhi sudhaarna chahte hain. Har word ko khud type karke practice karo — spelling haath
mein baith jaati hai, aur word yaad bhi ho jaata hai.

**AngreziKeys** is a free, open-source typing and vocabulary trainer built for learners
preparing for **IELTS** who also want to improve their English typing. You practise each
word by typing it yourself, so the spelling sticks in your fingers and the meaning
sticks in your memory.

> Sirf padhna kaafi nahi — type karo, galti karo, sudhaaro, yaad karo.
> *Reading alone is not enough — type it, miss it, fix it, remember it.*

## Features / Khaas baatein

- **IELTS-first vocabulary** — IELTS word lists front and centre, with meanings and
  pronunciation, so exam words get the most practice time.
  *(IELTS ke words sabse pehle — matlab aur pronunciation ke saath.)*
- **Type-to-learn practice** — every word is typed letter by letter; mistakes are
  highlighted instantly so spelling errors get corrected on the spot.
  *(Har word type karo, galti turant dikhegi.)*
- **Chapters & progress** — words are split into short chapters; finish a chapter,
  see your accuracy and speed, and pick up where you left off.
  *(Chhote chapters, progress save — jahan chhoda, wahi se shuru.)*
- **Review & mistake book** — words you get wrong come back for revision, so weak
  words get extra rounds instead of being forgotten.
  *(Galat words dobara aayenge, jab tak pakke na ho jaayein.)*
- **Dictation / listen-and-type** — hear the word and type what you hear, training
  listening and spelling together. *(Suno aur type karo.)*
- **Dark mode & clean UI** — easy on the eyes for long practice sessions, on desktop
  and mobile browsers. *(Lambi practice ke liye aankhon par halka.)*
- **Works offline-friendly** — progress is stored locally in your browser; no account
  needed to start practising. *(Bina account, seedha shuru karo.)*

## Course summary / Course ek nazar mein

| Course | Kiske liye / Who it's for | Focus |
| --- | --- | --- |
| **IELTS Vocabulary** | IELTS Academic / General ki taiyaari karne wale | High-frequency exam words, spelling, meanings |
| **Everyday English** | Roz-marra ki Angrezi sudhaarne wale | Common words, fast & accurate typing |
| **Exam & Academic words** | Students (school, college, competitive exams) | Academic vocabulary aur sahi spelling |
| **Typing drills** | Beginners se advanced typists tak | Speed, accuracy, finger placement |

> Note: AngreziKeys IELTS ki **vocabulary + spelling + typing** practice ke liye hai.
> Yeh official IELTS test ya uska replacement nahi hai — Reading, Writing, Listening
> aur Speaking ki full taiyaari ke liye apni study material ke saath isse jodo.
>
> *AngreziKeys supports IELTS vocabulary, spelling and typing practice. It is not the
> official IELTS test or a substitute for full Reading/Writing/Listening/Speaking prep.*

## Kaise chalaye? / Install & run

Pehle yeh chahiye / Prerequisites: **Node.js** (LTS) aur **Yarn** (ya npm).

```bash
# 1. Repo clone karo / Clone the repository
git clone https://github.com/saq2003/AngreziKeys
cd angrezikeys

# 2. Dependencies install karo / Install dependencies
yarn install
# npm use kar rahe ho toh: npm install

# 3. Dev server chalao / Start the dev server
yarn dev
# npm: npm run dev
```

Phir browser mein woh address kholo jo terminal mein dikhe (aam taur par
`http://localhost:5173`). Bas — practice shuru!

*Then open the address printed in the terminal (usually `http://localhost:5173`)
and start practising.*

### Production build

```bash
yarn build     # production build banao / create the production build
```

Build output ko kisi bhi static host (GitHub Pages, Vercel, Netlify, apna server)
par deploy kar sakte ho.

### Docker (optional)

Repo mein `Dockerfile` aur `docker-compose.yaml` bhi hain:

```bash
docker compose up --build
```

## Branding / Logo

- `logo.svg` — AngreziKeys ka original logo: teal-green keyboard keycap par safed
  **A**, neeche typing-cursor wali line. Koi copied asset nahi — yeh design isi
  project ke liye banaya gaya hai.
- `favicon.svg` — usi logo ka chhota, saaf version jo browser tab (16×16) mein bhi
  saaf dikhta hai.

App mein lagane ke liye / To use in the app: `logo.svg` ko `src/assets/logo.svg`
par aur `favicon.svg` ko `public/` mein rakho, phir `index.html` mein favicon link
update karo.

## Credit & License / Shukriya aur license

AngreziKeys, **[RealKai42/qwerty-learner](https://github.com/RealKai42/qwerty-learner)**
par based hai — ek badhiya open-source typing/vocabulary trainer. Original authors
aur contributors ka dil se shukriya. 🙏

*AngreziKeys is based on
[RealKai42/qwerty-learner](https://github.com/RealKai42/qwerty-learner), an excellent
open-source typing and vocabulary trainer. Heartfelt thanks to its original authors
and contributors.*

Yeh project **GNU General Public License v3.0 (GPL-3.0)** ke under hai — matlab aap
isse use, study, modify aur share kar sakte hain, bas wahi azaadi aage bhi bani
rehni chahiye. Poori details ke liye repo ki `LICENSE` file dekho.

*This project is licensed under the **GNU General Public License v3.0 (GPL-3.0)** —
you may use, study, modify and share it, as long as the same freedom is passed on.
See the `LICENSE` file in the repository for the full text.*

---

<p align="center"><strong>Roz thoda type karo, roz thodi Angrezi pakki karo. ⌨️</strong></p>

## IELTS from zero / Bilkul shuru se
Interface English mein hai; meanings aur instructions Hindi/Hinglish support ke saath.
Dictionary: **19,700 IELTS words** — Hindi + Hinglish + simple English meaning, pronunciation, example.
Course: [IELTS from Zero](docs/angrezikeys/IELTS-FROM-ZERO.md) — Pre-A1 se C1, roz 2 ghante ka plan.
Release notes: [docs/angrezikeys/RELEASE-NOTES.md](docs/angrezikeys/RELEASE-NOTES.md)

Keywords: IELTS vocabulary, learn English from zero, Hindi to English, Hinglish, IELTS preparation India, typing practice, spaced repetition.

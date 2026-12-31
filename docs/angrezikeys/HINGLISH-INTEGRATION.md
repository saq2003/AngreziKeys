# AngreziKeys — Hinglish UI + Hindi Meanings: Integration Notes

Team: Senior-4,5 + Juniors 21–30. Reference (read-only): `~/workspace/qwerty-audit-b`
(Qwerty Learner, React 18 + i18next 23.7.6 + react-i18next 13.5.0 — `package.json`).
Design/UI layout unchanged — sirf strings badalte hain.

## Deliverables (is folder mein)

| File | Kya hai |
|---|---|
| `translation.hi-Latn.json` | Hinglish (Roman Hindi) i18n dictionary, main UI ke **480 keys / 29 namespaces**, existing `src/locales/en/translation.json` ke exact key structure par mapped |
| `ielts-hindi-meanings-200.json` | **200 IELTS words** ke Hindi meanings (Devanagari + Hinglish) + example sentence |
| `INTEGRATION.md` | Ye file — exact files jahan change karna hai |

## 1. Existing i18n setup (grep se verified)

- `src/i18n/index.ts` — i18next init. Abhi sirf 2 languages: `export type InterfaceLanguage = 'zh' | 'en'`,
  resources `{zh, en}`, `fallbackLng: 'zh'`, storage key `interfaceLanguage`,
  aur comment: *"Both files must have the same keys, so a missing translation fails the type check"*
  (`Record<InterfaceLanguage, typeof zh & typeof en>`).
- `src/locales/en/translation.json` — 1532 keys, 46 namespaces. `src/locales/zh/translation.json` — same keys.
- Language switch UI: `src/pages/Typing/components/MoreMenu.tsx:42-43` (2-way toggle en↔zh)
  aur `src/pages/Typing/components/Setting/ViewSetting.tsx:11-14` (`languages` array zh/en).
- `src/store/backupStateAtom.ts:81,239-243` — backup restore par `InterfaceLanguage` use hota hai.
- `src/i18n/dictionary.ts` — dictionary/tag/shelf names sirf `i18n.language === 'en'` par English hote hain,
  warna original (Chinese) naam dikhta hai.

## 2. Kya translate hua (480 keys, main UI poora)

Namespaces poore ke poore (koi key missing nahi inmein): `app, chapter, common, header, sidebar,
start, practice, dictation, listening, errorBook, wordBook, result, gallery, footer, hotkeys,
dailyReview, autoReview, knownWords, missedPractice, chapterText, example, wordList, keyboard,
pronunciation, accent, phonetic, language, speed, word`.

Headline mapping (existing English string → Hinglish):

| Key | English (existing) | Hinglish |
|---|---|---|
| `gallery.start` | Start practice | **Practice Shuru Karo** |
| `start.start` | Start | **Practice Shuru Karo** |
| `header.errorBook` | Mistake book | **Galti Wale Words** |
| `header.reviewMode` | Mistake review | **Galti Wale Words ka Review** |
| `header.dictation` / `listening.name` | Dictation / Listen | **Sunke Likho** |
| `listening.toggle` | Listen and spell the words | Sunke words ki spelling likho |
| `header.translation` / `word.translation` | Translation | **Hindi Meaning** |
| `common.goPractice` | Go to practice | Practice Karo |
| `result.allCorrect` | Nice work! All correct! | Bahut badhiya! Sab sahi! |
| `errorBook.empty` | No mistakes yet | Abhi koi galti nahi |
| `practice.start` | Press any key to start | Shuru karne ke liye koi bhi key dabao |
| `sidebar.memorize` | Cards | Cards (same) |
| `dailyReview.start` | Review {{total}} words | {{total}} words review karo |

Validation (script se): har key `en` mein exist karti hai, har `{{placeholder}}` en jaisa hi hai,
29 namespaces mein ek bhi key missing nahi. JSON valid hai.

## 3. Kya abhi translate NAHI hua (1052 keys) — fallback English chalega

`analysis` 200, `article` 124, `memorize` 103, `settings` 93, `donate` 91, `sentence` 88,
`phone` 76, `importDict` 75, `dailyWords` 69, `autoSave` 40, `ownDict` 26, `yearReview` 22,
`share` 22, `friendLinks` 7, `about` 7, `fingerKeyboard` 6, `saveFailure` 3.
Note: `settings` pending hai, isliye Settings screen ke labels (jaise `settings.view.language`)
abhi English dikhenge — agla batch wahi hona chahiye. `donate` AngreziKeys mein shayad hatana hi hai.

## 4. Integration — exact files aur changes

### 4.1 Nayi locale file rakho
`translation.hi-Latn.json` → app repo mein `src/locales/hi-Latn/translation.json`
(existing pattern: `src/locales/en/translation.json`, `src/locales/zh/translation.json`).

### 4.2 `src/i18n/index.ts`
```ts
import hiLatn from '@/locales/hi-Latn/translation.json'
export type InterfaceLanguage = 'zh' | 'en' | 'hi-Latn'
// partial locale hai, isliye type relax karo (warna missing keys par type fail):
const translations: Record<InterfaceLanguage, typeof en> = { zh, en, 'hi-Latn': hiLatn as typeof en }
// init mein:
resources: { zh:{translation:translations.zh}, en:{translation:translations.en},
             'hi-Latn':{translation:translations['hi-Latn']} },
fallbackLng: 'en',   // pehle 'zh' tha; Hinglish ke missing 1052 keys English mein girenge, Chinese mein nahi
```
Saath mein usi file mein:
- `getInitialLanguage()`: saved value `'hi-Latn'` bhi accept karo; AngreziKeys default `'hi-Latn'` rakho.
- `updateDocument()`: `document.documentElement.lang = language === 'hi-Latn' ? 'hi-Latn' : ...`
- `followLanguage()`: `saved === 'hi-Latn'` condition add karo.

### 4.3 Language switch UI (2 jagah)
- `src/pages/Typing/components/Setting/ViewSetting.tsx:11-14` — `languages` array mein add:
  `{ value: 'hi-Latn', name: 'Hinglish', lang: 'hi-Latn' }`
- `src/pages/Typing/components/MoreMenu.tsx:42-43` — abhi 2-way toggle hai; 3-way cycle karo
  (en → Hinglish → zh) ya menu mein teeno options dikhao. Label usi language mein likho jismein
  switch hoga (file ka existing comment yahi kehta hai): Hinglish ke liye `"Hinglish mein karo"`.

### 4.4 Dictionary names Hinglish mein Chinese na dikhein
`src/i18n/dictionary.ts` mein 4 jagah `i18n.language === 'en'` check hai
(`getDictionaryName`, `getDictionaryDescription`, `getTagName`, `getShelfText`).
Inhe `i18n.language !== 'zh'` karo, warna Hinglish user ko dictionary ke Chinese naam dikhenge
(English naam `src/locales/en/dictionaries.json` se aayenge).

### 4.5 Backup restore
`src/store/backupStateAtom.ts:239-243` — `InterfaceLanguage` type widen hone se compile ho jayega;
restore par purana backup (`zh`/`en`) bhi chalta rahega. Koi data migration nahi chahiye
(storage key `interfaceLanguage` same hai).

### 4.6 Hindi meanings ko word data mein jodna
Existing dict format (`public/dicts/IELTS_3_T.json`, jo `src/resources/dictionary.ts:2140-2151`
mein `id:'ielts'`, 3575 words hai): `{ "name": "word", "trans": ["..."], "ukphone": "...", "usphone": "..." }`.
`trans` screen par `src/pages/Typing/components/WordPanel/index.tsx:228` mein
`currentWord.trans.join('；')` se judta hai — AngreziKeys mein separator `', '` karo.
Merge rule: `ielts-hindi-meanings-200.json` ke `word` (lowercase) se dict ke `name.toLowerCase()`
match karke `trans = ["<devanagari> (<hinglish>)"]` set karo, jaise `"प्रदूषण (pradushan)"`.
Jo words match na hon, unka purana (Chinese) `trans` hata kar khaali chhodo — Chinese meaning
Hinglish user ke kaam ka nahi. Type: `src/typings/index.ts:34` `trans: string[]` — koi change nahi.

## 5. Hindi meanings sample — data notes

- 200 words reference ke `chapter-texts/ielts.json` (179 chapter stories, 2108 unique words)
  ke **pehle 200 unique words** hain, usi order mein — taaki har word ka example usi ki
  chapter story se mile. `example.en` asli sentence hai us chapter se (`chapterId`/`chapterTitle` diya hai).
- `example.hi` abhi gloss hai ("Is sentence mein 'pollution' ka matlab hai: pradushan.") —
  poora sentence translation nahi. Full Hindi translation agle batch mein.
- Har entry: `word, pos, hindi.devanagari, hindi.hinglish, example.en, example.hi, chapterId, chapterTitle`.
- Dhyaan: ye 200 words chapter-story vocabulary hain, `IELTS_3_T.json` (3575) se overlap partial hoga.
  Poori IELTS list ke meanings ke liye wahi format mein batch-wise badhana hai (200 → 3575).

## 6. Style rules (aage ke batches ke liye)

- Hinglish = Roman Hindi, roz-marra ki boli ("Practice Shuru Karo", "Galti Wale Words", "Sunke Likho").
- Technical words English hi rakho: chapter, dictionary, keyboard, accuracy, stats, backup, export.
- Buttons imperative rakho: "Band Karo", "Phir Try Karo", "Export Karo".
- `{{placeholder}}` kabhi translate/change mat karo; numbers/dates i18next formatting par chhodo.
- Devanagari sirf word meanings mein; UI poori Roman script mein (user ki preference).

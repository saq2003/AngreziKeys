# Article library

AngreziKeys ka focus IELTS hai: articles typing ke saath reading speed, spelling aur
common IELTS-style vocabulary pakki karne ke liye hain.

- List (easy to hard): `src/resources/articles.ts`
- Text: `public/article-texts/<id>.json`, article khulne par hi download hota hai.
- "Words you have practised, in these articles" ke words build time par
  `scripts/articleWords.js` text se nikaalta hai; naya article add karte time
  alag se list nahi banani.

Text paragraphs ki list hai. Har paragraph me kuch lines hain, har line ek typing
chunk hai: `{ "en", "zh" }`. `en` me sirf keyboard se type hone wale characters
rakho. Akele `-` ko type nahi karna padta, space use saath le jaata hai.
`zh` legacy translation field hai; jab tak code/data batch use rename nahi karta,
usme English/Hinglish meaning hi likho. AI-translated text page par labelled
hota hai.

## Editing rules

- `id` aur line count mat badlo: user progress aur scores "article + line number"
  se saved hain. Wording badal sakte ho; lines add/remove karni hain to naya `id` do.
- Pehla article short rakho aur sentences repeat mat karo; naye user ki pehli
  practice wahi hoti hai.
- Naya author `src/resources/articleAuthors.ts` me add karo, naam bilkul
  `articles.ts` jaisa rakho, taaki search use dhoondh sake.
- Change ke baad `yarn check:dicts` chalao.

## What can be included

Sirf woh text jiska reuse allowed ho:

- Public-domain text (author ko guzre 70+ saal aur pehle US publication rules
  satisfy hon), official speeches, author-declared uncopyrighted text, CC0 text.
- Licensed text jahan licence copying aur modification allow kare: MIT, CC BY,
  CC0, ya author ka clear public-domain statement.
- English text kisi named source repository se lo, memory se mat likho;
  public-domain editions aksar original se alag hote hain.
- `source` me original source ka link rakho; list aur results page use dikhate
  hain, use hatao mat.
- Licensed article ke liye `license`, `licenseUrl` aur apne changes ke liye
  `changes` likho. MIT/CC BY attribution page par dikhta hai, use hatao mat.
  MIT ke liye copyright notice aur full licence text
  `public/article-licenses.txt` me bhi add karo.

Existing sources me Standard Ebooks, GITenberg, Leo Babauta, plainlanguage.gov,
OpenStax, Pratham Books aur kuch public-domain speech collections shamil hain.
Kisi article me original se jo farq hai (omission, punctuation fix, numbering
hatana, accent/syllable marks hatana, chhota excerpt), woh us article ke
`changes` field me likho.

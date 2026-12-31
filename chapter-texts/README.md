# Chapter texts

Ek chapter ke words type karne ke baad results page par unhi words se bana ek
short text type kar sakte ho. AngreziKeys me iska main use IELTS words ko
sentence context me practice karna hai. Texts aur unke translations AI-generated
hain aur page par labelled hain.

- Har file short texts ka ek set hai; file name us dictionary ka `id` hai jiske
  liye woh pehle likha gaya tha. Saari English dictionaries saare texts share
  karti hain.
- Build time par `scripts/chapterTexts.js` har dictionary ke har chapter ke
  liye ek text dhoondhta hai: chapter ke kam se kam aadhe words text me exact
  form me hon, aur dictionary meaning text wale meaning se match kare. Kai
  texts match hon to sabse zyada words use karne wala chuna jaata hai.
- Dictionary ka order badle, words add hon ya meaning badle to yahan kuch
  badalne ki zarurat nahi; build dobara match karta hai. `yarn check:dicts`
  check karta hai ki har text apni dictionary me ab bhi match karta hai.
- Browser sirf current dictionary ki list (kin chapters me text hai) aur khula
  hua ek text download karta hai.

| Field   | Meaning |
| ------- | ------- |
| `id`    | Practice records isse text dhoondhte hain; ek baar set ho jaye to mat badlo. Sentences add/remove/reorder karo to naya `id` do |
| `title` | English title. `titleZh` legacy translated-title field hai; jab tak code/data use rename nahi karta, usme English/Hinglish title rakho |
| `words` | Text me practice hone wale words aur unka text wala meaning. Word/phrase dictionary wali spelling me ho; changed form count nahi hota |
| `text`  | Paragraphs me sentences, har sentence `{ "en", "zh" }`. `en` me sirf keyboard se type hone wale characters; `zh` legacy translation field hai, usme English/Hinglish meaning rakho |

Text pehle padhne me natural hona chahiye: har sentence pichhle se jude. Jo word
fit na ho, use zabardasti mat ghusao.

## Other-language texts

German, Korean, French aur Spanish words aksar form badalte hain, isliye unke
texts exact-match se nahi dhoondhe jaate. Woh batate hain ki kis dictionary ke
liye hain, lagataar kuch chapters cover karte hain, aur last chapter ke baad
milte hain.

| Field          | Meaning |
| -------------- | ------- |
| `language`     | `de`, `ko`, `fr` ya `es`. English texts me yeh field nahi hota |
| `dict`         | Dictionary ka `id` |
| `from`, `to`   | Pehla aur last word, dictionary wali spelling me. Text `to` wale chapter me rakha jaata hai |
| `words`        | Use hue words aur dictionary meaning; nouns article ke saath. Text wali form highlighting, blanking aur meaning dikhane ke kaam aati hai |
| `forms`        | Text wali form (lowercase) aur uska base word. Na likho to same-prefix guess hota hai, jo kuch forms miss ya galat guess kar sakta hai |
| `text` ka `en` | Us language ka sentence. Straight quotes use karo |

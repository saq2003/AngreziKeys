# Examples and collocation tips

AngreziKeys ka focus IELTS hai: examples simple, natural aur exam-useful hon,
collocations IELTS writing/speaking me kaam aane wali hon.

- `en.json`: saari English dictionaries ke shared examples, word se lookup.
  Ek word sirf ek baar.
- `other-meanings.json`: word ka meaning alag dictionaries me alag ho to
  meaning-wise override. `for` me woh meaning text; usi item me us meaning ke
  `c`, `m`, `k` ya `none` bhi de sakte ho.
- `phrases.json`: phrase/collocation examples (AI-generated), non-root English
  dictionaries par, sirf word page par (sentence mode me nahi). `form`
  continuous (`"putting off"`) ya split array (`["keep", "posted"]`) ho sakta
  hai taaki dictation me poora phrase blank ho. `other` = meaning-wise override.
- `notes.json`: English/programmer dictionaries ke default collocations (`c`)
  aur tips (`m`, `k`), ya `none` + reason. AI-generated.
- `senses.json`: kai common meanings wale words, har meaning ka ek example.
  `scripts/examples.js` ka `sensesPlugin` per-dictionary `/senses/` files
  banata hai, sirf word-card ke liye.
- `forms.json`: irregular English forms, word se lookup. Regular forms mat
  likho. ECDICT (MIT) aur WordNet se checked.
- `ja.json`: Japanese examples/collocations/tips, key `romaji\tnotation`,
  `other` override ke saath. AI-generated.
- `code.json`, `de.json`, `ko.json`, `fr.json`, `es.json`, `ru.json`,
  `it.json`, `pt.json`, `id.json`, `kk.json`: programming API/commands
  (key `dictId\tname`) aur un languages ke examples/tips. `krdict` marked
  Korean examples chhod kar sab AI-generated. Meaning alag ho ya simpler
  sentence chahiye to `other` use karo (`for` = dictionary ka poora meaning);
  `c`/`m`/`k` na likho to outer tips use honge. `other` me `dict` likho to
  entry sirf usi dictionary ke liye hogi.

Build par `scripts/examples.js` per-dictionary example files
(`build/examples/`) aur collocation/tip files (`build/notes/`) banata hai.
Tip file tabhi download hoti hai jab zarurat pade (Tab se usage, chapter ke
baad bhoole words, mistakes/word-book). Nayi dictionary ko alag config nahi
chahiye.

| Field     | Meaning |
| --------- | ------- |
| `en`      | English sentence, sirf keyboard-typeable punctuation |
| `ja`      | Japanese sentence (sirf Japanese dictionaries) |
| `text`    | Non-English / programming example text |
| `zh`      | Legacy meaning field; rename hone tak English/Hinglish meaning rakho |
| `form`    | Sentence wali form (lowercase); entry jaisi ho to mat likho |
| `krdict`  | Korean source entry `id`; change par `"edited": true` |
| `tatoeba` | Sentence source; na ho to AI-generated, page par labelled |

## Collocations and tips

| Field  | Meaning |
| ------ | ------- |
| `c`    | 2-3 collocations `[English, meaning]`; pehli sabse important, results page sirf wahi dikhata hai |
| `m`    | Ek short tip |
| `k`    | Tip type: `spell`, `diff`, `split`, `use`; sure na ho to mat likho |
| `none` | Tip na hone ka reason (jaise "proper noun"), sirf maintainers ke liye |

## Irregular forms (`forms.json`)

Do forms hon to `/` se alag karo, common pehle: `v` = verb
`[past, past participle]`, `n` = noun plural, `a` = `[comparative,
superlative]`, `m` = note jab form sirf ek meaning par lage. Dictionary me
woh part of speech na ho to form mat dikhao (`saw` sirf tool ho to `sawed` nahi).

## Common meanings (`senses.json`)

Har word 2-3 meanings, sabse common pehle, order mat badlo. Fields: `pos`
(part of speech), `zh` (legacy meaning field, English/Hinglish meaning), `en`
(example; na likho to `en.json` wala, source ke saath), `enZh` (legacy
translation field), `form`. Sentences AI-generated aur ek-ek checked hain;
naya/change kiya sentence bhi dhyaan se padho. Build sirf dictionary ke
explain kiye meanings rakhta hai; do se kam bachein, ya dictionary ka example
`en.json` se alag ho, to word include nahi hota.

## Same word, different meaning

Ek example ek hi meaning se match karta hai (`turkey` country vs bird). Aise
meanings `other-meanings.json` me rakho: item me `en` + `zh` hon to un
meanings ke liye wahi sentence, sirf `for` ho to example mat dikhao. Usi item
me `c`/`m`/`k` likho to un meanings ke liye sirf wahi tips; `notes.json` wala
galat ho aur kuch aur na ho to `none`; dono na hon to `notes.json` wala chalega.

Lookup pehle exact-case, phir lowercase: `John`/`john` aur `WHO`/`who` alag
hain, isliye names/places/abbreviations ki alag capitalised entry rakho
(suitable tip na ho to `"none": "proper noun"`). Meaning compare me sirf
meaning text count hota hai, part of speech/punctuation nahi. Unlisted
meanings `en.json` + `notes.json` use karte hain. Dictionary ek word kai baar
list kare aur meanings alag examples se match hon to kuch nahi dikhta.
Meaning badalne par `for` wala meaning gayab ho to `yarn check:dicts` warn
karta hai; woh missing names/abbreviations bhi pakadta hai.

## Sources and licences

`tatoeba` sentences [Tatoeba](https://tatoeba.org) se,
[CC BY 2.0 FR](https://creativecommons.org/licenses/by/2.0/fr/) par. `id`/
`author` English sentence ke, `zhId`/`zhAuthor` translation ke; original
`https://tatoeba.org/sentences/show/<id>` par hai. Edit par `tatoeba` rakho +
`"edited": true`; poora rewrite karo to `tatoeba` hata do.

`krdict` Korean sentences National Institute of Korean Language ke
[Korean-English Learners' Dictionary](https://krdict.korean.go.kr) se,
[CC BY-SA 2.0 KR](https://creativecommons.org/licenses/by-sa/2.0/kr/) par;
entry `https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=<id>`.
Koi bhi change (spacing/punctuation bhi) par `"edited": true`, rewrite par
`krdict` hata do. Uski audio use nahi kar sakte.

Korean, French, Spanish, Italian, Portuguese, Indonesian aur naye German
examples me `form` likho: poori sentence wali form, lowercase (Korean me
particle/ending ke saath; separable verb list me, jaise `["steht", "auf"]`).
Entry jaisi ho to mat likho; noun ka article count nahi hota. Page isse word
highlight aur dictation me blank karta hai.

Bina `tatoeba`/`krdict` wale examples, phrases, collocations aur tips
AI-generated hain aur UI me labelled hain. Change ke baad `yarn check:dicts`
chalao.

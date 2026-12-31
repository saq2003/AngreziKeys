# Changelog

AngreziKeys ka focus IELTS hai; changelog me wahi changes likho jo IELTS
learners ko dikhai dein ya unke kaam aayein.

Pages `/changelog/` aur `/changelog/en/` hain. Build time par
`scripts/changelogPage.js` is folder se dono pages banata hai.

## Add an entry

User ko dikhne wala change live ho to `entries.json` ke sabse upar ek entry
add karo:

```json
{"date": "2026-12-30", "level": "major", "zh": ["Title", "One or two sentences"], "en": ["Title", "One or two sentences"], "refs": [1288], "by": ["GitHub username"], "dictionaries": 37},
```

`zh` legacy field hai; jab tak code/data use rename nahi karta, usme bhi wahi
English/Hinglish title aur description rakho jo `en` me hai.

- `date`: `master` me merge hone ka din. Nayi entry sabse upar.
- `level`: bahut bade update ke liye `milestone`, normal feature ya dictionary
  batch ke liye `major`. Chhote changes ke liye entry mat banao.
- `refs`: PR numbers; PR na ho to commit SHA ke pehle 8 characters.
- `by`: author ke alawa contributors. Koi na ho to field chhod do. Pehli baar
  aane wale person ko `years.json` me us saal ke `people` me bhi add karo.
- `dictionaries`: is entry me kitni nayi dictionaries add huin. Dictionary page
  ke neeche "recently added" sabse recent aisi entry use karta hai; ek hi PR ki
  kai entries jud jaati hain.
- Sirf user ko mehsoos hone wale changes likho, internal changes nahi.

Format galat ho to build ruk jaata hai aur batata hai ki kaunsi entry galat hai.

## A new year

`years.json` ka `years` har saal ka intro, screenshots aur naye log rakhta hai;
na likho tab bhi page dikhta hai. `screens` opening ke purane pages hain;
screenshots `public/changelog/` me 1600x1000 size ke rakho.

Opening serif font me sirf `serif-letters.txt` wale characters hain. Uske alawa
koi character add karo to `public/changelog/` ki teen font files (Newsreader
aur Noto Serif) dobara subset karo aur list update karo.

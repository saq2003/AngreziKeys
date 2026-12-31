# How to add a new dictionary

AngreziKeys ka focus IELTS hai, isliye nayi dictionary IELTS vocabulary,
collocations aur exam-useful words ko priority de.

> Sirf apni personal word list practice karni hai to code change ya PR ki
> zarurat nahi. Site par dictionary import page se text paste karo, ya
> `.xlsx` / `.xls` / `.csv` / `.tsv` / `.txt` / `.md` file drag-and-drop karo.

Sab users ke liye dictionary contribute karni hai to neeche wale steps follow karo.
Source file ready rakho, taaki review asaan ho.

## No coding? Request it

GitHub par "Dictionary Request" se shuru hone wala issue kholo, dictionary ka
purpose aur source batao.

## Do it yourself

### 1. File format

Dictionary file `public/dicts/<name>.json` me rakho. Format:

```json
[
  { "name": "achieve", "trans": ["v. haasil karna, achieve karna"] },
  { "name": "significant", "trans": ["adj. important, kaafi zyada"] }
]
```

Source ko is format me badalne ke liye koi ek fixed tareeka nahi hai. Chhoti
list manually ya kisi AI tool se convert karo, badi list ke liye conversion
script likho, ya CSV/TSV ko JSON me badalne wala tool use karo. Converted
output ko hamesha khud check karo.

### 2. Index entry

`src/resources/dictionary.ts` me entry add karo:

```ts
{
  id: 'ielts-example',
  name: 'IELTS Example',
  description: 'IELTS ke important words',
  category: 'IELTS',
  tags: ['IELTS'],
  url: '/dicts/ielts-example.json',
  length: 100,
  language: 'en',
  languageCategory: 'en',
}
```

- `id` sab dictionaries me unique ho.
- `name` / `description` users ko dikhne wala naam aur detail hai.
- `category` / `tags` existing dictionaries dekh kar rakho.
- `url` dictionary file ka path hai.
- `length` words ki count hai; `node scripts/update-dict-size.js` se update karo.
- `language` / `languageCategory` dictionary ki language batate hain.

Shelf/series grouping `src/resources/dictionaryShelves.ts` me hai; nayi `id`
ko sahi shelf me add kar sakte ho. English UI ke naam/description
`src/locales/en/dictionaries.json` me `id` ke under add karo; na add karo to
original text dikhega.

### 3. Check and test

```sh
yarn install
yarn check:dicts
yarn dev
```

`yarn check:dicts` file format, entry count aur shelf index check karta hai.
Phir `http://localhost:5173` par dictionary list me nayi dictionary khol kar
practice karke dekho. Sab sahi ho to PR bhej do.

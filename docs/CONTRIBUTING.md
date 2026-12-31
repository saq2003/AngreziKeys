# Contributing

AngreziKeys ek IELTS-focused typing aur vocabulary practice app hai.
Contributions IELTS learners ke liye useful, simple aur accurate rakho.

## Where PRs come from

1. GitHub par "Help Wanted" marked features aur bugs.
2. Users ke reported needs aur bugs.
3. Contributors ke apne useful feature/bug-fix ideas.

## Before starting a PR

1. Issue area me discuss karke confirm karo ki change project ke liye sahi hai
   aur existing code/plans par uska kya asar hoga.
2. Related issue banao (agar pehle se nahi hai). Problem, proposed solution,
   details aur expected work clear likho.
3. Issue lene ke baad, complex kaam ko chhod kar, use lagbhag ek hafte me
   complete karne ki koshish karo, taaki dusre contributors blocked na hon.

## During the PR

1. Coding shuru karte hi draft PR kholo, taaki early feedback mil sake.
2. Technical ya direction wale sawal issue/PR me discuss karo. Code project ke
   standards par ho, tested ho aur jahan zarurat ho docs updated hon.
3. Review comments ka jawab do, feedback par improve karo, aur existing code
   style aur comments ka pattern follow karo.
4. Push se pehle local checks chalao (yeh `.github/workflows/quality.yml` aur
   `.github/workflows/e2e.yml` ke main checks hain):

   ```sh
   yarn type-check
   yarn lint:src
   yarn test:romaji
   yarn test:unit
   yarn check:dicts
   ```

Har corner case cover na ho to tension mat lo, khaas karke naye contributors ke
liye. Apna best karo; review me hum saath me use behtar karenge.

## After the PR

1. Related issue ko complete mark karo aur confirm karo ki code main branch
   (`master`) me merge ho gaya hai.
2. Agar change kisi user request se aaya tha, to wahan reply karke bata do.

## Code of conduct

- Har contributor ki respect karo, chahe skill level, experience, gender,
  sexual orientation, race, religion ya nationality kuch bhi ho.
- Criticism open mind se suno aur dusron ke feedback ko accept karo.
- Sirf valuable, on-topic contributions bhejo jo project standards follow karein.
- PR ya discussion me rude/abusive language, spam ya offensive content mat bhejo.
- Plagiarism, dusron ka code churaana, ya jaan-bujh kar nuksaan pahunchaana
  allowed nahi hai.
- Off-topic flooding mat karo; discussion topic par rakho.
- Law aur GitHub rules follow karo; illegal ya obscene content mat post karo.

## Feedback

Sawal ya suggestion ho to issue area me likho. Sawal poochhne, PR bhejne,
suggestion dene aur doubt uthane se daro mat.

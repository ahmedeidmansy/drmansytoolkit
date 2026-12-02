# Ortho Toolkit

Free, open-source orthopaedic scores, decision rules and classifications. English and Arabic (one language per screen). Opens from a plain link on any phone, no install, works offline after the first load.

**Live site:** https://ahmedeidmansy.github.io/drmansytoolkit/

Author: [@ahmedeidmansy](https://github.com/ahmedeidmansy). Licence: MIT.

> For education and reference only. Not a substitute for clinical judgment. Always check the original source. The site collects and stores no data: everything runs in your browser.

## What is included

**Calculators** (tick or enter each item, get the total and the published interpretation):
Mirels score, MESS, Kocher criteria (paediatric hip), Ottawa ankle rules, QuickDASH, Oswestry Disability Index, SINS, TLICS, SLIC, RUST, Beighton, Nottingham Hip Fracture Score, Ottawa knee rules, BMI, body surface area, Cockcroft-Gault creatinine clearance, Nadler blood volume with Gross allowable blood loss, LRINEC, Wells score for DVT, the 2018 ICM periprosthetic joint infection definition, Caprini VTE score, SARC-F, tranexamic acid renal dose table, DAS28-ESR, Insall-Salvati ratio, Glasgow Coma Scale, NEXUS, and local anaesthetic maximum dose by weight (lidocaine, lidocaine with adrenaline, bupivacaine). Drug and formula pages show their sources and date, refuse out-of-range inputs, and say to check your local formulary. Each page has a verification line stating how many independent sources agree and what is unconfirmed.

**Classifications** (tap a type to see it): Garden, Pauwels, Vancouver (periprosthetic femur), Gustilo-Anderson, Schatzker, Kellgren-Lawrence, Lauge-Hansen, Hawkins, Sanders, Mason, Neer (fragment definition), Lichtman, Gartland, Salter-Harris, Young-Burgess (overview).

Every item lists its sources in the page. See [SOURCES.md](SOURCES.md) for the full list and for what was left out and why.

## Rules for content

- Each item comes from a published source, listed per item. No content from memory alone.
- Formula and source are shown. No dosing or treatment advice.
- No patient data, ever.
- Questionnaire wording (QuickDASH, ODI) is not reproduced. The calculators take the item scores from the completed form.

## Run locally

```
python3 -m http.server 8000     # then open http://localhost:8000
node test/calc.test.js          # calculator tests
node test/scores.test.js        # data-driven score tests
node test/formulas.test.js      # worked numbers for formula and dose calculators
```

Plain HTML, CSS and JavaScript. No build step.

## Contributing

Pull requests are welcome. A new item needs a citable source (original paper or a standard reference) and the same item in Arabic. For calculators, add tests in `test/calc.test.js`.

## Languages

English and Arabic are built in. Other languages are packs (`lang-xx.js`, registered in `langs.js`). A pack can hold interface strings and a string-to-string map for content; anything missing falls back to English, string by string. Packs for Chinese, Japanese and Hindi currently hold the interface only and are labelled "machine-translated, unreviewed" on screen. Dosing pages are always shown in English until a pack is reviewed. To add a language, copy `lang-zh.js`, change the code and strings, and add a script tag in `index.html` and the file list in `sw.js`.

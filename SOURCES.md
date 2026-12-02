# Sources and verification notes

All pages were read on 2 Dec 2026. Items were written from these pages and paraphrased.

## Calculators

| Item | Sources |
|---|---|
| Mirels score | Mirels H, Clin Orthop Relat Res 1989;249:256-264 (https://pubmed.ncbi.nlm.nih.gov/2684463/). Tables and bands: Classifications in Brief, CORR 2010 (https://pmc.ncbi.nlm.nih.gov/articles/PMC3049613/) |
| MESS | Johansen K et al, J Trauma 1990;30(5):568-572 (https://pubmed.ncbi.nlm.nih.gov/2194732/). Component table: https://www.orthofracs.com/adult-fractures/principles/mangled-extremity-severity-score/ . Threshold 7: https://pmc.ncbi.nlm.nih.gov/articles/PMC2989115/ |
| Kocher criteria | Kocher MS et al, J Bone Joint Surg Am 1999 (https://pubmed.ncbi.nlm.nih.gov/10608376/). Probabilities as in the abstract: under 0.2, 3.0, 40.0, 93.1, 99.6 percent |
| Ottawa ankle rules | NSW Emergency Care Institute (https://aci.health.nsw.gov.au/ecat/appendices/ottawa-ankle-adult); Stiell IG et al, JAMA 1993;269:1127 |
| QuickDASH | Institute for Work & Health scoring sheet (https://dash.iwh.on.ca/sites/dash/files/downloads/QuickDASH_scoring_2010.pdf). Formula ((sum / n) - 1) x 25, at least 10 of 11 items |
| Oswestry Disability Index | Fairbank JCT, Pynsent PB, Spine 2000 (https://pubmed.ncbi.nlm.nih.gov/11074683/). Missing-section rule: https://pmc.ncbi.nlm.nih.gov/articles/PMC2647244/ |

## Classifications

All from the open-access Clin Orthop Relat Res "Classifications in Brief" series on PubMed Central unless noted: Garden PMC6259691 (also source for Pauwels); Vancouver PMC3069264; Gustilo-Anderson PMC3462875; Schatzker PMC3549155; Kellgren-Lawrence PMC4925407; Lauge-Hansen PMC4562928; Sanders PMC6370083; Mason PMC3348319; Lichtman PMC6554122; Gartland PMC4294919; Salter-Harris PMC5052189; Young-Burgess PMC4079881. Hawkins: PMC6105488. Neer fragment definition: PMC3261246. All at `https://pmc.ncbi.nlm.nih.gov/articles/<id>/`.

## Verification

- `node test/calc.test.js` checks every calculator against its published formula, tables, thresholds and boundary values (for example QuickDASH all 1s = 0 and all 5s = 100; ODI with a skipped section uses a denominator reduced by 5; Mirels bands at 7, 8 and 9; Kocher probability for 0 to 4 predictors).
- **Not verified against a published worked example:** no worked numerical example was found in the sources read for any calculator, so none could be tested that way. The calculators are verified against the published rules and tables instead.

## Left out on purpose

- Questionnaire item wording for QuickDASH and ODI (owned by the instrument owners).
- ODI and QuickDASH interpretation bands: no band table was read in the sources used.
- Weber/AO-OTA, Tile, Harris Hip Score, Oxford scores and others: not yet sourced from a readable reference.
- Parts of Lauge-Hansen (pronation-dorsiflexion), Young-Burgess (APC III, LC, VS subtypes), Neer (part-by-part types): not read in the source, so not included.
- Any dosing or treatment advice.
- MESS: the source table starts ischaemia scoring at 1 (no 0 option). The original paper was not accessible in full.

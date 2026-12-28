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

## Batch 2 scores (each verified against at least three sources, listed on the item's page)

SINS, TLICS, SLIC, RUST (two sources), Beighton, Nottingham Hip Fracture Score (two sources), Ottawa knee rules. The per-item verification text on each page states which sources agree and what is unconfirmed.

## Batch 3 formulas and dosing (2 Dec 2026)

BMI (NHS, NHS inform, NICE NG246), body surface area (StatPearls, eviQ, Radiopaedia), Cockcroft-Gault (NHS GGC, MSF 2022), Nadler blood volume and Gross allowable blood loss (two transcriptions each plus a PMC review; original papers not opened), local anaesthetic maximum dose (WFSA 2007, e-safe-anaesthesia, emc SmPCs). Where sources disagree the lower figure is shown and the disagreement is stated. Prilocaine, ropivacaine, levobupivacaine and bupivacaine with adrenaline are on the Not yet verified page because sources disagree or only one gives a figure. Expected values in test/formulas.test.js were computed independently of the site code.

## Batch 4 disease scores (2 Dec 2026)

LRINEC (original abstract, systematic review PMC5449710, Colorado protocol, emed.ie), Wells DVT two-level (NICE CKS, NHS Dumfries and Galloway, NHS Dorset, plus the three-level variant for comparison), ICM 2018 periprosthetic joint infection definition (PMC9533249, SICOT-J, Scientific Reports, Parvizi 2018 abstract). ICM and Wells outputs are tested in test/formulas.test.js and test/scores.test.js.

## Batch 5 (2 Dec 2026)

Caprini 2013 (Cronin 2019 completion guide, StatPearls table), SARC-F (PMC4799853, Physiopedia, a sarcopenia programme PDF, US Office on Women's Health). LRINEC now cites the Fernando 2019 meta-analysis. Caird-modified Kocher criteria are on the Not yet verified page because published probabilities disagree.

Tranexamic acid renal dose table (two emc SmPCs, NICE QS206, NHS Blood and Transplant toolkit). The standard arthroplasty dose is not calculated; the over-500 micromol/L row is withheld because the same SmPC contraindicates severe renal impairment.

DAS28-ESR (das-score.nl two pages, Merck Manual calculator citing Aletaha 2005; original not opened).

Insall-Salvati ratio (Radiopaedia, PMC9397114, Scientific Reports 2024 table). Caton-Deschamps is on the Not yet verified page: cut-offs conflict.

Glasgow Coma Scale (Merck Manual, StatPearls, University of Ulster standard).

NEXUS low-risk criteria (Hoffman NEJM 2000, Radiopaedia, WakeMed card).

## Re-audit of the first six (2 Dec 2026)

- MESS: point values agree in four sources. Ischaemia wording now follows the Johansen 1990 Table II transcription. Threshold "7 or more". Low sensitivity in the Bosse 2001 prospective study is now stated beside the result.
- Kocher: the 2004 validation figures (lower risk) are now shown beside the 1999 figures. The original abstract says "history of fever"; Medscape says measured temperature above 38.5 C.
- Mirels: size is worded as cortex fraction in one source and bone diameter in the other. Flagged.
- Ottawa ankle: now three sources. QuickDASH: now three sources. ODI: interpretation bands added from the ncor.org.uk PDF (single source for the bands).

## Verification

- `node test/calc.test.js` checks every calculator against its published formula, tables, thresholds and boundary values (for example QuickDASH all 1s = 0 and all 5s = 100; ODI with a skipped section uses a denominator reduced by 5; Mirels bands at 7, 8 and 9; Kocher probability for 0 to 4 predictors).
- Worked examples: TLICS (three cases, totals 1, 4, 8) and SLIC (burst, intact, intact = 2) are tested against cases published in the cited articles. For the other calculators no numeric worked example was found, so they are tested against the published rules, tables and boundaries.
- `node test/scores.test.js` also checks that every data-driven score has two or more sources, a verification line, English and Arabic text, and that its interpretation bands cover every possible total with no gaps or overlaps.
- The 16 classifications currently show "Single source" and are being second-sourced.

## Left out on purpose

- Questionnaire item wording for QuickDASH and ODI (owned by the instrument owners).
- ODI and QuickDASH interpretation bands: no band table was read in the sources used.
- Weber/AO-OTA, Tile, Harris Hip Score, Oxford scores and others: not yet sourced from a readable reference.
- Parts of Lauge-Hansen (pronation-dorsiflexion), Young-Burgess (APC III, LC, VS subtypes), Neer (part-by-part types): not read in the source, so not included.
- Any dosing or treatment advice.
- MESS: the source table starts ischaemia scoring at 1 (no 0 option). The original paper was not accessible in full.

Classifications batch 11: Robinson, Mayo, Bado, Winquist-Hansen, Anderson-D'Alonzo, Levine-Edwards, Denis, Frykman, Herbert, Ruedi-Allgower, Weber. Sources are listed on each item; single-source items carry a badge.


## Batch 26 (10 Dec 2026)

Delbet classification (paediatric femoral neck): Radiopaedia (Delbet-Colonna) and Indian J Orthop review PMC6142798 agree on the four types, IA/IB subtypes and frequencies; AVN risk ratios from Moon and Mehlman as quoted in PMC6142798.

Judet classification (paediatric radial neck): World J Orthop 2024 review (wjgnet.com/2218-5836/full/v13/i3/238.htm, Table 1) and PMC11577328 (Table 1) agree on the five angulation bands and the 30 degree / 50 percent nonoperative threshold; translation thresholds attributed to Metaizeau's modification.

Load-Sharing Classification (McCormack 1994, PubMed 7973969): point definitions from Figure 1 of the original paper; unit-test examples are patient rows from Table 2 of the same paper. Agrees with PMC5219967 (quantitative imaging review) and PMC7222683 (2020 systematic review, also the source of the mixed-evidence note).

Also fixed: Riseborough-Radin used region 'elbow', which is not a key in the regions list, so its card never rendered on the home page; moved to region 'upper'.

## Batch 27 (10 Dec 2026)

Nurick classification (cervical spondylotic myelopathy): all six grades agree between PMC2140133 (reproduces the table) and Ars Neurochirurgica (adapted from the original); original Nurick S, Brain 1972;95:87-100 (PubMed 5023093).

Roy-Camille classification (transverse upper sacrum fractures): the angulation to translation to comminution progression agrees across the HSS Journal review (PMC10090841), Cambridge Orthopaedics and the Chinese Journal of Traumatology review (PMC10024997); type 4 from Strange-Vognsen and Lebech 1991 (J Orthop Trauma 5:200-3). Original Roy-Camille 1985, PubMed 4089659. Umana 2021 (PMC8214236) proposed 3A/3B/3C subdivision noted but not included.

## Batch 28 (15 Dec 2026)

Denis zone classification (vertical sacral fractures): zone definitions and rising neurological risk (5.9%, 28.4%, 56.7%) agree between the AO Surgery Reference (sacrum definition page) and Classifications in Brief (PMC7000068); original Denis F, Davis S, Comfort T, Clin Orthop Relat Res 1988;227:67-81 (PubMed 3338224). Added as a separate item from the existing Denis thoracolumbar three-column classification (region: spine), which is a different system by the same author.

Luo three-column classification (tibial plateau fractures): column geometry (OA/OB/OC lines on the axial CT slice) and zero to three column grading agree between PMC3848575 and RadioGraphics 2021 (rg.2021200106). Original concept Luo CF et al., J Orthop Trauma 2010;24:683-92 (PubMed 20881634); reproducibility Zhu Y et al., J Trauma Acute Care Surg 2012;73:731-7 (PubMed 22929503). The 2016 updated three-column concept (articular-surface modifiers) noted but not included.

## Batch 29 (17 Dec 2026)

Corrected the Luo three-column note: count a column when its cortical wall is broken, not for depression alone. Pure articular depression without a wall break is zero-column. Checked the qualifying features for two and three columns against the definitions in PMC3848575 and Radiopaedia's three-column classification entry. These are grouping criteria, not direct equivalents of Schatzker types.

Clarified the Denis sacral note and verification badge: AO Surgery Reference and PMC7000068 agree on the zones. The percentages come from the original retrospective series as reported by PMC7000068, not from AO Surgery Reference, and should not be read as a personalised risk estimate.

## Batch 30 (18 Dec 2026)

Colton classification (adult olecranon fractures): the Adams and Steinmann chapter and von Schewelov et al. agree on the type I criterion (displacement remains under 2 mm at 90° elbow flexion or on extension against gravity) and the four displaced type II patterns. The latter study provides the IIA-IID labels. No cut-off rule is inferred for a reading of exactly 2 mm. Original: Colton CL, Injury 1973;5:121-129 (PubMed 4774763). Listed separately from Mayo, whose subtype labels are not interchangeable.

## Batch 31 (28 Dec 2026)

Harris Hip Score (HHS, hip): domain maxima agree between the Arthritis Care and Research review of hip measures (Weick 2020), Orthopaedic Scores and the openEHR Harris Hip Score archetype: pain 44, function 47 (gait 33, activities 14), absence of deformity 4, range of motion 5. Item-level values and the all-four-or-nothing deformity rule agree across Orthopaedic Scores, the openEHR archetype and the standard form reproduced in a BMC Musculoskeletal Disorders supplementary file. Interpretation bands (<70 poor, 70-79 fair, 80-89 good, 90-100 excellent) agree between the review and Orthopaedic Scores; the review prints 70-80 and 80-90, which overlap at the integers. Range of motion is scored from the total arc as on the standard form; tools that use a per-plane table for the same 5 points are noted in the card. Some papers swap the deformity and range-of-motion maxima (5 and 4); this card follows the original (4 and 5). Original: Harris WH, J Bone Joint Surg Am 1969;51:737-755 (PubMed 5783851). No published worked case found, so unit tests use boundary sums at 69, 70, 85 and 90.

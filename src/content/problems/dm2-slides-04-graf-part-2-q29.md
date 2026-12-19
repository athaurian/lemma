---
id: "dm2-slides-04-graf-part-2-q29"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 29
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q29.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 57)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide concludes that Dirac's theorem is inconclusive here and then exhibits the circuit 1-2-5-6-7-4-3-1. The entry is checked by script."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Selidiki apakah graf di samping mempunyai sirkuit Hamilton!

![Graf dengan tujuh verteks berlabel 1 sampai 7](/diagrams/dm2-slides-04-graf-part-2-q29-fig1.svg)

## Hint

Apply Dirac's theorem. If some vertex fails the degree condition, the theorem says nothing, so look for a circuit directly.

## Solution

The degrees are

$$\deg(1) = 3,\ \deg(2) = 3,\ \deg(3) = 4,\ \deg(4) = 3,\ \deg(5) = 2,\ \deg(6) = 3,\ \deg(7) = 2.$$

Since $n = 7 > 3$, Dirac's theorem would guarantee a Hamilton circuit if every degree were at least $n/2 = 7/2 = 3.5$. Vertices $5$ and $7$ have degree $2 < 3.5$, so **the theorem is inconclusive**: nothing can be concluded from it.

Looking at the graph directly, a Hamilton circuit does exist:

$$1 - 2 - 5 - 6 - 7 - 4 - 3 - 1.$$

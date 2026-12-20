---
id: "calc2-npc-lp-07-q30"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 30
question_label: "B10"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q30.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B - Sintesis Irisan Kerucut

Tentukan persamaan irisan kerucut yang memenuhi sifat-sifat geometris berikut. Sketsakan pula grafiknya beserta unsur-unsur pentingnya (fokus, verteks, direktriks/asimtot bila relevan).

10. Tentukan persamaan elips dengan pusat di $C(-1, 2)$, fokus di $F(-1, 5)$, dan $F'(-1, -1)$, serta panjang sumbu mayor adalah 8.

## Hint

The foci are $3$ units from the center, so $c = 3$. The major axis gives $a = 4$, then $b^{2} = a^{2} - c^{2}$.

## Solution

Both foci lie on the vertical line $x = -1$, and the center is their midpoint $(-1,2)$. The distance from the center to a focus is $c = 3$. The major axis has length $8$, so $a = 4$ and

$$b^{2} = a^{2} - c^{2} = 16 - 9 = 7.$$

Hence

$$\frac{(x+1)^{2}}{7} + \frac{(y-2)^{2}}{16} = 1.$$

The vertices are $(-1, 6)$ and $(-1, -2)$, and the co-vertices are $(-1 \pm \sqrt{7}, 2)$.

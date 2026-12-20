---
id: "calc2-npc-lp-07-q25"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 25
question_label: "B5"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q25.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B - Sintesis Irisan Kerucut

Tentukan persamaan irisan kerucut yang memenuhi sifat-sifat geometris berikut. Sketsakan pula grafiknya beserta unsur-unsur pentingnya (fokus, verteks, direktriks/asimtot bila relevan).

5. Tentukan persamaan hiperbola yang memiliki titik puncak di $V_{1}(1, 2)$ dan $V_{2}(1, -6)$, serta salah satu fokusnya berada di titik $F(1, 3)$.

## Hint

The midpoint of the two vertices is the center and half their distance is $a$. The distance from the center to a focus is $c$, and $b^{2} = c^{2} - a^{2}$.

## Solution

The vertices $(1,2)$ and $(1,-6)$ give the center $\left(1, -2\right)$ (their midpoint) and $a = 4$ on a vertical transverse axis. The focus $(1,3)$ is $c = 5$ from the center, so

$$b^{2} = c^{2} - a^{2} = 25 - 16 = 9.$$

Hence

$$\frac{(y+2)^{2}}{16} - \frac{(x-1)^{2}}{9} = 1.$$

The other focus is $(1, -7)$ and the asymptotes are $y + 2 = \pm\frac{4}{3}(x - 1)$.

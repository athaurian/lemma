---
id: "calc2-npc-lp-07-q29"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 29
question_label: "B9"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q29.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B - Sintesis Irisan Kerucut

Tentukan persamaan irisan kerucut yang memenuhi sifat-sifat geometris berikut. Sketsakan pula grafiknya beserta unsur-unsur pentingnya (fokus, verteks, direktriks/asimtot bila relevan).

9. Tentukan persamaan elips yang berpusat di titik asal $O(0, 0)$, memiliki salah satu titik fokus di $F(-4, 0)$, dan nilai eksentrisitasnya adalah $e = \frac{4}{5}$.

## Hint

The focus on the $x$-axis gives the major axis direction and $c = 4$. Use $e = \frac{c}{a}$ to find $a$, then $b^{2} = a^{2} - c^{2}$.

## Solution

The focus $(-4,0)$ lies on the $x$-axis, so the major axis is horizontal with $c = 4$. Since

$$e = \frac{c}{a} = \frac{4}{5},$$

we get $a = 5$ and

$$b^{2} = a^{2} - c^{2} = 25 - 16 = 9.$$

Hence

$$\frac{x^{2}}{25} + \frac{y^{2}}{9} = 1.$$

The vertices are $(\pm 5, 0)$, the co-vertices are $(0, \pm 3)$, and the other focus is $(4, 0)$.

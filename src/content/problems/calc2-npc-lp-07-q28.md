---
id: "calc2-npc-lp-07-q28"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 28
question_label: "B8"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q28.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B - Sintesis Irisan Kerucut

Tentukan persamaan irisan kerucut yang memenuhi sifat-sifat geometris berikut. Sketsakan pula grafiknya beserta unsur-unsur pentingnya (fokus, verteks, direktriks/asimtot bila relevan).

8. Sebuah hiperbola dengan pusat di $(0, 0)$ memiliki garis asimtot $3x - 4y = 0$ dan $3x + 4y = 0$. Jika salah satu fokusnya berada di titik $(10, 0)$, tentukan persamaan hiperbola tersebut

## Hint

The asymptotes $y = \pm\frac{3}{4}x$ fix the ratio $\frac{b}{a}$. A focus on the $x$-axis gives the transverse axis and $c = 10$, with $c^{2} = a^{2} + b^{2}$.

## Solution

The asymptotes are $y = \pm\frac{3}{4}x$, so $\frac{b}{a} = \frac{3}{4}$ and $b = \frac{3a}{4}$. The focus $(10,0)$ lies on the $x$-axis, so the transverse axis is horizontal and $c = 10$. Then

$$c^{2} = a^{2} + b^{2} = a^{2}\left(1 + \frac{9}{16}\right) = \frac{25a^{2}}{16} = 100,$$

which gives $a^{2} = 64$ and $b^{2} = 36$:

$$\frac{x^{2}}{64} - \frac{y^{2}}{36} = 1.$$

The vertices are $(\pm 8, 0)$ and the foci are $(\pm 10, 0)$.

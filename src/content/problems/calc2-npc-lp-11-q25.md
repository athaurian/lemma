---
id: "calc2-npc-lp-11-q25"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 25
question_label: "B7"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q25.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tentukan nilai ekstrem, jika ada, dari fungsi $F$ yang didefinisikan oleh persamaan berikut.

7. $F(x, y) = x^{3} - 3x + 3xy^{2}$

## Hint

$F_{y} = 6xy$ equals zero on the axes, so treat $x = 0$ and $y = 0$ as separate cases and classify each point with $D$.

## Solution

$$F_{x} = 3x^{2} - 3 + 3y^{2} = 3(x^{2} + y^{2} - 1), \qquad F_{y} = 6xy.$$

From $F_{y} = 0$ either $x = 0$ or $y = 0$.

- If $y = 0$, then $x^{2} = 1$, giving $(1,0)$ and $(-1,0)$.
- If $x = 0$, then $y^{2} = 1$, giving $(0,1)$ and $(0,-1)$.

The second derivatives are $F_{xx} = 6x$, $F_{yy} = 6x$, and $F_{xy} = 6y$, so

$$D = (6x)(6x) - (6y)^{2} = 36(x^{2} - y^{2}).$$

- $(1,0)$: $D = 36 > 0$ and $F_{xx} = 6 > 0$, a local minimum with $F = -2$.
- $(-1,0)$: $D = 36 > 0$ and $F_{xx} = -6 < 0$, a local maximum with $F = 2$.
- $(0,1)$ and $(0,-1)$: $D = -36 < 0$, saddle points with $F = 0$.
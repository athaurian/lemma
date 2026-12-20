---
id: "calc2-npc-lp-11-q31"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 31
question_label: "B13"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q31.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tentukan nilai ekstrem, jika ada, dari fungsi $F$ yang didefinisikan oleh persamaan berikut.

13. $F(x, y) = x^{3} + y^{3} - 3x - 12y + 20$

## Hint

The first derivatives separate, $F_{x} = 3x^{2} - 3$ and $F_{y} = 3y^{2} - 12$, giving four critical points. Classify each with $D = F_{xx}F_{yy} - F_{xy}^{2}$.

## Solution

$$F_{x} = 3x^{2} - 3, \qquad F_{y} = 3y^{2} - 12.$$

So $x = \pm 1$ and $y = \pm 2$, giving the four points $(1,2)$, $(1,-2)$, $(-1,2)$ and $(-1,-2)$. The second derivatives are

$$F_{xx} = 6x, \qquad F_{yy} = 6y, \qquad F_{xy} = 0, \qquad D = 36xy.$$

- $(1,2)$: $D = 72 > 0$ and $F_{xx} = 6 > 0$, a local minimum with $F = 2$.
- $(-1,-2)$: $D = 72 > 0$ and $F_{xx} = -6 < 0$, a local maximum with $F = 38$.
- $(1,-2)$: $D = -72 < 0$, a saddle point with $F = 34$.
- $(-1,2)$: $D = -72 < 0$, a saddle point with $F = 6$.
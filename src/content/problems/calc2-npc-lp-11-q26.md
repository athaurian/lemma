---
id: "calc2-npc-lp-11-q26"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 26
question_label: "B8"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q26.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tentukan nilai ekstrem, jika ada, dari fungsi $F$ yang didefinisikan oleh persamaan berikut.

8. $F(x, y) = 4xy - x^{4} - y^{4}$

## Hint

The critical-point equations are $y = x^{3}$ and $x = y^{3}$. Substituting one into the other gives $x = x^{9}$.

## Solution

$$F_{x} = 4y - 4x^{3}, \qquad F_{y} = 4x - 4y^{3}.$$

Setting both to zero gives $y = x^{3}$ and $x = y^{3}$, so $x = x^{9}$, which means $x(x^{8} - 1) = 0$. The solutions are $x = 0$ and $x = \pm 1$, with points $(0,0)$, $(1,1)$ and $(-1,-1)$. The second derivatives are

$$F_{xx} = -12x^{2}, \qquad F_{yy} = -12y^{2}, \qquad F_{xy} = 4, \qquad D = 144x^{2}y^{2} - 16.$$

- $(0,0)$: $D = -16 < 0$, a saddle point with $F = 0$.
- $(1,1)$ and $(-1,-1)$: $D = 128 > 0$ and $F_{xx} = -12 < 0$, local maxima with $F = 2$.
---
id: "calc2-npc-lp-11-q34"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 34
question_label: "B16"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q34.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tentukan nilai ekstrem, jika ada, dari fungsi $F$ yang didefinisikan oleh persamaan berikut.

16. $F(x, y) = x^{3} + 3xy^{2} - 15x - 12y$

## Hint

$F_{x} = 3x^{2} + 3y^{2} - 15$ and $F_{y} = 6xy - 12$, so the critical points lie on the circle $x^{2} + y^{2} = 5$ and on the hyperbola $xy = 2$.

## Solution

$$F_{x} = 3x^{2} + 3y^{2} - 15, \qquad F_{y} = 6xy - 12.$$

So $x^{2} + y^{2} = 5$ and $xy = 2$. Writing $y = \frac{2}{x}$ and substituting,

$$x^{2} + \frac{4}{x^{2}} = 5 \iff x^{4} - 5x^{2} + 4 = 0 \iff (x^{2} - 1)(x^{2} - 4) = 0.$$

This gives the four points $(1,2)$, $(-1,-2)$, $(2,1)$ and $(-2,-1)$. The second derivatives are

$$F_{xx} = 6x, \qquad F_{yy} = 6x, \qquad F_{xy} = 6y, \qquad D = 36(x^{2} - y^{2}).$$

- $(2,1)$: $D = 108 > 0$ and $F_{xx} = 12 > 0$, a local minimum with $F = -28$.
- $(-2,-1)$: $D = 108 > 0$ and $F_{xx} = -12 < 0$, a local maximum with $F = 28$.
- $(1,2)$: $D = -108 < 0$, a saddle point with $F = -26$.
- $(-1,-2)$: $D = -108 < 0$, a saddle point with $F = 26$.
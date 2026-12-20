---
id: "calc2-npc-lp-11-q36"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 36
question_label: "B18"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q36.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tentukan nilai ekstrem, jika ada, dari fungsi $F$ yang didefinisikan oleh persamaan berikut.

18. $F(x, y) = 3x^{2} - 6xy + y^{3} - 9y$

## Hint

$F_{x} = 6x - 6y$ forces $x = y$. Substituting into $F_{y} = 0$ gives a quadratic in $y$.

## Solution

$$F_{x} = 6x - 6y, \qquad F_{y} = -6x + 3y^{2} - 9.$$

From $F_{x} = 0$ we get $x = y$. Substituting into $F_{y} = 0$,

$$3y^{2} - 6y - 9 = 0 \iff y^{2} - 2y - 3 = 0 \iff (y-3)(y+1) = 0,$$

so the critical points are $(3,3)$ and $(-1,-1)$. The second derivatives are

$$F_{xx} = 6, \qquad F_{yy} = 6y, \qquad F_{xy} = -6, \qquad D = 36y - 36.$$

- $(3,3)$: $D = 72 > 0$ and $F_{xx} = 6 > 0$, a local minimum with $F = 27 - 54 + 27 - 27 = -27$.
- $(-1,-1)$: $D = -72 < 0$, a saddle point with $F = 3 - 6 - 1 + 9 = 5$.
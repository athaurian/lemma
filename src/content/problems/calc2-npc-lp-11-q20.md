---
id: "calc2-npc-lp-11-q20"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 20
question_label: "B2"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q20.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tentukan nilai ekstrem, jika ada, dari fungsi $F$ yang didefinisikan oleh persamaan berikut.

2. $F(x, y) = x^{2} + xy + y^{2} - 3x + 2$

## Hint

Solve the linear system $F_{x} = 0$, $F_{y} = 0$, then test $D = F_{xx}F_{yy} - F_{xy}^{2}$ at the critical point.

## Solution

$$F_{x} = 2x + y - 3, \qquad F_{y} = x + 2y.$$

From $F_{y} = 0$ we get $x = -2y$. Substituting into $F_{x} = 0$ gives $-4y + y - 3 = 0$, so $y = -1$ and $x = 2$. The only critical point is $(2, -1)$. The second derivatives are

$$F_{xx} = 2, \qquad F_{yy} = 2, \qquad F_{xy} = 1, \qquad D = (2)(2) - 1^{2} = 3 > 0.$$

Since $D > 0$ and $F_{xx} = 2 > 0$, the point $(2, -1)$ is a local minimum, with $F(2, -1) = 4 - 2 + 1 - 6 + 2 = -1$.
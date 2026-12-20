---
id: "calc2-npc-lp-11-q30"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 30
question_label: "B12"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q30.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tentukan nilai ekstrem, jika ada, dari fungsi $F$ yang didefinisikan oleh persamaan berikut.

12. $F(x, y) = x^{2} - 2xy + 2y^{2} - 4y$

## Hint

Solve the linear system $F_{x} = F_{y} = 0$, then apply the second-derivative test.

## Solution

$$F_{x} = 2x - 2y, \qquad F_{y} = -2x + 4y - 4.$$

From $F_{x} = 0$ we get $x = y$. Substituting into $F_{y} = 0$ gives $2y - 4 = 0$, so $y = 2$ and $x = 2$. The second derivatives are

$$F_{xx} = 2, \qquad F_{yy} = 4, \qquad F_{xy} = -2, \qquad D = (2)(4) - (-2)^{2} = 4 > 0.$$

Since $D > 0$ and $F_{xx} > 0$, the point $(2,2)$ is a local minimum with $F(2,2) = 4 - 8 + 8 - 8 = -4$. Completing the squares, $F = (x-y)^{2} + (y-2)^{2} - 4$, shows it is the global minimum.
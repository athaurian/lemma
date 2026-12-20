---
id: "calc2-npc-lp-11-q24"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 24
question_label: "B6"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q24.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tentukan nilai ekstrem, jika ada, dari fungsi $F$ yang didefinisikan oleh persamaan berikut.

6. $F(x, y) = x^{2} + 2xy + 3y^{2} + 4x + 6y$

## Hint

The system of first derivatives is linear. Solve it, then apply the second-derivative test.

## Solution

$$F_{x} = 2x + 2y + 4, \qquad F_{y} = 2x + 6y + 6.$$

From $F_{x} = 0$ we get $x + y = -2$. Subtracting the two equations gives $4y + 2 = 0$, so $y = -\frac{1}{2}$ and $x = -\frac{3}{2}$. The second derivatives are

$$F_{xx} = 2, \qquad F_{yy} = 6, \qquad F_{xy} = 2, \qquad D = (2)(6) - 2^{2} = 8 > 0.$$

Since $D > 0$ and $F_{xx} > 0$, the point $\left(-\frac{3}{2}, -\frac{1}{2}\right)$ is a local minimum, with

$$F\left(-\frac{3}{2}, -\frac{1}{2}\right) = \frac{9}{4} + \frac{3}{2} + \frac{3}{4} - 6 - 3 = -\frac{9}{2}.$$
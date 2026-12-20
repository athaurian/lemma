---
id: "calc2-npc-lp-11-q29"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 29
question_label: "B11"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q29.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tentukan nilai ekstrem, jika ada, dari fungsi $F$ yang didefinisikan oleh persamaan berikut.

11. $F(x, y) = (x - 1)^{2} + (y - 3)^{2}$

## Hint

Both terms are squares, so the geometry is immediate. The critical point is where both squares equal zero.

## Solution

$$F_{x} = 2(x - 1), \qquad F_{y} = 2(y - 3).$$

Setting both to zero gives the critical point $(1, 3)$. The second derivatives are

$$F_{xx} = 2, \qquad F_{yy} = 2, \qquad F_{xy} = 0, \qquad D = 4 > 0.$$

Since $D > 0$ and $F_{xx} > 0$, the point is a local minimum. Because $F$ is a sum of squares, $F \ge 0$ everywhere with equality only at $(1,3)$, so the global minimum is $F(1,3) = 0$.
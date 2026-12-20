---
id: "calc2-npc-lp-11-q21"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 21
question_label: "B3"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q21.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tentukan nilai ekstrem, jika ada, dari fungsi $F$ yang didefinisikan oleh persamaan berikut.

3. $F(x, y) = x^{2} + y^{2} - 6x + 4y + 10$

## Hint

Complete the squares to see the geometry, or find the critical point and apply the second-derivative test.

## Solution

$$F_{x} = 2x - 6, \qquad F_{y} = 2y + 4.$$

Setting both to zero gives the critical point $(3, -2)$. The second derivatives are

$$F_{xx} = 2, \qquad F_{yy} = 2, \qquad F_{xy} = 0, \qquad D = 4 > 0.$$

Since $D > 0$ and $F_{xx} = 2 > 0$, the point is a local (in fact global) minimum. Completing the squares confirms it,

$$F(x,y) = (x-3)^{2} + (y+2)^{2} - 3,$$

so the minimum value is $F(3, -2) = -3$.
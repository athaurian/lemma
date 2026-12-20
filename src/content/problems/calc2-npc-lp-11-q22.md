---
id: "calc2-npc-lp-11-q22"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 22
question_label: "B4"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q22.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tentukan nilai ekstrem, jika ada, dari fungsi $F$ yang didefinisikan oleh persamaan berikut.

4. $F(x, y) = 3xy - x^{2} - y^{2}$

## Hint

The critical point is the origin, where $D < 0$. The function takes both signs near $(0,0)$.

## Solution

$$F_{x} = 3y - 2x, \qquad F_{y} = 3x - 2y.$$

The system $3y = 2x$ and $3x = 2y$ forces $x = y = 0$, so $(0,0)$ is the only critical point. The second derivatives are

$$F_{xx} = -2, \qquad F_{yy} = -2, \qquad F_{xy} = 3, \qquad D = (-2)(-2) - 3^{2} = -5 < 0.$$

Since $D < 0$, the origin is a saddle point. For example $F(1,1) = 1 > 0$ while $F(1,-1) = -5 < 0$, so the function has no extremum.
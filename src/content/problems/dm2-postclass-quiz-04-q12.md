---
id: "dm2-postclass-quiz-04-q12"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 04 - Tipe Semeru (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-04-semeru"
question_number: 4
question_label: "4S"
points: 25
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ4/PCQ-04-Semeru-contoh_solusi.pdf (p. 5)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ4/PCQ-04-Semeru-contoh_solusi.pdf (p. 5)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Tipe Kerinci, Tipe Rinjani and Tipe Semeru are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 26 Februari 2026) as 2025/2026 Even."
---

## Problem

Tentukan solusi eksplisit relasi rekurensi berikut

$$a_n = 14 \cdot a_{n-2} + 5 \cdot a_{n-1} \quad \text{berlaku untuk } n \ge 2$$

Syarat awal: $a_0 = 5$ dan $a_1 = 1$

## Hint

Rewrite the recurrence as $a_n - 5a_{n-1} - 14a_{n-2} = 0$, solve the characteristic equation $r^2 - 5r - 14 = 0$, and fit the two roots to the initial values.

## Solution

The recurrence is linear, homogeneous, and has constant coefficients. Written in standard form,

$$a_n - 5 a_{n-1} - 14 a_{n-2} = 0.$$

The characteristic equation is

$$r^2 - 5r - 14 = 0, \qquad (r-7)(r+2) = 0,$$

with roots $r_1 = 7$ and $r_2 = -2$. Hence the general solution is

$$a_n = \alpha 7^n + \beta (-2)^n.$$

The initial conditions give

$$\alpha + \beta = 5, \qquad 7\alpha - 2\beta = 1.$$

Substituting $\beta = 5 - \alpha$ into the second equation,

$$7\alpha - 2(5 - \alpha) = 1 \implies 9\alpha = 11 \implies \alpha = \frac{11}{9}, \qquad \beta = \frac{34}{9}.$$

Therefore

$$a_n = \frac{11}{9} 7^n + \frac{34}{9} (-2)^n.$$

Check: $a_0 = 11/9 + 34/9 = 5$ and $a_1 = 77/9 - 68/9 = 1$, and $a_2 = 14 \cdot 5 + 5 \cdot 1 = 75$ matches $\frac{11}{9} \cdot 49 + \frac{34}{9} \cdot 4 = 75$.

## Rubric Notes

Point weight printed in the source: 25 points.

Official solution, verbatim (math in KaTeX):

- Persamaan karakteristik: $y^2 - 5y - 14 = 0$
- $(y - 7)(y + 2) = 0$
- Akar-akar persamaan karakteristik: $y_1 = 7$ dan $y_2 = -2$
- Solusi umum: $a_n = \alpha \cdot 7^n + \beta \cdot (-2)^n$
- Substitusi syarat awal
- $a_0 = \alpha \cdot 7^0 + \beta \cdot (-2)^0 = \alpha + \beta = 5$
- $a_1 = \alpha \cdot 7^1 + \beta \cdot (-2)^1 = 7\alpha - 2\beta = 1$
- Diperoleh $\alpha = \frac{11}{9}$ dan $\beta = \frac{34}{9}$
- Solusi eksplisit: $a_n = \frac{11}{9} \cdot 7^n + \frac{34}{9} \cdot (-2)^n$

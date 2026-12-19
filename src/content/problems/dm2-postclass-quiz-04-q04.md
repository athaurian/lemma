---
id: "dm2-postclass-quiz-04-q04"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 04 - Tipe Kerinci (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-04-kerinci"
question_number: 4
question_label: "4K"
points: 25
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ4/PCQ-04-Kerinci-contoh_solusi.pdf (p. 5)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ4/PCQ-04-Kerinci-contoh_solusi.pdf (p. 5)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Tipe Kerinci, Tipe Rinjani and Tipe Semeru are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 26 Februari 2026) as 2025/2026 Even."
---

## Problem

Tentukan solusi eksplisit relasi rekurensi berikut

$$a_n = 12 \cdot a_{n-2} - a_{n-1} \quad \text{berlaku untuk } n \ge 2$$

Syarat awal: $a_0 = 1$ dan $a_1 = 11$

## Hint

Rewrite the recurrence as $a_n + a_{n-1} - 12a_{n-2} = 0$, solve the characteristic equation $r^2 + r - 12 = 0$, and fit the two roots to the initial values.

## Solution

The recurrence is linear, homogeneous, and has constant coefficients. Written in standard form,

$$a_n + a_{n-1} - 12 a_{n-2} = 0.$$

The characteristic equation is

$$r^2 + r - 12 = 0, \qquad (r+4)(r-3) = 0,$$

with roots $r_1 = -4$ and $r_2 = 3$. Hence the general solution is

$$a_n = \alpha (-4)^n + \beta 3^n.$$

The initial conditions give

$$\alpha + \beta = 1, \qquad -4\alpha + 3\beta = 11.$$

Substituting $\alpha = 1 - \beta$ into the second equation,

$$-4(1-\beta) + 3\beta = 11 \implies 7\beta = 15 \implies \beta = \frac{15}{7}, \qquad \alpha = -\frac{8}{7}.$$

Therefore

$$a_n = -\frac{8}{7}(-4)^n + \frac{15}{7} 3^n.$$

Check: $a_0 = -8/7 + 15/7 = 1$ and $a_1 = 32/7 + 45/7 = 11$, and $a_2 = 12 \cdot 1 - 11 = 1$ matches $-\frac{8}{7} \cdot 16 + \frac{15}{7} \cdot 9 = 1$.

## Rubric Notes

Point weight printed in the source: 25 points.

Official solution, verbatim (math in KaTeX):

- Persamaan karakteristik: $y^2 + y - 12 = 0$
- $(y + 4)(y - 3) = 0$
- Akar-akar persamaan karakteristik: $y_1 = -4$ dan $y_2 = 3$
- Solusi umum: $a_n = \alpha \cdot (-4)^n + \beta \cdot 3^n$
- Substitusi syarat awal
- $a_0 = \alpha \cdot (-4)^0 + \beta \cdot 3^0 = \alpha + \beta = 1$
- $a_1 = \alpha \cdot (-4)^1 + \beta \cdot 3^1 = -4\alpha + 3\beta = 11$
- Diperoleh $\alpha = -\frac{8}{7}$ dan $\beta = \frac{15}{7}$
- Solusi eksplisit: $a_n = -\frac{8}{7} \cdot (-4)^n + \frac{15}{7} \cdot 3^n$

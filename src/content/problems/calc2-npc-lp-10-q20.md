---
id: "calc2-npc-lp-10-q20"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 20
question_label: "B2"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q20.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tunjukkan bahwa fungsi $f(x,y)$ berikut dapat didiferensialkan (differentiable) di mana-mana dan hitung gradiennya. Kemudian tentukan persamaan bidang singgung di titik yang diberikan.

Diberikan $f(x,y) = 3x^2y - 5xy^3 + 4x - 2y$. Titik: $(1, -1)$.

## Hint

The partial derivatives are polynomials, hence continuous. Evaluate them at $P$ and use the tangent plane formula.

## Solution

Differentiability. The partial derivatives

$$f_x = 6xy - 5y^3 + 4, \qquad f_y = 3x^2 - 15xy^2 - 2$$

are polynomials, hence continuous on $\mathbb{R}^2$, so $f$ is differentiable everywhere.

Gradient at the point. At $P(1,-1)$:

$$f_x(1,-1) = -6 + 5 + 4 = 3, \qquad f_y(1,-1) = 3 - 15 - 2 = -14,$$

so $\nabla f(1,-1) = (3, -14)$.

Tangent plane. With $f(1,-1) = -3 + 5 + 4 + 2 = 8$:

$$z = 8 + 3(x - 1) - 14(y + 1),$$

that is

$$z = 3x - 14y - 9.$$
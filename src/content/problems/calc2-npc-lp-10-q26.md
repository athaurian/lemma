---
id: "calc2-npc-lp-10-q26"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 26
question_label: "B8"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q26.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tunjukkan bahwa fungsi $f(x,y)$ berikut dapat didiferensialkan (differentiable) di mana-mana dan hitung gradiennya. Kemudian tentukan persamaan bidang singgung di titik yang diberikan.

Diberikan $f(x,y) = \ln(x^2 + y^2 + 1)$. Titik $(1, 1)$.

## Hint

The argument $x^2 + y^2 + 1 \ge 1 > 0$, so $\ln$ is differentiable everywhere here. Use the chain rule.

## Solution

Differentiability. Since $u = x^2 + y^2 + 1 \ge 1 > 0$ and $\ln u$ is differentiable for $u > 0$, the composition is differentiable on $\mathbb{R}^2$.

Partial derivatives:

$$f_x = \frac{2x}{x^2 + y^2 + 1}, \qquad f_y = \frac{2y}{x^2 + y^2 + 1}.$$

Gradient at the point. At $P(1,1)$, $x^2 + y^2 + 1 = 3$, so

$$\nabla f(1,1) = \left(\frac{2}{3}, \frac{2}{3}\right).$$

Tangent plane. With $f(1,1) = \ln 3$:

$$z = \ln 3 + \frac{2}{3}(x - 1) + \frac{2}{3}(y - 1),$$

that is

$$z = \frac{2}{3}(x + y) - \frac{4}{3} + \ln 3.$$
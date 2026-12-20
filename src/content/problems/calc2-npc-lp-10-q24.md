---
id: "calc2-npc-lp-10-q24"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 24
question_label: "B6"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q24.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tunjukkan bahwa fungsi $f(x,y)$ berikut dapat didiferensialkan (differentiable) di mana-mana dan hitung gradiennya. Kemudian tentukan persamaan bidang singgung di titik yang diberikan.

Diberikan $f(x,y) = \sqrt{x^2 + y^2 + 1}$. Titik: $(1, 2)$.

## Hint

The radicand satisfies $x^2 + y^2 + 1 \ge 1 > 0$, so the square root is differentiable everywhere. Use the chain rule with $u = x^2 + y^2 + 1$.

## Solution

Differentiability. Since $u = x^2 + y^2 + 1 \ge 1 > 0$ and $\sqrt{u}$ is differentiable for $u > 0$, the composition $f = \sqrt{u}$ is differentiable on $\mathbb{R}^2$.

Partial derivatives:

$$f_x = \frac{x}{\sqrt{x^2 + y^2 + 1}}, \qquad f_y = \frac{y}{\sqrt{x^2 + y^2 + 1}}.$$

Gradient at the point. At $P(1,2)$, $f(1,2) = \sqrt{6}$ and

$$\nabla f(1,2) = \left(\frac{1}{\sqrt{6}}, \frac{2}{\sqrt{6}}\right).$$

Tangent plane:

$$z = \sqrt{6} + \frac{1}{\sqrt{6}}(x - 1) + \frac{2}{\sqrt{6}}(y - 2) = \frac{6 + (x - 1) + 2(y - 2)}{\sqrt{6}},$$

that is

$$z = \frac{x + 2y + 1}{\sqrt{6}}.$$
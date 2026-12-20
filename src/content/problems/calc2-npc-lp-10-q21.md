---
id: "calc2-npc-lp-10-q21"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 21
question_label: "B3"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q21.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tunjukkan bahwa fungsi $f(x,y)$ berikut dapat didiferensialkan (differentiable) di mana-mana dan hitung gradiennya. Kemudian tentukan persamaan bidang singgung di titik yang diberikan.

Diberikan $f(x,y) = x^2e^y - y^2e^x$. Titik: $(1, 1)$.

## Hint

Products and compositions of exponential and polynomial functions are differentiable everywhere. Compute $f_x$ and $f_y$ with the product rule.

## Solution

Differentiability. The partial derivatives

$$f_x = 2xe^y - y^2e^x, \qquad f_y = x^2e^y - 2ye^x$$

are continuous on $\mathbb{R}^2$ (sums of products of polynomials and exponentials), so $f$ is differentiable everywhere.

Gradient at the point. At $P(1,1)$:

$$f_x(1,1) = 2e - e = e, \qquad f_y(1,1) = e - 2e = -e,$$

so $\nabla f(1,1) = (e, -e)$.

Tangent plane. With $f(1,1) = e - e = 0$:

$$z = 0 + e(x - 1) - e(y - 1),$$

that is

$$z = e(x - y).$$
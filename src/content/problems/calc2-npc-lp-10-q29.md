---
id: "calc2-npc-lp-10-q29"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 29
question_label: "B11"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q29.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 2)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian B

Untuk permukaan $z = f(x,y)$ berikut, tentukan persamaan kurva ketinggian (level curve) yang melalui titik $P$, dan sketsakan. Tentukan vektor gradien dari permukaan tersebut di $P$, dan gambarkan gradien dengan titik awalnya di $P$.

$$f(x,y) = x^2 + 4y^2, \qquad P(2, 1)$$

## Hint

Compute $f(P)$ to get the level curve, which is an ellipse. The gradient is $(2x, 8y)$.

## Solution

Level curve. $f(2,1) = 4 + 4 = 8$, so the level curve through $P$ is

$$x^2 + 4y^2 = 8 \quad\Longleftrightarrow\quad \frac{x^2}{8} + \frac{y^2}{2} = 1,$$

an ellipse centered at the origin with semi-axes $2\sqrt{2}$ in $x$ and $\sqrt{2}$ in $y$. The point $P(2,1)$ satisfies $4 + 4 = 8$, so it lies on the ellipse.

Gradient. $f_x = 2x$, $f_y = 8y$, so

$$\nabla f(2,1) = (4, 8).$$

The gradient is normal to the ellipse and points outward, away from the origin. The sketch shows it as an arrow starting at $P$.

![Level curve x^2 + 4y^2 = 8 through P(2,1) with gradient vector (4,8)](/diagrams/calc2-npc-lp-10-q29-fig1.svg)
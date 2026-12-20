---
id: "calc2-npc-lp-10-q32"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 32
question_label: "B14"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q32.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 3)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian B

Untuk permukaan $z = f(x,y)$ berikut, tentukan persamaan kurva ketinggian (level curve) yang melalui titik $P$, dan sketsakan. Tentukan vektor gradien dari permukaan tersebut di $P$, dan gambarkan gradien dengan titik awalnya di $P$.

$$f(x,y) = xy, \qquad P(2, 3)$$

## Hint

$f(P) = 6$, so the level curve is the hyperbola $xy = 6$. The gradient is $(y, x)$.

## Solution

Level curve. $f(2,3) = 6$, so the level curve through $P$ is

$$xy = 6 \quad\Longleftrightarrow\quad y = \frac{6}{x}, \qquad x \neq 0,$$

a hyperbola with the coordinate axes as asymptotes. Its two branches lie in the first and third quadrants, and $P(2,3)$ is on the first-quadrant branch.

Gradient. $f_x = y$, $f_y = x$, so

$$\nabla f(2,3) = (3, 2).$$

The gradient is normal to the hyperbola and points toward increasing $f$ (away from the origin in the first quadrant). The sketch shows it as an arrow starting at $P$.

![Level curve xy = 6 through P(2,3) with gradient vector (3,2)](/diagrams/calc2-npc-lp-10-q32-fig1.svg)
---
id: "calc2-npc-lp-10-q30"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 30
question_label: "B12"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q30.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 3)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian B

Untuk permukaan $z = f(x,y)$ berikut, tentukan persamaan kurva ketinggian (level curve) yang melalui titik $P$, dan sketsakan. Tentukan vektor gradien dari permukaan tersebut di $P$, dan gambarkan gradien dengan titik awalnya di $P$.

$$f(x,y) = 2x + 3y, \qquad P(1, 1)$$

## Hint

The level curves of a linear function are parallel lines, and the gradient is the constant vector of coefficients.

## Solution

Level curve. $f(1,1) = 2 + 3 = 5$, so the level curve through $P$ is the line

$$2x + 3y = 5 \quad\Longleftrightarrow\quad y = \frac{5 - 2x}{3},$$

which has slope $-2/3$ and passes through $(1,1)$.

Gradient. $f_x = 2$, $f_y = 3$, so

$$\nabla f(1,1) = (2, 3),$$

the same at every point. It is perpendicular to the line (its direction $(3,-2)$ is the line's direction) and points toward increasing $f$. The sketch shows it as an arrow starting at $P$.

![Level curve 2x + 3y = 5 through P(1,1) with gradient vector (2,3)](/diagrams/calc2-npc-lp-10-q30-fig1.svg)
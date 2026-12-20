---
id: "calc2-npc-lp-10-q36"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 36
question_label: "B18"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q36.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 3)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian B

Untuk permukaan $z = f(x,y)$ berikut, tentukan persamaan kurva ketinggian (level curve) yang melalui titik $P$, dan sketsakan. Tentukan vektor gradien dari permukaan tersebut di $P$, dan gambarkan gradien dengan titik awalnya di $P$.

$$f(x,y) = e^{x-y}, \qquad P(2, 2)$$

## Hint

$f(P) = e^0 = 1$, so the level curve is $e^{x-y} = 1$. The gradient is $e^{x-y}(1, -1)$.

## Solution

Level curve. $f(2,2) = e^0 = 1$, so the level curve through $P$ is

$$e^{x-y} = 1 \quad\Longleftrightarrow\quad x - y = 0 \quad\Longleftrightarrow\quad y = x,$$

the diagonal line through the origin.

Gradient. $f_x = e^{x-y}$ and $f_y = -e^{x-y}$, so

$$\nabla f(2,2) = (1, -1).$$

The gradient is perpendicular to the line $y = x$ and points toward increasing $f$ (down-right, where $x - y > 0$). The sketch shows it as an arrow starting at $P$.

![Level curve y = x through P(2,2) with gradient vector (1,-1)](/diagrams/calc2-npc-lp-10-q36-fig1.svg)
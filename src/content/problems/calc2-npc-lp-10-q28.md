---
id: "calc2-npc-lp-10-q28"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 28
question_label: "B10"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q28.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 2)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian B

Untuk permukaan $z = f(x,y)$ berikut, tentukan persamaan kurva ketinggian (level curve) yang melalui titik $P$, dan sketsakan. Tentukan vektor gradien dari permukaan tersebut di $P$, dan gambarkan gradien dengan titik awalnya di $P$.

$$f(x,y) = x^2 - 2y^2, \qquad P(3, 1)$$

## Hint

The level curve through $P$ is $f(x,y) = f(P)$. The gradient is $(f_x, f_y)$, perpendicular to the level curve and pointing toward increasing $f$.

## Solution

Level curve. First $f(3,1) = 9 - 2 = 7$, so the level curve through $P$ is

$$x^2 - 2y^2 = 7 \quad\Longleftrightarrow\quad \frac{x^2}{7} - \frac{y^2}{7/2} = 1,$$

a hyperbola centered at the origin opening left-right, with vertices $(\pm\sqrt{7}, 0)$ and asymptotes $y = \pm\dfrac{x}{\sqrt{2}}$. The point $P(3,1)$ lies on the right branch, since $9 - 2 = 7$.

Gradient. $f_x = 2x$, $f_y = -4y$, so

$$\nabla f(3,1) = (6, -4).$$

In the sketch the gradient is drawn as an arrow starting at $P$, normal to the hyperbola and pointing outward (toward larger $f$), that is, in the direction $(6,-4) \propto (3,-2)$.

![Level curve x^2 - 2y^2 = 7 through P(3,1) with gradient vector (6,-4)](/diagrams/calc2-npc-lp-10-q28-fig1.svg)
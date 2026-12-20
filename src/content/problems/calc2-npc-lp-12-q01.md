---
id: "calc2-npc-lp-12-q01"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 1
question_label: "A1"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Untuk setiap fungsi berikut, tentukan turunan berarah dari fungsi pada titik yang diberikan dalam arah vektor yang diberikan.

$$f(x,y) = x^{2}y + 3xy, \qquad P = (1, 2), \qquad \vec{a} = \langle 3, 4 \rangle$$

## Hint

Compute the gradient at $P$, normalize the direction vector, and take their dot product.

## Solution

The gradient is

$$\nabla f = \langle f_x, f_y \rangle = \langle 2xy + 3y,\ x^{2} + 3x \rangle,$$

so at $P = (1,2)$

$$\nabla f(1,2) = \langle 2(1)(2) + 3(2),\ 1^{2} + 3(1) \rangle = \langle 10, 4 \rangle.$$

The direction vector $\vec{a} = \langle 3, 4 \rangle$ has length $\lVert \vec{a} \rVert = \sqrt{3^{2} + 4^{2}} = 5$, so the unit direction is

$$\vec{u} = \frac{\vec{a}}{\lVert \vec{a} \rVert} = \left\langle \frac{3}{5}, \frac{4}{5} \right\rangle.$$

Therefore

$$D_{\vec{u}} f(1,2) = \nabla f(1,2) \cdot \vec{u} = 10 \cdot \frac{3}{5} + 4 \cdot \frac{4}{5} = \boxed{\frac{46}{5}}.$$

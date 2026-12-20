---
id: "calc2-npc-lp-12-q07"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 7
question_label: "A7"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Untuk setiap fungsi berikut, tentukan turunan berarah dari fungsi pada titik yang diberikan dalam arah vektor yang diberikan.

$$f(x,y,z) = x^{2}y + yz^{2}, \qquad P = (1, -1, 2), \qquad \vec{a} = \langle 1, 2, 2 \rangle$$

## Hint

The gradient at $P$ may come out orthogonal to the given direction, which gives derivative zero.

## Solution

The partial derivatives are

$$f_x = 2xy, \qquad f_y = x^{2} + z^{2}, \qquad f_z = 2yz,$$

so at $P = (1,-1,2)$

$$\nabla f(1,-1,2) = \langle -2,\ 1 + 4,\ -4 \rangle = \langle -2, 5, -4 \rangle.$$

The direction vector $\vec{a} = \langle 1, 2, 2 \rangle$ has length $\sqrt{1 + 4 + 4} = 3$, so

$$\vec{u} = \left\langle \frac{1}{3}, \frac{2}{3}, \frac{2}{3} \right\rangle,$$

and

$$D_{\vec{u}} f(1,-1,2) = -2 \cdot \frac{1}{3} + 5 \cdot \frac{2}{3} - 4 \cdot \frac{2}{3} = \frac{-2 + 10 - 8}{3} = \boxed{0}.$$

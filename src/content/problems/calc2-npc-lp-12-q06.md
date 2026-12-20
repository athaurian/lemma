---
id: "calc2-npc-lp-12-q06"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 6
question_label: "A6"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Untuk setiap fungsi berikut, tentukan turunan berarah dari fungsi pada titik yang diberikan dalam arah vektor yang diberikan.

$$f(x,y,z) = xy + yz + zx, \qquad P = (1, 2, -1), \qquad \vec{a} = \langle 2, -1, 2 \rangle$$

## Hint

Compute the three partial derivatives, evaluate the gradient at $P$, and dot it with the unit direction.

## Solution

The gradient is

$$\nabla f = \langle y + z,\ x + z,\ y + x \rangle,$$

so at $P = (1,2,-1)$

$$\nabla f(1,2,-1) = \langle 2 - 1,\ 1 - 1,\ 2 + 1 \rangle = \langle 1, 0, 3 \rangle.$$

The direction vector $\vec{a} = \langle 2, -1, 2 \rangle$ has length $\sqrt{4 + 1 + 4} = 3$, so

$$\vec{u} = \left\langle \frac{2}{3}, -\frac{1}{3}, \frac{2}{3} \right\rangle.$$

Therefore

$$D_{\vec{u}} f(1,2,-1) = 1 \cdot \frac{2}{3} + 0 \cdot \left(-\frac{1}{3}\right) + 3 \cdot \frac{2}{3} = \frac{2 + 6}{3} = \boxed{\frac{8}{3}}.$$

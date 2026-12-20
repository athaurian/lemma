---
id: "calc2-npc-lp-12-q03"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 3
question_label: "A3"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Untuk setiap fungsi berikut, tentukan turunan berarah dari fungsi pada titik yang diberikan dalam arah vektor yang diberikan.

$$f(x,y) = e^{xy} + x^{2} - y, \qquad P = (0, 1), \qquad \vec{a} = \langle 1, \sqrt{3} \rangle$$

## Hint

The direction is not a unit vector, so divide by its length $\sqrt{1 + 3}$ first.

## Solution

The partial derivatives are

$$f_x = y e^{xy} + 2x, \qquad f_y = x e^{xy} - 1,$$

so at $P = (0,1)$

$$\nabla f(0,1) = \langle 1 \cdot e^{0} + 0,\ 0 \cdot e^{0} - 1 \rangle = \langle 1, -1 \rangle.$$

The direction vector $\vec{a} = \langle 1, \sqrt{3} \rangle$ has length $\sqrt{1 + 3} = 2$, so

$$\vec{u} = \left\langle \frac{1}{2}, \frac{\sqrt{3}}{2} \right\rangle.$$

Therefore

$$D_{\vec{u}} f(0,1) = \langle 1, -1 \rangle \cdot \left\langle \frac{1}{2}, \frac{\sqrt{3}}{2} \right\rangle = \frac{1}{2} - \frac{\sqrt{3}}{2} = \boxed{\frac{1 - \sqrt{3}}{2}}.$$

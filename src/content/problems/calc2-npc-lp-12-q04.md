---
id: "calc2-npc-lp-12-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 4
question_label: "A4"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Untuk setiap fungsi berikut, tentukan turunan berarah dari fungsi pada titik yang diberikan dalam arah vektor yang diberikan.

$$f(x,y) = \ln(x^{2} + y^{2}), \qquad P = (1, 2), \qquad \vec{a} = \langle 2, -1 \rangle$$

## Hint

Differentiate the logarithm with the chain rule and expect the direction to be tangent to the level curve.

## Solution

By the chain rule,

$$f_x = \frac{2x}{x^{2} + y^{2}}, \qquad f_y = \frac{2y}{x^{2} + y^{2}}.$$

At $P = (1,2)$, where $x^{2} + y^{2} = 5$,

$$\nabla f(1,2) = \left\langle \frac{2}{5}, \frac{4}{5} \right\rangle.$$

The unit direction is

$$\vec{u} = \frac{\langle 2, -1 \rangle}{\sqrt{4 + 1}} = \left\langle \frac{2}{\sqrt{5}}, \frac{-1}{\sqrt{5}} \right\rangle.$$

Hence

$$D_{\vec{u}} f(1,2) = \frac{2}{5} \cdot \frac{2}{\sqrt{5}} + \frac{4}{5} \cdot \frac{-1}{\sqrt{5}} = \frac{4 - 4}{5\sqrt{5}} = \boxed{0}.$$

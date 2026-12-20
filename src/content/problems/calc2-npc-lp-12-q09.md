---
id: "calc2-npc-lp-12-q09"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 9
question_label: "A9"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q09.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Untuk setiap fungsi berikut, tentukan turunan berarah dari fungsi pada titik yang diberikan dalam arah vektor yang diberikan.

$$f(x,y,z) = \ln(x + y + z), \qquad P = (1, 2, 3), \qquad \vec{a} = \langle 1, 2, 2 \rangle$$

## Hint

All three partial derivatives of $\ln(x+y+z)$ are equal at a fixed point.

## Solution

The partial derivatives are

$$f_x = f_y = f_z = \frac{1}{x + y + z}.$$

At $P = (1,2,3)$, where $x + y + z = 6$,

$$\nabla f(1,2,3) = \left\langle \frac{1}{6}, \frac{1}{6}, \frac{1}{6} \right\rangle.$$

The direction vector $\vec{a} = \langle 1, 2, 2 \rangle$ has length $3$, so $\vec{u} = \left\langle \frac{1}{3}, \frac{2}{3}, \frac{2}{3} \right\rangle$ and

$$D_{\vec{u}} f(1,2,3) = \frac{1}{6} \cdot \frac{1}{3} + \frac{1}{6} \cdot \frac{2}{3} + \frac{1}{6} \cdot \frac{2}{3} = \frac{5}{18}.$$

So $D_{\vec{u}} f(1,2,3) = \boxed{\frac{5}{18}}$.

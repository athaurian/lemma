---
id: "calc2-npc-lp-12-q10"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 10
question_label: "A10"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints the direction as \"< 3, 0 4 >\" without a comma between 0 and 4. It is read as the three-component vector $\\langle 3, 0, 4 \\rangle$, which matches $f(x,y,z)$."
---

## Problem

Untuk setiap fungsi berikut, tentukan turunan berarah dari fungsi pada titik yang diberikan dalam arah vektor yang diberikan.

$$f(x,y,z) = x^{2} + y^{2} - z^{2} + xyz, \qquad P = (1, -1, 2), \qquad \vec{a} = \langle 3, 0\ 4 \rangle$$

## Hint

Differentiate term by term and remember that the direction vector has three components.

## Solution

The gradient is

$$\nabla f = \langle 2x + yz,\ 2y + xz,\ -2z + xy \rangle.$$

At $P = (1,-1,2)$,

$$\nabla f(1,-1,2) = \langle 2 - 2,\ -2 + 2,\ -4 - 1 \rangle = \langle 0, 0, -5 \rangle.$$

The source prints the direction as $\langle 3, 0\ 4 \rangle$, read as the three-component vector $\langle 3, 0, 4 \rangle$ (a comma is missing between the last two entries). Its length is $\sqrt{9 + 0 + 16} = 5$, so

$$\vec{u} = \left\langle \frac{3}{5}, 0, \frac{4}{5} \right\rangle,$$

and

$$D_{\vec{u}} f(1,-1,2) = 0 \cdot \frac{3}{5} + 0 \cdot 0 + (-5) \cdot \frac{4}{5} = \boxed{-4}.$$

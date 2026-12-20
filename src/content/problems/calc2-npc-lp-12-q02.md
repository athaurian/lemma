---
id: "calc2-npc-lp-12-q02"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 2
question_label: "A2"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints a stray comma in $f$ (\"2x^{2} - y^{2}, + xy\"). The statement is transcribed verbatim."
---

## Problem

Untuk setiap fungsi berikut, tentukan turunan berarah dari fungsi pada titik yang diberikan dalam arah vektor yang diberikan.

$$f(x,y) = 2x^{2} - y^{2}, + xy, \qquad P = (2, -1), \qquad \vec{a} = \langle 5, 12 \rangle$$

## Hint

Treat the function as $2x^{2} - y^{2} + xy$, then dot the gradient at $P$ with the unit direction.

## Solution

Reading the function as $f(x,y) = 2x^{2} - y^{2} + xy$ (the source prints a stray comma), the gradient is

$$\nabla f = \langle 4x + y,\ -2y + x \rangle,$$

so at $P = (2,-1)$

$$\nabla f(2,-1) = \langle 8 - 1,\ 2 + 2 \rangle = \langle 7, 4 \rangle.$$

The direction vector $\vec{a} = \langle 5, 12 \rangle$ has length $\sqrt{25 + 144} = 13$, so

$$\vec{u} = \left\langle \frac{5}{13}, \frac{12}{13} \right\rangle,$$

and

$$D_{\vec{u}} f(2,-1) = 7 \cdot \frac{5}{13} + 4 \cdot \frac{12}{13} = \frac{35 + 48}{13} = \boxed{\frac{83}{13}}.$$

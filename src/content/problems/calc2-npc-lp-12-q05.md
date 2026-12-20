---
id: "calc2-npc-lp-12-q05"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 5
question_label: "A5"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Untuk setiap fungsi berikut, tentukan turunan berarah dari fungsi pada titik yang diberikan dalam arah vektor yang diberikan.

$$f(x,y) = x \sin y + y \cos x, \qquad P = \left(0, \frac{\pi}{2}\right), \qquad \vec{a} = \langle 1, 1 \rangle$$

## Hint

Apply the product rule in each variable, then evaluate at $P$.

## Solution

Differentiating,

$$f_x = \sin y - y \sin x, \qquad f_y = x \cos y + \cos x.$$

At $P = \left(0, \frac{\pi}{2}\right)$,

$$\nabla f\left(0, \frac{\pi}{2}\right) = \langle \sin \tfrac{\pi}{2} - \tfrac{\pi}{2} \sin 0,\ 0 \cdot \cos \tfrac{\pi}{2} + \cos 0 \rangle = \langle 1, 1 \rangle.$$

The direction $\vec{a} = \langle 1, 1 \rangle$ has length $\sqrt{2}$, so $\vec{u} = \left\langle \frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}} \right\rangle$ and

$$D_{\vec{u}} f\left(0, \frac{\pi}{2}\right) = 1 \cdot \frac{1}{\sqrt{2}} + 1 \cdot \frac{1}{\sqrt{2}} = \boxed{\sqrt{2}}.$$

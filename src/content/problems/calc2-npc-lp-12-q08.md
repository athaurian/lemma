---
id: "calc2-npc-lp-12-q08"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 8
question_label: "A8"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Untuk setiap fungsi berikut, tentukan turunan berarah dari fungsi pada titik yang diberikan dalam arah vektor yang diberikan.

$$f(x,y,z) = e^{x}\cos y + z^{2}, \qquad P = \left(0, \frac{\pi}{2}, 1\right), \qquad \vec{a} = \langle 2, 1, -2 \rangle$$

## Hint

Evaluate $\cos y$ and $\sin y$ at $y = \frac{\pi}{2}$ exactly, then normalize the direction.

## Solution

The gradient is

$$\nabla f = \langle e^{x}\cos y,\ -e^{x}\sin y,\ 2z \rangle.$$

At $P = \left(0, \frac{\pi}{2}, 1\right)$, using $\cos \frac{\pi}{2} = 0$ and $\sin \frac{\pi}{2} = 1$,

$$\nabla f\left(0, \frac{\pi}{2}, 1\right) = \langle 0,\ -1,\ 2 \rangle.$$

The direction vector $\vec{a} = \langle 2, 1, -2 \rangle$ has length $\sqrt{4 + 1 + 4} = 3$, so

$$\vec{u} = \left\langle \frac{2}{3}, \frac{1}{3}, -\frac{2}{3} \right\rangle.$$

Therefore

$$D_{\vec{u}} f = 0 \cdot \frac{2}{3} + (-1) \cdot \frac{1}{3} + 2 \cdot \left(-\frac{2}{3}\right) = -\frac{1}{3} - \frac{4}{3} = \boxed{-\frac{5}{3}}.$$

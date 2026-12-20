---
id: "calc2-npc-lp-01-q13"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 13
question_label: "13"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q13.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah $\frac{dy}{dx}$:

$$x^2y + xy^2 = 3 + x^3 + y^3$$

## Hint

Implicit differentiation with the product rule on both $x^2y$ and $xy^2$.

## Solution

Differentiating both sides with respect to $x$:

$$2xy + x^2y' + y^2 + 2xyy' = 3x^2 + 3y^2y'.$$

Collect the $y'$ terms:

$$y'\left(x^2 + 2xy - 3y^2\right) = 3x^2 - 2xy - y^2,$$

hence

$$\boxed{\frac{dy}{dx} = \frac{3x^2 - 2xy - y^2}{x^2 + 2xy - 3y^2}}.$$

For $x \neq y$ both quadratics factor as $(3x + y)(x - y)$ and $(x + 3y)(x - y)$, so the answer also equals $\frac{3x + y}{x + 3y}$.

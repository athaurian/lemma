---
id: "calc2-npc-lp-01-q14"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 14
question_label: "14"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q14.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah $\frac{dy}{dx}$:

$$\sin(x^2y) = x^2 + y$$

## Hint

Differentiate the left side with the chain rule and the product rule inside the sine.

## Solution

Differentiating both sides with respect to $x$:

$$\cos(x^2y)\cdot\frac{d}{dx}(x^2y) = 2x + y'.$$

Since $\frac{d}{dx}(x^2y) = 2xy + x^2y'$,

$$\cos(x^2y)\left(2xy + x^2y'\right) = 2x + y'.$$

Expand and collect $y'$:

$$2xy\cos(x^2y) + x^2\cos(x^2y)\,y' = 2x + y'.$$

Moving the $y'$ terms to one side,

$$y'\left(x^2\cos(x^2y) - 1\right) = 2x - 2xy\cos(x^2y).$$

Therefore

$$\boxed{\frac{dy}{dx} = \frac{2x\left(1 - y\cos(x^2y)\right)}{x^2\cos(x^2y) - 1}}.$$

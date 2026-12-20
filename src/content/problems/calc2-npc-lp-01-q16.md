---
id: "calc2-npc-lp-01-q16"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 16
question_label: "16"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q16.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah $\frac{dy}{dx}$:

$$\ln(x^2 + y^2) = xy$$

## Hint

Differentiate implicitly; the left side needs the chain rule, the right side the product rule.

## Solution

Differentiating both sides with respect to $x$:

$$\frac{2x + 2yy'}{x^2 + y^2} = y + xy'.$$

Clear the denominator:

$$2x + 2yy' = y(x^2 + y^2) + x(x^2 + y^2)y'.$$

Collect the $y'$ terms:

$$2x - y(x^2 + y^2) = y'\left(x(x^2 + y^2) - 2y\right),$$

so

$$\boxed{\frac{dy}{dx} = \frac{2x - y(x^2 + y^2)}{x(x^2 + y^2) - 2y}}.$$

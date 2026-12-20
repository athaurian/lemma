---
id: "calc2-npc-lp-01-q01"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah $f'(x)$ dari:

$$f(x) = \frac{x^3 + 5x - 1}{x^2 + 1}$$

## Hint

Apply the quotient rule, then expand and collect the numerator.

## Solution

With $u = x^3 + 5x - 1$ and $v = x^2 + 1$, the quotient rule gives

$$f'(x) = \frac{u'v - uv'}{v^2} = \frac{(3x^2 + 5)(x^2 + 1) - (x^3 + 5x - 1)(2x)}{(x^2 + 1)^2}.$$

Expand the two products:

$$(3x^2 + 5)(x^2 + 1) = 3x^4 + 8x^2 + 5, \qquad (x^3 + 5x - 1)(2x) = 2x^4 + 10x^2 - 2x.$$

Subtracting the second from the first,

$$f'(x) = \frac{3x^4 + 8x^2 + 5 - 2x^4 - 10x^2 + 2x}{(x^2 + 1)^2} = \boxed{\frac{x^4 - 2x^2 + 2x + 5}{(x^2 + 1)^2}}.$$

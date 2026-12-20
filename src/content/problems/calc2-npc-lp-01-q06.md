---
id: "calc2-npc-lp-01-q06"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 6
question_label: "6"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah $f'(x)$ dari:

$$f(x) = \frac{2x^3 - 4x + 7}{x^2 + 3}$$

## Hint

Quotient rule, then simplify the numerator.

## Solution

With $u = 2x^3 - 4x + 7$ and $v = x^2 + 3$,

$$f'(x) = \frac{(6x^2 - 4)(x^2 + 3) - (2x^3 - 4x + 7)(2x)}{(x^2 + 3)^2}.$$

Expand:

$$(6x^2 - 4)(x^2 + 3) = 6x^4 + 14x^2 - 12, \qquad (2x^3 - 4x + 7)(2x) = 4x^4 - 8x^2 + 14x.$$

Subtracting,

$$f'(x) = \frac{2x^4 + 22x^2 - 14x - 12}{(x^2 + 3)^2} = \boxed{\frac{2(x^4 + 11x^2 - 7x - 6)}{(x^2 + 3)^2}}.$$

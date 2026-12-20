---
id: "calc2-npc-lp-01-q07"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 7
question_label: "7"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah $f'(x)$ dari:

$$f(x) = \frac{e^{2x}(x^2 + 1)}{x^3}$$

## Hint

Treat the numerator as a product before applying the quotient rule.

## Solution

Let $u = e^{2x}(x^2 + 1)$ and $v = x^3$. By the product and chain rules,

$$u' = 2e^{2x}(x^2 + 1) + e^{2x}(2x) = 2e^{2x}(x^2 + x + 1), \qquad v' = 3x^2.$$

Then

$$f'(x) = \frac{2e^{2x}(x^2 + x + 1)\,x^3 - e^{2x}(x^2 + 1)\,3x^2}{x^6}.$$

Factor $e^{2x}x^2$ in the numerator and cancel $x^2$ with $x^6$:

$$f'(x) = \frac{e^{2x}\left[2x(x^2 + x + 1) - 3(x^2 + 1)\right]}{x^4} = \boxed{\frac{e^{2x}(2x^3 - x^2 + 2x - 3)}{x^4}}.$$

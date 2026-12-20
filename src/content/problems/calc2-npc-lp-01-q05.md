---
id: "calc2-npc-lp-01-q05"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah $f'(x)$ dari:

$$f(x) = \frac{\ln(x^2 - 4)}{x + 1}$$

## Hint

Apply the quotient rule; differentiating $\ln(x^2 - 4)$ needs the chain rule.

## Solution

With $u = \ln(x^2 - 4)$ and $v = x + 1$,

$$u' = \frac{2x}{x^2 - 4}, \qquad v' = 1,$$

so the quotient rule gives

$$f'(x) = \frac{\frac{2x}{x^2 - 4}(x + 1) - \ln(x^2 - 4)\cdot 1}{(x + 1)^2}.$$

Multiplying numerator and denominator by $x^2 - 4$ to clear the compound fraction,

$$f'(x) = \boxed{\frac{2x(x + 1) - (x^2 - 4)\ln(x^2 - 4)}{(x + 1)^2 (x^2 - 4)}}.$$

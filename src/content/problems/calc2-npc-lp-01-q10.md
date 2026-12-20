---
id: "calc2-npc-lp-01-q10"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 10
question_label: "10"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah $f'(x)$ dari:

$$f(x) = \frac{\sin(x^2)}{\ln(x^2)}$$

## Hint

Quotient rule, with the chain rule for both $\sin(x^2)$ and $\ln(x^2)$.

## Solution

With $u = \sin(x^2)$ and $v = \ln(x^2)$,

$$u' = 2x\cos(x^2), \qquad v' = \frac{2x}{x^2} = \frac{2}{x},$$

so

$$f'(x) = \frac{2x\cos(x^2)\ln(x^2) - \sin(x^2)\cdot\frac{2}{x}}{\ln^2(x^2)}.$$

Factoring $\frac{2}{x}$ in the numerator,

$$f'(x) = \boxed{\frac{2\left(x^2\cos(x^2)\ln(x^2) - \sin(x^2)\right)}{x\,\ln^2(x^2)}}.$$

---
id: "calc2-ik22-cp-01-q23"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 23
question_label: "23"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q23.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Turunan kedua dari fungsi $f(x) = \ln(7-x^{3})$

## Hint

First derivative with the chain rule: $\frac{-3x^{2}}{7-x^{3}}$. Then use the quotient rule.

## Solution

First derivative:

$$f'(x) = \frac{1}{7-x^{3}}\cdot(-3x^{2}) = \frac{-3x^{2}}{7-x^{3}}.$$

By the quotient rule,

$$f''(x) = \frac{-6x(7-x^{3}) - (-3x^{2})(-3x^{2})}{(7-x^{3})^{2}} = \frac{-42x + 6x^{4} - 9x^{4}}{(7-x^{3})^{2}} = \frac{-42x - 3x^{4}}{(7-x^{3})^{2}}.$$

Hence

$$f''(x) = -\frac{3x\left(x^{3}+14\right)}{(7-x^{3})^{2}}.$$

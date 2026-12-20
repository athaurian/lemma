---
id: "calc2-ik22-cp-01-q03"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q03.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Carilah $f'(x)$ dari:

$$f(x) = \frac{x\cos(x)+\sin(x)}{x^{2}+1}$$

## Hint

Use the quotient rule. The derivative of the numerator is $2\cos(x) - x\sin(x)$.

## Solution

Let $u = x\cos(x)+\sin(x)$ and $v = x^{2}+1$. Then

$$u' = \cos(x) - x\sin(x) + \cos(x) = 2\cos(x) - x\sin(x), \qquad v' = 2x.$$

By the quotient rule,

$$f'(x) = \frac{u'v - uv'}{v^{2}} = \frac{(2\cos(x)-x\sin(x))(x^{2}+1) - (x\cos(x)+\sin(x))(2x)}{(x^{2}+1)^{2}}.$$

Expanding the numerator,

$$2x^{2}\cos(x) + 2\cos(x) - x^{3}\sin(x) - x\sin(x) - 2x^{2}\cos(x) - 2x\sin(x) = 2\cos(x) - x^{3}\sin(x) - 3x\sin(x).$$

Therefore

$$f'(x) = \frac{2\cos(x) - x(x^{2}+3)\sin(x)}{(x^{2}+1)^{2}}.$$

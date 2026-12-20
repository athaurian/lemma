---
id: "calc2-ik22-cp-01-q09"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 9
question_label: "9"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q09.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Carilah $f'(x)$ dari:

$$f(x) = x^{2x}$$

## Hint

Use logarithmic differentiation, or write $x^{2x} = e^{2x\ln(x)}$.

## Solution

Take logarithms of both sides:

$$\ln(f(x)) = 2x\ln(x).$$

Differentiating implicitly,

$$\frac{f'(x)}{f(x)} = 2\ln(x) + 2x\cdot\frac{1}{x} = 2\ln(x) + 2.$$

Therefore

$$f'(x) = x^{2x}\left(2\ln(x)+2\right) = 2x^{2x}\left(\ln(x)+1\right).$$

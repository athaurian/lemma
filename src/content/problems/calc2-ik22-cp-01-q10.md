---
id: "calc2-ik22-cp-01-q10"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 10
question_label: "10"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q10.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Carilah $f'(x)$ dari:

$$f(x) = (2x+1)^{x^{2}+4}$$

## Hint

Use logarithmic differentiation: $\ln f = (x^{2}+4)\ln(2x+1)$.

## Solution

Take logarithms:

$$\ln(f(x)) = (x^{2}+4)\ln(2x+1).$$

Differentiating,

$$\frac{f'(x)}{f(x)} = 2x\ln(2x+1) + (x^{2}+4)\cdot\frac{2}{2x+1}.$$

Therefore

$$f'(x) = (2x+1)^{x^{2}+4}\left[2x\ln(2x+1) + \frac{2(x^{2}+4)}{2x+1}\right],$$

which can also be written as

$$f'(x) = 2(2x+1)^{x^{2}+3}\left[x(2x+1)\ln(2x+1) + x^{2}+4\right].$$

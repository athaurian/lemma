---
id: "calc2-ik22-cp-01-q07"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 7
question_label: "7"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q07.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Carilah $f'(x)$ dari:

$$f(x) = 3^{3x^{2}-2x+1} + e^{-x}$$

## Hint

For $a^{u(x)}$ use $a^{u}\ln(a)\,u'$. The second term is $e^{-x}$, whose derivative is $-e^{-x}$.

## Solution

For the exponential with base $3$, the chain rule gives

$$\frac{d}{dx}\left[3^{3x^{2}-2x+1}\right] = 3^{3x^{2}-2x+1}\ln(3)\cdot(6x-2) = 2(3x-1)\ln(3)\,3^{3x^{2}-2x+1},$$

and

$$\frac{d}{dx}\left[e^{-x}\right] = -e^{-x}.$$

Therefore

$$f'(x) = 2(3x-1)\ln(3)\,3^{3x^{2}-2x+1} - e^{-x}.$$

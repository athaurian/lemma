---
id: "calc2-ik22-cp-01-q34"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 34
question_label: "11"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q34.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Soal Integral section. The paper numbers this section 1-23 separately from Soal Turunan, so question_label repeats the other section's labels."
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Carilah:

$$\int \frac{(x^{2}+1)^{2}}{\sqrt{x}}\,dx$$

## Hint

Expand the numerator and write every term as a power of $x$, then use the power rule.

## Solution

Write the integrand as a sum of powers:

$$\frac{(x^{2}+1)^{2}}{\sqrt{x}} = \frac{x^{4}+2x^{2}+1}{x^{1/2}} = x^{7/2} + 2x^{3/2} + x^{-1/2}.$$

Therefore

$$\int \frac{(x^{2}+1)^{2}}{\sqrt{x}}\,dx = \frac{2}{9}x^{9/2} + \frac{4}{5}x^{5/2} + 2x^{1/2} + C.$$

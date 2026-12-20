---
id: "calc2-ik22-cp-01-q31"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 31
question_label: "8"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q31.py"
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

$$\int (x^{3}+6x)^{5}(6x^{2}+12)\,dx$$

## Hint

Substitute $u = x^{3}+6x$. Since $6x^{2}+12 = 2(3x^{2}+6) = 2u'$, the extra factor is twice the inner derivative.

## Solution

Let $u = x^{3}+6x$, so $du = (3x^{2}+6)\\,dx$ and $6x^{2}+12 = 2(3x^{2}+6) = 2u'$. Then

$$\int (x^{3}+6x)^{5}(6x^{2}+12)\,dx = 2\int u^{5}\,du = 2\cdot\frac{u^{6}}{6} + C = \frac{(x^{3}+6x)^{6}}{3} + C.$$

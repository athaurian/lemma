---
id: "calc2-ik22-cp-01-q26"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 26
question_label: "3"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q26.py"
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

$$\int (x+1)(x-1)^{3}\,dx$$

## Hint

Expand the product into a polynomial, then integrate term by term.

## Solution

Expand the integrand:

$$(x+1)(x-1)^{3} = (x+1)(x^{3}-3x^{2}+3x-1) = x^{4}-2x^{3}+2x-1.$$

Therefore

$$\int (x+1)(x-1)^{3}\,dx = \frac{x^{5}}{5} - \frac{x^{4}}{2} + x^{2} - x + C.$$

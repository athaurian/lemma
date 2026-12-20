---
id: "calc2-ik22-cp-01-q25"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 25
question_label: "2"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q25.py"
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

$$\int xe^{-5x}\,dx$$

## Hint

Integration by parts with $u = x$ and $dv = e^{-5x}\,dx$.

## Solution

Take $u = x$ and $dv = e^{-5x}dx$. Then $du = dx$ and $v = -\frac{e^{-5x}}{5}$. By parts,

$$\int xe^{-5x}\,dx = -\frac{xe^{-5x}}{5} + \frac{1}{5}\int e^{-5x}\,dx = -\frac{xe^{-5x}}{5} - \frac{e^{-5x}}{25} + C.$$

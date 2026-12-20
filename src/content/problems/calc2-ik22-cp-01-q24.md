---
id: "calc2-ik22-cp-01-q24"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 24
question_label: "1"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q24.py"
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

$$\int x^{3}\ln(x)\,dx$$

## Hint

Integration by parts with $u = \ln(x)$ and $dv = x^{3}\,dx$.

## Solution

Take $u = \ln(x)$ and $dv = x^{3}dx$. Then $du = \frac{dx}{x}$ and $v = \frac{x^{4}}{4}$. By parts,

$$\int x^{3}\ln(x)\,dx = \frac{x^{4}}{4}\ln(x) - \int \frac{x^{4}}{4}\cdot\frac{1}{x}\,dx = \frac{x^{4}}{4}\ln(x) - \frac{1}{4}\int x^{3}dx.$$

Therefore

$$\int x^{3}\ln(x)\,dx = \frac{x^{4}}{4}\ln(x) - \frac{x^{4}}{16} + C.$$

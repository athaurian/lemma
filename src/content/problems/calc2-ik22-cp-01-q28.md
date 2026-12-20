---
id: "calc2-ik22-cp-01-q28"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 28
question_label: "5"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q28.py"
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

$$\int x^{2}\sqrt{x^{3}+4}\,dx$$

## Hint

Substitute $u = x^{3}+4$, since its derivative $3x^{2}$ is present up to a constant factor.

## Solution

Let $u = x^{3}+4$, so $du = 3x^{2}dx$ and $x^{2}dx = \frac{du}{3}$. Then

$$\int x^{2}\sqrt{x^{3}+4}\,dx = \frac{1}{3}\int u^{1/2}\,du = \frac{1}{3}\cdot\frac{2}{3}u^{3/2} + C = \frac{2}{9}(x^{3}+4)^{3/2} + C.$$

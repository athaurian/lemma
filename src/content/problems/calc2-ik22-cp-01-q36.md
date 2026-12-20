---
id: "calc2-ik22-cp-01-q36"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 36
question_label: "13"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q36.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Soal Integral section. The paper numbers this section 1-23 separately from Soal Turunan, which makes question_label repeat the other section's labels."
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Carilah:

$$\int \frac{3y}{\sqrt{2y^{2}+5}}\,dy$$

## Hint

Substitute $u = 2y^{2}+5$, whose derivative $4y$ matches the numerator up to a constant.

## Solution

Let $u = 2y^{2}+5$, so $du = 4y\\,dy$ and $y\\,dy = \frac{du}{4}$. Then

$$\int \frac{3y}{\sqrt{2y^{2}+5}}\,dy = \frac{3}{4}\int u^{-1/2}\,du = \frac{3}{4}\cdot 2u^{1/2} + C = \frac{3}{2}\sqrt{2y^{2}+5} + C.$$

---
id: "calc2-ik22-cp-01-q43"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 43
question_label: "20"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q43.py"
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

$$\int_{0}^{2} x(x^{2}+1)^{5}\,dx$$

## Hint

Substitute $u = x^{2}+1$, with bounds $u = 1$ to $u = 5$.

## Solution

Let $u = x^{2}+1$, so $du = 2x\\,dx$. The bounds become $u = 1$ and $u = 5$. Then

$$\int_{0}^{2} x(x^{2}+1)^{5}\,dx = \frac{1}{2}\int_{1}^{5} u^{5}\,du = \frac{1}{2}\cdot\frac{u^{6}}{6}\Big|_{1}^{5} = \frac{5^{6}-1}{12} = \frac{15624}{12} = 1302.$$

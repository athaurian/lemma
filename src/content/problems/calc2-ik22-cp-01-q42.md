---
id: "calc2-ik22-cp-01-q42"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 42
question_label: "19"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q42.py"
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

$$\int_{1}^{3} x\sqrt{x^{2}+1}\,dx$$

## Hint

Substitute $u = x^{2}+1$ and change the bounds along with the variable.

## Solution

Let $u = x^{2}+1$, so $du = 2x\\,dx$. When $x = 1$, $u = 2$, and when $x = 3$, $u = 10$. Then

$$\int_{1}^{3} x\sqrt{x^{2}+1}\,dx = \frac{1}{2}\int_{2}^{10} u^{1/2}\,du = \frac{1}{2}\cdot\frac{2}{3}u^{3/2}\Big|_{2}^{10} = \frac{1}{3}\left(10\sqrt{10} - 2\sqrt{2}\right).$$

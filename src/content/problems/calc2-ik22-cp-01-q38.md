---
id: "calc2-ik22-cp-01-q38"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 38
question_label: "15"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q38.py"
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

$$\int \frac{x\sin\sqrt{x^{2}+4}}{\sqrt{x^{2}+4}}\,dx$$

## Hint

Substitute $u = \sqrt{x^{2}+4}$, since $du = \frac{x}{\sqrt{x^{2}+4}}\,dx$.

## Solution

Let $u = \sqrt{x^{2}+4}$. Then

$$du = \frac{x}{\sqrt{x^{2}+4}}\,dx,$$

which is exactly the factor outside the sine. Therefore

$$\int \frac{x\sin\sqrt{x^{2}+4}}{\sqrt{x^{2}+4}}\,dx = \int \sin(u)\,du = -\cos(u) + C = -\cos\left(\sqrt{x^{2}+4}\right) + C.$$

---
id: "calc2-ik22-cp-01-q33"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 33
question_label: "10"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q33.py"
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

$$\int \sin(2x)\sqrt{1-\sin(x)}\,dx$$

## Hint

Use $\sin(2x) = 2\sin(x)\cos(x)$, then substitute $u = 1-\sin(x)$.

## Solution

Since $\sin(2x) = 2\sin(x)\cos(x)$, let $u = 1-\sin(x)$, so $du = -\cos(x)\\,dx$ and $\sin(x) = 1-u$. Then

$$\int \sin(2x)\sqrt{1-\sin(x)}\,dx = -2\int (1-u)\sqrt{u}\,du = -2\int\left(u^{1/2} - u^{3/2}\right)du.$$

Integrating,

$$= -2\left[\frac{2}{3}u^{3/2} - \frac{2}{5}u^{5/2}\right] = \frac{4}{5}u^{5/2} - \frac{4}{3}u^{3/2} + C.$$

Back-substituting $u = 1-\sin(x)$,

$$\int \sin(2x)\sqrt{1-\sin(x)}\,dx = \frac{4}{5}(1-\sin(x))^{5/2} - \frac{4}{3}(1-\sin(x))^{3/2} + C.$$

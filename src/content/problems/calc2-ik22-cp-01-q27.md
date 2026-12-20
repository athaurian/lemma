---
id: "calc2-ik22-cp-01-q27"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 27
question_label: "4"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q27.py"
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

$$\int x^{5}\sqrt[3]{x^{2}+2}\,dx$$

## Hint

Substitute $u = x^{2}+2$, so $x^{4} = (u-2)^{2}$ and $x\,dx = \frac{du}{2}$.

## Solution

Let $u = x^{2}+2$. Then $du = 2x\\,dx$, and $x^{4} = (x^{2})^{2} = (u-2)^{2}$. Hence

$$\int x^{5}\sqrt[3]{x^{2}+2}\,dx = \frac{1}{2}\int (u-2)^{2}u^{1/3}\,du = \frac{1}{2}\int\left(u^{7/3} - 4u^{4/3} + 4u^{1/3}\right)du.$$

Integrating,

$$= \frac{1}{2}\left[\frac{3}{10}u^{10/3} - \frac{12}{7}u^{7/3} + 3u^{4/3}\right] = \frac{3}{20}u^{10/3} - \frac{6}{7}u^{7/3} + \frac{3}{2}u^{4/3} + C.$$

Back-substituting $u = x^{2}+2$,

$$\int x^{5}\sqrt[3]{x^{2}+2}\,dx = \frac{3}{20}(x^{2}+2)^{10/3} - \frac{6}{7}(x^{2}+2)^{7/3} + \frac{3}{2}(x^{2}+2)^{4/3} + C.$$

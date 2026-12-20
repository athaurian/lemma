---
id: "calc2-ik22-cp-01-q44"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 44
question_label: "21"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q44.py"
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

$$\int_{0}^{5} x\sqrt{x+2}\,dx$$

## Hint

Substitute $u = x+2$, so $x = u-2$, and the bounds become $2$ to $7$.

## Solution

Let $u = x+2$, so $x = u-2$ and $dx = du$. The bounds become $u = 2$ and $u = 7$. Then

$$\int_{0}^{5} x\sqrt{x+2}\,dx = \int_{2}^{7} (u-2)u^{1/2}\,du = \int_{2}^{7}\left(u^{3/2} - 2u^{1/2}\right)du.$$

So

$$= \left[\frac{2}{5}u^{5/2} - \frac{4}{3}u^{3/2}\right]_{2}^{7} = \left(\frac{98\sqrt{7}}{5} - \frac{28\sqrt{7}}{3}\right) - \left(\frac{8\sqrt{2}}{5} - \frac{8\sqrt{2}}{3}\right).$$

Combining the terms,

$$= \frac{154\sqrt{7}}{15} + \frac{16\sqrt{2}}{15} = \frac{154\sqrt{7}+16\sqrt{2}}{15}.$$

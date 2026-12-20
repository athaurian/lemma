---
id: "calc2-ik22-cp-01-q29"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 29
question_label: "6"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q29.py"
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

$$\int e^{x}\sin(x)\,dx$$

## Hint

Integrate by parts twice. After the second round the original integral reappears, then solve the resulting equation.

## Solution

Let $I = \int e^{x}\sin(x)\\,dx$. Take $u = \sin(x)$ and $dv = e^{x}dx$:

$$I = e^{x}\sin(x) - \int e^{x}\cos(x)\,dx.$$

Apply parts again to $\int e^{x}\cos(x)\\,dx$ with $u = \cos(x)$ and $dv = e^{x}dx$:

$$\int e^{x}\cos(x)\,dx = e^{x}\cos(x) + \int e^{x}\sin(x)\,dx = e^{x}\cos(x) + I.$$

Therefore

$$I = e^{x}\sin(x) - e^{x}\cos(x) - I,$$

so $2I = e^{x}(\sin(x)-\cos(x))$ and

$$I = \frac{e^{x}\left(\sin(x)-\cos(x)\right)}{2} + C.$$

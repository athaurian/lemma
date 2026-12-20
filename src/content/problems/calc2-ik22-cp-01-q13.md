---
id: "calc2-ik22-cp-01-q13"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 13
question_label: "13"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q13.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Carilah $\frac{dy}{dx}$ dari:

$$y^{2}e^{2x} = 3y + x^{2}$$

## Hint

Use implicit differentiation, with the product rule on $y^{2}e^{2x}$.

## Solution

Differentiating both sides,

$$2yy'e^{2x} + 2y^{2}e^{2x} = 3y' + 2x.$$

Collect the $y'$ terms:

$$2y^{2}e^{2x} - 2x = (3 - 2ye^{2x})y'.$$

Hence

$$y' = \frac{2y^{2}e^{2x} - 2x}{3 - 2ye^{2x}} = \frac{2\left(y^{2}e^{2x} - x\right)}{2ye^{2x} - 3}.$$

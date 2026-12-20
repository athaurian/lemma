---
id: "calc2-ik22-cp-01-q20"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 20
question_label: "20"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q20.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Carilah $\frac{dy}{dx}$ dari:

$$xy^{2} + yx^{2} = 1$$

## Hint

Differentiate implicitly, applying the product rule to each of the two terms.

## Solution

Differentiating both sides,

$$y^{2} + 2xyy' + y'x^{2} + 2xy = 0.$$

Collect the $y'$ terms:

$$y'(x^{2}+2xy) = -(y^{2}+2xy).$$

Hence

$$y' = -\frac{y^{2}+2xy}{x^{2}+2xy} = -\frac{y(y+2x)}{x(x+2y)}.$$

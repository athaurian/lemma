---
id: "calc2-ik22-cp-01-q12"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 12
question_label: "12"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q12.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Carilah $\frac{dy}{dx}$ dari:

$$\cos(x^{2}+2y) + xe^{y^{2}} = 1$$

## Hint

Differentiate implicitly. Both terms require the chain rule, and the second also requires the product rule.

## Solution

Differentiating both sides,

$$-\sin(x^{2}+2y)\,(2x+2y') + e^{y^{2}} + x\cdot 2y\,y'e^{y^{2}} = 0.$$

That is,

$$-2x\sin(x^{2}+2y) - 2y'\sin(x^{2}+2y) + e^{y^{2}} + 2xy\,y'e^{y^{2}} = 0.$$

Collect the $y'$ terms:

$$y'\left(2xy\,e^{y^{2}} - 2\sin(x^{2}+2y)\right) = 2x\sin(x^{2}+2y) - e^{y^{2}}.$$

Hence

$$y' = \frac{2x\sin(x^{2}+2y) - e^{y^{2}}}{2xy\,e^{y^{2}} - 2\sin(x^{2}+2y)}.$$

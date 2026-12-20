---
id: "calc2-ik22-cp-01-q14"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 14
question_label: "14"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q14.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Carilah $\frac{dy}{dx}$ dari:

$$y^{2} = x^{2} + \sin(xy)$$

## Hint

Differentiate both sides. The derivative of $\sin(xy)$ requires the chain rule wrapped around the product rule.

## Solution

Differentiating both sides,

$$2yy' = 2x + \cos(xy)\,(y + xy').$$

Collect the $y'$ terms:

$$2yy' - x\cos(xy)\,y' = 2x + y\cos(xy),$$

so

$$y' = \frac{2x + y\cos(xy)}{2y - x\cos(xy)}.$$

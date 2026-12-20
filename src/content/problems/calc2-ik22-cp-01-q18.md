---
id: "calc2-ik22-cp-01-q18"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 18
question_label: "18"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q18.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Carilah $\frac{dy}{dx}$ dari:

$$x^{3}+y^{3} = x^{3}y^{3}$$

## Hint

Differentiate implicitly. The right side requires the product rule.

## Solution

Differentiating both sides,

$$3x^{2} + 3y^{2}y' = 3x^{2}y^{3} + 3x^{3}y^{2}y'.$$

Divide by $3$ and collect the $y'$ terms:

$$x^{2} - x^{2}y^{3} = (x^{3}y^{2} - y^{2})y',$$

so

$$y' = \frac{x^{2}(1-y^{3})}{y^{2}(x^{3}-1)} = \frac{x^{2}(y^{3}-1)}{y^{2}(1-x^{3})}.$$

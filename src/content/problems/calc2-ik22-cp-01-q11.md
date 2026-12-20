---
id: "calc2-ik22-cp-01-q11"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 11
question_label: "11"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q11.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Carilah $\frac{dy}{dx}$ dari:

$$4x^{3}+7xy = 2y^{3}$$

## Hint

Differentiate both sides, treating $y$ as a function of $x$ and using the product rule on $7xy$.

## Solution

Differentiating both sides,

$$12x^{2} + 7y + 7xy' = 6y^{2}y'.$$

Collect the $y'$ terms:

$$12x^{2} + 7y = (6y^{2}-7x)y'.$$

Hence

$$y' = \frac{12x^{2}+7y}{6y^{2}-7x}.$$

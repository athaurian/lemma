---
id: "calc2-ik22-cp-01-q19"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 19
question_label: "19"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q19.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Carilah $\frac{dy}{dx}$ dari:

$$\sin(xy) + x = 5x$$

## Hint

Differentiate implicitly. The left side uses the chain rule around the product $xy$.

## Solution

Differentiating both sides,

$$\cos(xy)\,(y+xy') + 1 = 5.$$

Therefore

$$\cos(xy)\,(y+xy') = 4,$$

and solving for $y'$,

$$y' = \frac{\frac{4}{\cos(xy)} - y}{x} = \frac{4 - y\cos(xy)}{x\cos(xy)}.$$

The same result follows from the simplified equation $\sin(xy) = 4x$.

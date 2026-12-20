---
id: "calc2-ik22-cp-01-q17"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 17
question_label: "17"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q17.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Carilah $\frac{dy}{dx}$ dari:

$$x = e^{t}\sin(t) \quad \text{dan} \quad y = e^{-t}\cos(t)$$

## Hint

Compute $dx/dt$ and $dy/dt$ with the product rule, then divide. A common factor cancels.

## Solution

By the product rule,

$$\frac{dx}{dt} = e^{t}\sin(t) + e^{t}\cos(t) = e^{t}(\sin(t)+\cos(t)),$$

$$\frac{dy}{dt} = -e^{-t}\cos(t) - e^{-t}\sin(t) = -e^{-t}(\sin(t)+\cos(t)).$$

Therefore, whenever $\sin(t)+\cos(t) \neq 0$,

$$\frac{dy}{dx} = \frac{-e^{-t}(\sin(t)+\cos(t))}{e^{t}(\sin(t)+\cos(t))} = -e^{-2t}.$$

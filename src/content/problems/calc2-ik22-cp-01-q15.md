---
id: "calc2-ik22-cp-01-q15"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP01 - Review Derivative & Integral (Kalkulus 2, 7-9 Februari 2023)"
paper_slug: "calc2-ik22-cp-01"
question_number: 15
question_label: "15"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-01-q15.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP01 - Review Derivative & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (7-9 Februari 2023) as 2022/2023 Even."
---

## Problem

Carilah $\frac{dy}{dx}$ dari:

$$x = t^{3}-4 \quad \text{dan} \quad y = t^{2}-4$$

## Hint

For a parametric curve, $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$.

## Solution

Differentiate each coordinate about $t$:

$$\frac{dx}{dt} = 3t^{2}, \qquad \frac{dy}{dt} = 2t.$$

Therefore

$$\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{2t}{3t^{2}} = \frac{2}{3t}, \qquad t \neq 0.$$

---
id: "calc2-ik22-cp-06a-q52"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 52
question_label: "2"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q52.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah $\frac{dz}{dt}$ atau $\frac{dw}{dt}$

$$z = \cos(x+4y), \quad x = 5t^{4}, \quad y = \frac{1}{t}$$

## Hint

$\frac{dx}{dt} = 20t^{3}$ and $\frac{dy}{dt} = -1/t^{2}$.

## Solution

By the chain rule,

$$\frac{dz}{dt} = -\sin(x+4y)\left(\frac{dx}{dt} + 4\frac{dy}{dt}\right).$$

With $\frac{dx}{dt} = 20t^{3}$ and $\frac{dy}{dt} = -\frac{1}{t^{2}}$:

$$\frac{dz}{dt} = -\sin(x+4y)\left(20t^{3} - \frac{4}{t^{2}}\right).$$

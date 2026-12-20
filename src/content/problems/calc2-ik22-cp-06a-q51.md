---
id: "calc2-ik22-cp-06a-q51"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 51
question_label: "1"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q51.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah $\frac{dz}{dt}$ atau $\frac{dw}{dt}$

$$z = x^{2}+y^{2}+xy, \quad x = \sin t, \quad y = e^{t}$$

## Hint

Sum the contributions $\frac{\partial z}{\partial x}\frac{dx}{dt}$ and $\frac{\partial z}{\partial y}\frac{dy}{dt}$.

## Solution

By the chain rule,

$$\frac{dz}{dt} = \frac{\partial z}{\partial x}\frac{dx}{dt} + \frac{\partial z}{\partial y}\frac{dy}{dt} = (2x+y)\cos t + (x+2y)e^{t}.$$

Substituting $x = \sin t$ and $y = e^{t}$:

$$\frac{dz}{dt} = (2\sin t + e^{t})\cos t + (\sin t + 2e^{t})e^{t}.$$

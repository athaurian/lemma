---
id: "calc2-ik22-cp-06a-q54"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 54
question_label: "4"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q54.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah $\frac{dz}{dt}$ atau $\frac{dw}{dt}$

$$z = \sqrt{1+x^{2}+y^{2}}, \quad x = \ln t, \quad y = \cos t$$

## Hint

$\frac{\partial z}{\partial x} = \frac{x}{z}$ and $\frac{\partial z}{\partial y} = \frac{y}{z}$.

## Solution

By the chain rule,

$$\frac{dz}{dt} = \frac{x}{\sqrt{1+x^{2}+y^{2}}}\cdot\frac{1}{t} + \frac{y}{\sqrt{1+x^{2}+y^{2}}}\cdot(-\sin t).$$

With $x = \ln t$ and $y = \cos t$:

$$\frac{dz}{dt} = \frac{\frac{\ln t}{t} - \cos t\,\sin t}{\sqrt{1+\ln^{2}t+\cos^{2}t}}.$$

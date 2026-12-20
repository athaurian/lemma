---
id: "calc2-ik22-cp-06a-q56"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 56
question_label: "6"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q56.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah $\frac{\partial z}{\partial s}$ dan $\frac{\partial z}{\partial t}$

$$z = x^{2}y^{3}, \quad x = s\cos t, \quad y = s\sin t$$

## Hint

For $\frac{\partial z}{\partial t}$, remember that $x$ and $y$ both depend on $t$.

## Solution

For $s$, with $x_{s} = \cos t$ and $y_{s} = \sin t$:

$$\frac{\partial z}{\partial s} = 2xy^{3}\cos t + 3x^{2}y^{2}\sin t.$$

Substituting $x = s\cos t$ and $y = s\sin t$ gives

$$\frac{\partial z}{\partial s} = 5s^{4}\cos^{2}t\,\sin^{3}t.$$

For $t$, with $x_{t} = -s\sin t$ and $y_{t} = s\cos t$:

$$\frac{\partial z}{\partial t} = -2xy^{3}s\sin t + 3x^{2}y^{2}s\cos t = s^{5}\cos t\,\sin^{2}t\left(3\cos^{2}t - 2\sin^{2}t\right).$$

---
id: "calc2-ik22-cp-06a-q57"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 57
question_label: "7"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q57.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
  - "The source line prints arcsin(x-y without a closing parenthesis."
---

## Problem

Carilah $\frac{\partial z}{\partial s}$ dan $\frac{\partial z}{\partial t}$

$$z = \arcsin(x-y), \quad x = s^{2}+t^{2}, \quad y = 1-2st$$

## Hint

$\frac{\partial}{\partial s}(x-y) = 2s+2t$ and $\frac{\partial}{\partial t}(x-y) = 2t+2s$.

## Solution

By the chain rule,

$$\frac{\partial z}{\partial s} = \frac{1}{\sqrt{1-(x-y)^{2}}}\cdot\frac{\partial(x-y)}{\partial s} = \frac{2s+2t}{\sqrt{1-(x-y)^{2}}},$$

$$\frac{\partial z}{\partial t} = \frac{1}{\sqrt{1-(x-y)^{2}}}\cdot\frac{\partial(x-y)}{\partial t} = \frac{2t+2s}{\sqrt{1-(x-y)^{2}}}.$$

Here $x-y = s^{2}+t^{2}-1+2st = (s+t)^{2}-1$.

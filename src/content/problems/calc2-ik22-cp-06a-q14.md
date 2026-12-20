---
id: "calc2-ik22-cp-06a-q14"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 14
question_label: "4"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q14.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah $\frac{\partial z}{\partial x}$ dan $\frac{\partial z}{\partial y}$

$$yz + x\ln y = z^{2}$$

## Hint

Differentiate implicitly and gather the $\partial z$ terms on one side.

## Solution

Differentiate in $x$:

$$y\frac{\partial z}{\partial x} + \ln y = 2z\frac{\partial z}{\partial x} \Rightarrow (y-2z)\frac{\partial z}{\partial x} = -\ln y,$$

so

$$\frac{\partial z}{\partial x} = \frac{\ln y}{2z-y}.$$

In $y$:

$$z + y\frac{\partial z}{\partial y} + \frac{x}{y} = 2z\frac{\partial z}{\partial y} \Rightarrow \frac{\partial z}{\partial y} = \frac{z + \frac{x}{y}}{2z-y}.$$

Both are valid where $y \neq 2z$ and $y > 0$.

---
id: "calc2-ik22-cp-06a-q12"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 12
question_label: "2"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q12.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah $\frac{\partial z}{\partial x}$ dan $\frac{\partial z}{\partial y}$

$$e^{z} = xyz$$

## Hint

Collect the terms that carry $\partial z/\partial x$ after differentiating.

## Solution

Differentiate in $x$:

$$e^{z}\frac{\partial z}{\partial x} = yz + xy\frac{\partial z}{\partial x} \Rightarrow \left(e^{z}-xy\right)\frac{\partial z}{\partial x} = yz,$$

so

$$\frac{\partial z}{\partial x} = \frac{yz}{e^{z}-xy}.$$

The same calculation in $y$ gives

$$\frac{\partial z}{\partial y} = \frac{xz}{e^{z}-xy}.$$

Both are valid where $e^{z} \neq xy$.

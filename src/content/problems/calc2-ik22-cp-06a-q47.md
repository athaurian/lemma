---
id: "calc2-ik22-cp-06a-q47"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 47
question_label: "7"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q47.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah gradien dari fungsi berikut, evaluasi nilainya pada titik $P$, dan cari rate of change fungsinya pada titik $P$ searah dengan vektor $\mathbf{u}$.

$$f(x,y) = \sin(2x+3y), \quad P(-6, 4), \quad \mathbf{u} = \frac{1}{2}\langle \sqrt{3}, -1 \rangle$$

## Hint

At $P$ the argument $2x+3y$ equals $0$, which simplifies the gradient.

## Solution

The gradient is

$$\nabla f = \left(2\cos(2x+3y),\, 3\cos(2x+3y)\right).$$

At $P(-6,4)$, $2x+3y = -12+12 = 0$, so

$$\nabla f(P) = (2,\, 3).$$

The vector $\mathbf{u} = \frac{1}{2}\langle \sqrt{3},-1\rangle$ has length $1$, so it is already a unit vector. The rate of change is

$$D_{\mathbf{u}}f(P) = \nabla f(P)\cdot\mathbf{u} = 2\cdot\frac{\sqrt{3}}{2} + 3\left(-\frac{1}{2}\right) = \sqrt{3} - \frac{3}{2}.$$

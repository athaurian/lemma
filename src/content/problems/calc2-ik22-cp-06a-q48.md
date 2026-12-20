---
id: "calc2-ik22-cp-06a-q48"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 48
question_label: "8"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q48.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah gradien dari fungsi berikut, evaluasi nilainya pada titik $P$, dan cari rate of change fungsinya pada titik $P$ searah dengan vektor $\mathbf{u}$.

$$f(x,y) = \frac{y^{2}}{x}, \quad P(1, 2), \quad \mathbf{u} = \frac{1}{3}\langle 2, \sqrt{5} \rangle$$

## Hint

$|\langle 2,\sqrt{5}\rangle| = 3$, so $\mathbf{u}$ is already unit.

## Solution

The gradient is

$$\nabla f = \left(-\frac{y^{2}}{x^{2}},\, \frac{2y}{x}\right),$$

so at $P(1,2)$

$$\nabla f(P) = (-4,\, 4).$$

Since $|\langle 2,\sqrt{5}\rangle| = \sqrt{9} = 3$, the vector $\mathbf{u} = \frac{1}{3}\langle 2,\sqrt{5}\rangle$ is unit. The rate of change is

$$D_{\mathbf{u}}f(P) = (-4)\frac{2}{3} + 4\frac{\sqrt{5}}{3} = \frac{4\sqrt{5}-8}{3}.$$

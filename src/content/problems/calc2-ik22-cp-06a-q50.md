---
id: "calc2-ik22-cp-06a-q50"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 50
question_label: "10"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q50.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
  - "The source declares f(x,y) but the formula and point involve z, so z is treated as a third variable."
---

## Problem

Carilah gradien dari fungsi berikut, evaluasi nilainya pada titik $P$, dan cari rate of change fungsinya pada titik $P$ searah dengan vektor $\mathbf{u}$.

$$f(x,y) = y^{2}e^{xyz}, \quad P(0, 1, -1), \quad \mathbf{u} = \left\langle \frac{3}{13}, \frac{4}{13}, \frac{12}{13} \right\rangle$$

## Hint

$\mathbf{u}$ has length $1$ because $3^{2}+4^{2}+12^{2} = 169$.

## Solution

Treat $f$ as a function of $x$, $y$, $z$:

$$\nabla f = \left(y^{3}ze^{xyz},\, 2ye^{xyz} + xy^{2}ze^{xyz},\, xy^{2}e^{xyz}\right).$$

At $P(0,1,-1)$, $e^{xyz} = e^{0} = 1$, so

$$\nabla f(P) = (-1,\, 2,\, 0).$$

The vector $\mathbf{u}$ is unit because $3^{2}+4^{2}+12^{2} = 169 = 13^{2}$. Hence

$$D_{\mathbf{u}}f(P) = -\frac{3}{13} + 2\cdot\frac{4}{13} = \frac{5}{13}.$$

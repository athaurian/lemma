---
id: "calc2-ik22-cp-06a-q49"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 49
question_label: "9"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q49.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
  - "The source declares f(x,y) but the formula and point involve z. The solution treats z as a third variable."
  - "The printed u is not a unit vector. The directional derivative normalizes it."
---

## Problem

Carilah gradien dari fungsi berikut, evaluasi nilainya pada titik $P$, dan cari rate of change fungsinya pada titik $P$ searah dengan vektor $\mathbf{u}$.

$$f(x,y) = x^{2}yz - xyz^{3}, \quad P(2, -1, 1), \quad \mathbf{u} = \left\langle 0, \frac{4}{5}, -\frac{12}{13} \right\rangle$$

## Hint

Use the three-variable gradient because the formula involves $z$. Normalize the printed $\mathbf{u}$ because it is not unit.

## Solution

Treat $f$ as a function of $x$, $y$, $z$:

$$\nabla f = (2xyz - yz^{3},\, x^{2}z - xz^{3},\, x^{2}y - 3xyz^{2}).$$

At $P(2,-1,1)$:

$$\nabla f(P) = (-4+1,\, 4-2,\, -4+6) = (-3,\, 2,\, 2).$$

The printed vector is not unit:

$$|\mathbf{u}| = \sqrt{\frac{16}{25} + \frac{144}{169}} = \sqrt{\frac{6304}{4225}} = \frac{4\sqrt{394}}{65}.$$

Thus

$$D_{\mathbf{u}}f(P) = \frac{\nabla f(P)\cdot\mathbf{u}}{|\mathbf{u}|} = \frac{\frac{8}{5} - \frac{24}{13}}{\frac{4\sqrt{394}}{65}} = \frac{-\frac{16}{65}}{\frac{4\sqrt{394}}{65}} = -\frac{4}{\sqrt{394}}.$$

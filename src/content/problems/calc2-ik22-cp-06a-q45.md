---
id: "calc2-ik22-cp-06a-q45"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 45
question_label: "5"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q45.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah turunan direksional fungsi pada titik tertentu searah dengan yang diindikasikan oleh sudut $\theta$

$$f(x,y) = ye^{-x}, \quad (0, 4), \quad \theta = 2\pi/3$$

## Hint

For $\theta = 2\pi/3$, $\cos\theta = -1/2$ and $\sin\theta = \sqrt{3}/2$.

## Solution

The gradient is

$$\nabla f = (-ye^{-x},\, e^{-x}),$$

so at $(0,4)$

$$\nabla f = (-4,\, 1).$$

For $\theta = 2\pi/3$,

$$\mathbf{u} = \left(-\frac{1}{2},\, \frac{\sqrt{3}}{2}\right).$$

Hence

$$D_{\mathbf{u}}f(0,4) = (-4)\left(-\frac{1}{2}\right) + 1\cdot\frac{\sqrt{3}}{2} = 2 + \frac{\sqrt{3}}{2}.$$

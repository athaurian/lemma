---
id: "calc2-ik22-cp-06a-q44"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 44
question_label: "4"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q44.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah turunan direksional fungsi pada titik tertentu searah dengan yang diindikasikan oleh sudut $\theta$

$$f(x,y) = x^{3}y^{4} + x^{4}y^{3}, \quad (1, 1), \quad \theta = \pi/6$$

## Hint

The direction is $\mathbf{u} = (\cos\theta, \sin\theta)$.

## Solution

The gradient is

$$\nabla f = (3x^{2}y^{4}+4x^{3}y^{3},\, 4x^{3}y^{3}+3x^{4}y^{2}),$$

so at $(1,1)$

$$\nabla f = (7,\, 7).$$

For $\theta = \pi/6$,

$$\mathbf{u} = \left(\frac{\sqrt{3}}{2},\, \frac{1}{2}\right).$$

Hence

$$D_{\mathbf{u}}f(1,1) = 7\cdot\frac{\sqrt{3}}{2} + 7\cdot\frac{1}{2} = \frac{7(\sqrt{3}+1)}{2}.$$

---
id: "calc2-ik22-cp-06a-q41"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 41
question_label: "1"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q41.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah turunan direksional fungsi pada titik tertentu searah dengan vektor $\mathbf{v}$ yang diberikan

$$f(x,y) = e^{x}\sin y, \quad (0, \pi/3), \quad \mathbf{v} = \langle -6, 8 \rangle$$

## Hint

Normalize $\mathbf{v}$ first, then dot it with the gradient.

## Solution

The gradient is

$$\nabla f = (e^{x}\sin y,\, e^{x}\cos y),$$

so at $(0,\pi/3)$

$$\nabla f = \left(\frac{\sqrt{3}}{2},\, \frac{1}{2}\right).$$

The direction is

$$\mathbf{u} = \frac{\mathbf{v}}{|\mathbf{v}|} = \frac{\langle -6, 8\rangle}{10} = \left(-\frac{3}{5},\, \frac{4}{5}\right).$$

The directional derivative is

$$D_{\mathbf{u}}f(0,\pi/3) = \nabla f\cdot\mathbf{u} = -\frac{3\sqrt{3}}{10} + \frac{2}{5} = \frac{4-3\sqrt{3}}{10}.$$

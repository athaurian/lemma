---
id: "calc2-ik22-cp-06a-q46"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 46
question_label: "6"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q46.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah turunan direksional fungsi pada titik tertentu searah dengan yang diindikasikan oleh sudut $\theta$

$$f(x,y) = e^{x}\cos y, \quad (0, 0), \quad \theta = \pi/4$$

## Hint

Evaluate the gradient at the origin before dotting with the direction.

## Solution

The gradient is

$$\nabla f = (e^{x}\cos y,\, -e^{x}\sin y),$$

At $(0,0)$

$$\nabla f = (1,\, 0).$$

For $\theta = \pi/4$, $\mathbf{u} = \left(\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}\right)$, so

$$D_{\mathbf{u}}f(0,0) = \frac{\sqrt{2}}{2}.$$

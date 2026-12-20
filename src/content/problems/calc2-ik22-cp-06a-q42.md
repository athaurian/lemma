---
id: "calc2-ik22-cp-06a-q42"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 42
question_label: "2"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q42.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah turunan direksional fungsi pada titik tertentu searah dengan vektor $\mathbf{v}$ yang diberikan

$$f(x,y) = \frac{x}{x^{2}+y^{2}}, \quad (1, 2), \quad \mathbf{v} = \langle 3, 5 \rangle$$

## Hint

Quotient rule for the gradient, then divide by $|\mathbf{v}|$.

## Solution

The gradient is

$$\nabla f = \left(\frac{y^{2}-x^{2}}{(x^{2}+y^{2})^{2}},\, -\frac{2xy}{(x^{2}+y^{2})^{2}}\right),$$

so at $(1,2)$

$$\nabla f = \left(\frac{3}{25},\, -\frac{4}{25}\right).$$

Here $|\mathbf{v}| = \sqrt{34}$, so $\mathbf{u} = \frac{1}{\sqrt{34}}\langle 3, 5\rangle$ and

$$D_{\mathbf{u}}f(1,2) = \frac{1}{\sqrt{34}}\left(\frac{9}{25} - \frac{20}{25}\right) = -\frac{11}{25\sqrt{34}}.$$

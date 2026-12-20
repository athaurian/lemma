---
id: "calc2-ik22-cp-06a-q43"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 43
question_label: "3"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q43.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah turunan direksional fungsi pada titik tertentu searah dengan vektor $\mathbf{v}$ yang diberikan

$$g(p,q) = p^{4} - p^{2}q^{3}, \quad (2, 1), \quad \mathbf{v} = \mathbf{i} + 3\mathbf{j}$$

## Hint

$\mathbf{i}+3\mathbf{j} = \langle 1,3\rangle$, which has length $\sqrt{10}$.

## Solution

The gradient is

$$\nabla g = (4p^{3}-2pq^{3},\, -3p^{2}q^{2}),$$

so at $(2,1)$

$$\nabla g = (32-4,\, -12) = (28,\, -12).$$

With $\mathbf{v} = \langle 1,3\rangle$ and $|\mathbf{v}| = \sqrt{10}$,

$$D_{\mathbf{u}}g(2,1) = \frac{28 + 3(-12)}{\sqrt{10}} = -\frac{8}{\sqrt{10}} = -\frac{4\sqrt{10}}{5}.$$

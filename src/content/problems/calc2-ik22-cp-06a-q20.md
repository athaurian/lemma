---
id: "calc2-ik22-cp-06a-q20"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 20
question_label: "10"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q20.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah turunan parsial pertama dari fungsi berikut.

$$w = \frac{e^{v}}{u+v^{2}}$$

## Hint

Quotient rule in each variable, remembering $w_{v}$ also differentiates the exponent.

## Solution

Treat $v$ as constant for $w_{u}$:

$$w_{u} = -\frac{e^{v}}{(u+v^{2})^{2}}.$$

For $w_{v}$, use the quotient rule:

$$w_{v} = \frac{e^{v}(u+v^{2}) - e^{v}(2v)}{(u+v^{2})^{2}} = \frac{e^{v}(u+v^{2}-2v)}{(u+v^{2})^{2}}.$$

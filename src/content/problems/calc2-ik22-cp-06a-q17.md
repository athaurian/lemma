---
id: "calc2-ik22-cp-06a-q17"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 17
question_label: "7"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q17.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah semua turunan parsial kedua dari fungsi berikut.

$$w = \sqrt{u^{2}+v^{2}}$$

## Hint

Rewrite as $(u^{2}+v^{2})^{1/2}$ before differentiating.

## Solution

Write $w = (u^{2}+v^{2})^{1/2}$. First partials:

$$w_{u} = \frac{u}{\sqrt{u^{2}+v^{2}}}, \qquad w_{v} = \frac{v}{\sqrt{u^{2}+v^{2}}}.$$

Second partials:

$$w_{uu} = \frac{v^{2}}{(u^{2}+v^{2})^{3/2}},$$

$$w_{uv} = -\frac{uv}{(u^{2}+v^{2})^{3/2}} = w_{vu},$$

$$w_{vv} = \frac{u^{2}}{(u^{2}+v^{2})^{3/2}}.$$

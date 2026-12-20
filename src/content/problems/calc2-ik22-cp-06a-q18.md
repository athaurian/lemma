---
id: "calc2-ik22-cp-06a-q18"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 18
question_label: "8"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q18.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah semua turunan parsial kedua dari fungsi berikut.

$$v = e^{xe^{y}}$$

## Hint

The exponent is a product, so the product rule and chain rule combine at each step.

## Solution

First partials:

$$v_{x} = e^{y}e^{xe^{y}}, \qquad v_{y} = xe^{y}e^{xe^{y}}.$$

Second partials:

$$v_{xx} = e^{2y}e^{xe^{y}},$$

$$v_{xy} = e^{y}e^{xe^{y}} + xe^{2y}e^{xe^{y}} = e^{y}(1+xe^{y})e^{xe^{y}},$$

$$v_{yy} = xe^{y}e^{xe^{y}} + x^{2}e^{2y}e^{xe^{y}} = xe^{y}(1+xe^{y})e^{xe^{y}}.$$

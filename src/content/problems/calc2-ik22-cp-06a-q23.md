---
id: "calc2-ik22-cp-06a-q23"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 23
question_label: "3"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q23.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Cari limit berikut atau nyatakan tidak ada.

$$\lim_{(x,y)\to(1,0)} \ln\left(\frac{1+y^{2}}{x^{2}+xy}\right)$$

## Hint

The inner fraction has limit $1$, and $\ln$ is continuous there.

## Solution

As $(x,y)\to(1,0)$ the fraction has limit $\frac{1+0}{1+0} = 1$. Since $\ln$ is continuous at $1$,

$$\lim_{(x,y)\to(1,0)} \ln\left(\frac{1+y^{2}}{x^{2}+xy}\right) = \ln 1 = 0.$$

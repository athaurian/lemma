---
id: "calc2-ik22-cp-06a-q24"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 24
question_label: "4"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q24.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Cari limit berikut atau nyatakan tidak ada.

$$\lim_{(x,y)\to(0,0)} \frac{x^{4}-4y^{2}}{x^{2}+2y^{2}}$$

## Hint

Compare two straight paths through the origin.

## Solution

The limit does not exist. Along $y = 0$:

$$\frac{x^{4}}{x^{2}} = x^{2} \to 0.$$

Along $x = 0$:

$$\frac{-4y^{2}}{2y^{2}} = -2 \to -2.$$

Two paths give different values ($0$ and $-2$), so the limit does not exist.

Along $y = kx$ the expression has limit $-\frac{4k^{2}}{1+2k^{2}}$, which depends on $k$.

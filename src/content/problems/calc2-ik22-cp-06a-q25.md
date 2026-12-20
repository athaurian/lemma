---
id: "calc2-ik22-cp-06a-q25"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 25
question_label: "5"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q25.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Cari limit berikut atau nyatakan tidak ada.

$$\lim_{(x,y)\to(0,0)} \frac{y^{2}\sin^{2}x}{x^{4}+y^{4}}$$

## Hint

Use $\sin x \approx x$ near the origin and test lines $y = kx$.

## Solution

The limit does not exist. Along $y = x$:

$$\frac{x^{2}\sin^{2}x}{2x^{4}} = \frac{\sin^{2}x}{2x^{2}} \to \frac{1}{2}.$$

Along $y = 0$ the expression is $0$, so the limit along that path is $0$. The two values differ, which means the limit does not exist.

Along $y = kx$ the value is $\frac{k^{2}}{1+k^{4}}$, which depends on $k$.

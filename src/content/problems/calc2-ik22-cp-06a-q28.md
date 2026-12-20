---
id: "calc2-ik22-cp-06a-q28"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 28
question_label: "8"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q28.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Cari limit berikut atau nyatakan tidak ada.

$$\lim_{(x,y)\to(0,0)} \frac{x^{3}+y^{3}}{x^{2}+y^{2}}$$

## Hint

Bound the numerator by the denominator times a factor with limit zero.

## Solution

Use $|x|^{3} \le |x|(x^{2}+y^{2})$ and $|y|^{3} \le |y|(x^{2}+y^{2})$. Then for $(x,y)\neq(0,0)$,

$$\left|\frac{x^{3}+y^{3}}{x^{2}+y^{2}}\right| \le \frac{|x|^{3}+|y|^{3}}{x^{2}+y^{2}} \le |x|+|y| \to 0.$$

By the squeeze theorem the limit is $0$.

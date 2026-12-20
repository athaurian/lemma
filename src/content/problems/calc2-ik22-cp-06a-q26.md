---
id: "calc2-ik22-cp-06a-q26"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 26
question_label: "6"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q26.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah limit berikut menggunakan koordinat polar.

$$\lim_{(x,y)\to(0,0)} (x^{2}+y^{2})\ln(x^{2}+y^{2})$$

## Hint

In polar coordinates $x^{2}+y^{2} = r^{2}$, and $t\ln t\to 0$ as $t\to 0^{+}$.

## Solution

Set $r^{2} = x^{2}+y^{2}$. In polar coordinates,

$$(x^{2}+y^{2})\ln(x^{2}+y^{2}) = r^{2}\ln r^{2} = 2r^{2}\ln r.$$

With $t = r^{2}$, the standard limit $t\ln t\to 0$ as $t\to 0^{+}$ gives

$$\lim_{(x,y)\to(0,0)} (x^{2}+y^{2})\ln(x^{2}+y^{2}) = 0.$$

The function is defined for $(x,y)\neq(0,0)$.

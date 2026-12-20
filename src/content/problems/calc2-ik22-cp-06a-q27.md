---
id: "calc2-ik22-cp-06a-q27"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 27
question_label: "7"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q27.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah limit berikut menggunakan koordinat polar.

$$\lim_{(x,y)\to(0,0)} \frac{e^{-x^{2}-y^{2}}-1}{x^{2}+y^{2}}$$

## Hint

Write the limit as $(e^{-t}-1)/t$ with $t = x^{2}+y^{2}$.

## Solution

In polar coordinates $x^{2}+y^{2} = r^{2}$. With $t = r^{2}\to 0^{+}$,

$$\frac{e^{-x^{2}-y^{2}}-1}{x^{2}+y^{2}} = \frac{e^{-t}-1}{t} \to -1,$$

because $\frac{d}{dt}e^{-t}\big|_{t=0} = -1$ (or by l'Hopital). Hence the limit is $-1$.
